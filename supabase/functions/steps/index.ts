// GYVORA – nimmt Schritte & aktive Kalorien vom iPhone-Kurzbefehl „GYVORA Schritte“ an.
// Aufruf: POST https://<projekt>.supabase.co/functions/v1/steps?k=<persönlicher Schlüssel>
// Body (JSON): { "steps": 8432, "kcal": 512 }  – optional "date": "2026-12-02"
// Ohne Anmeldung (verify_jwt = false): Der Schlüssel aus der Tabelle step_keys bestimmt, wem die Zahlen gehören.
import { createClient } from 'npm:@supabase/supabase-js@2';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const txt = (s: string, status = 200) => new Response(s, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' } });

// Zahlen aus Kurzbefehlen können als Zahl oder als deutscher Text kommen („8.432“, „512,4 kcal“).
function num(v: unknown): number {
  if (typeof v === 'number') return v;
  let s = String(v ?? '').replace(/[^\d.,-]/g, '');
  if (!s) return NaN;
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, '');
  else s = s.replace(',', '.');
  return parseFloat(s);
}
const berlinDay = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(d);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return txt('', 204);
  const url = new URL(req.url);
  let body: Record<string, unknown> = {};
  if (req.method === 'POST') {
    const raw = await req.text();
    try { body = JSON.parse(raw) } catch { body = Object.fromEntries(new URLSearchParams(raw)) }
    if (!body || typeof body !== 'object') body = {};
  }
  const key = String(body.key ?? url.searchParams.get('k') ?? '').trim();
  if (!/^[A-Za-z0-9]{16,64}$/.test(key)) return txt('Adresse unvollständig – kopier sie in GYVORA unter „Schritte einrichten“ neu.', 400);

  const steps = Math.round(num(body.steps ?? url.searchParams.get('steps')));
  const kcalIn = body.kcal ?? url.searchParams.get('kcal');
  const kcal = kcalIn == null || kcalIn === '' ? null : Math.round(num(kcalIn));
  if (!Number.isFinite(steps) || steps < 0 || steps > 200000) return txt('Keine gültige Schrittzahl erhalten. Prüf im Kurzbefehl das Feld „steps“.', 400);
  if (kcal !== null && (!Number.isFinite(kcal) || kcal < 0 || kcal > 20000)) return txt('Keine gültigen Kalorien erhalten. Prüf im Kurzbefehl das Feld „kcal“.', 400);

  const today = berlinDay();
  let day = String(body.date ?? url.searchParams.get('date') ?? '').slice(0, 10) || today;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) day = today;
  const diff = (Date.parse(today) - Date.parse(day)) / 864e5;
  if (!(diff >= -1 && diff <= 7)) return txt('Datum liegt zu weit zurück oder in der Zukunft.', 400);

  const { data: k, error: ke } = await db.from('step_keys').select('owner').eq('key', key).maybeSingle();
  if (ke) return txt('Serverfehler – versuch es gleich nochmal.', 500);
  if (!k) return txt('Diese Adresse kennt GYVORA nicht (mehr). Kopier sie in GYVORA unter „Schritte einrichten“ neu.', 401);

  const row: Record<string, unknown> = { owner: k.owner, day, steps, updated_at: new Date().toISOString() };
  if (kcal !== null) row.kcal = kcal;
  const { error } = await db.from('steps_daily').upsert(row, { onConflict: 'owner,day' });
  if (error) return txt('Konnte nicht speichern – versuch es gleich nochmal.', 500);

  return txt(`✓ ${steps.toLocaleString('de-DE')} Schritte${kcal !== null ? ` · ${kcal.toLocaleString('de-DE')} kcal` : ''} an GYVORA gesendet`);
});
