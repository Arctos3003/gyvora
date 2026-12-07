// GODVYM – Konto löschen: löscht den Login und damit alle Daten der angemeldeten Person.
// Aufruf aus der App (supabase.functions.invoke) mit dem Login-Token, Body { "confirm": "LOESCHEN" }.
// Alle persönlichen Tabellen hängen per ON DELETE CASCADE am Login und verschwinden mit.
// Vorher wird die Crew sauber übergeben:
//  - Gründer mit anderen Mitgliedern: Gründer-Rolle geht an das am längsten dabei seiende andere Mitglied.
//  - Gründer ohne andere Mitglieder: Die Crew wird gelöscht.
//  - Crew-Übungen, Crew-Lebensmittel und Übungs-Zuordnungen, die die Person angelegt hat,
//    gehen an die Crew (Gründer bzw. ein anderes Mitglied), damit sie für die anderen erhalten bleiben.
import { createClient } from 'npm:@supabase/supabase-js@2';

const H = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type',
  'access-control-allow-methods': 'POST, OPTIONS',
  'content-type': 'application/json; charset=utf-8',
};
const out = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: H });
  if (req.method !== 'POST') return out({ error: 'Nur POST erlaubt.' }, 405);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
  const jwt = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!jwt) return out({ error: 'Nicht angemeldet.' }, 401);
  const { data: who, error: we } = await admin.auth.getUser(jwt);
  if (we || !who?.user) return out({ error: 'Nicht angemeldet.' }, 401);
  const uid = who.user.id;

  let body: Record<string, unknown> = {};
  try { body = await req.json() } catch { /* leer */ }
  if (body.confirm !== 'LOESCHEN') return out({ error: 'Bestätigung fehlt.' }, 400);

  // Ältestes anderes Mitglied einer Crew
  // (seit 2.18 über crew_members – mehrere Crews pro Person; ältere Datenbank: profiles.crew_id)
  const otherMember = async (crewId: string) => {
    const m = await admin.from('crew_members').select('user_id').eq('crew_id', crewId).neq('user_id', uid).order('joined_at', { ascending: true }).limit(1);
    if (!m.error) return m.data && m.data.length ? m.data[0].user_id as string : null;
    const { data } = await admin.from('profiles').select('id').eq('crew_id', crewId).neq('id', uid).order('created_at', { ascending: true }).limit(1);
    return data && data.length ? data[0].id as string : null;
  };

  // 1) Crews, die die Person gegründet hat
  const { data: founded, error: fe } = await admin.from('crews').select('id').eq('created_by', uid);
  if (fe) return out({ error: 'Serverfehler – bitte später nochmal.' }, 500);
  for (const c of founded || []) {
    const heir = await otherMember(c.id);
    const r = heir
      ? await admin.from('crews').update({ created_by: heir }).eq('id', c.id)
      : await admin.from('crews').delete().eq('id', c.id);
    if (r.error) return out({ error: 'Crew konnte nicht übergeben werden – bitte später nochmal.' }, 500);
  }

  // 2) Gemeinsame Crew-Einträge an die Crew übergeben
  for (const t of ['crew_exercises', 'crew_foods', 'exercise_aliases']) {
    const { data: rows } = await admin.from(t).select('crew_id').eq('created_by', uid);
    const crews = [...new Set((rows || []).map((x: { crew_id: string }) => x.crew_id))];
    for (const cid of crews) {
      const { data: cr } = await admin.from('crews').select('created_by').eq('id', cid).maybeSingle();
      const heir = cr && cr.created_by && cr.created_by !== uid ? cr.created_by as string : await otherMember(cid);
      if (heir) await admin.from(t).update({ created_by: heir }).eq('created_by', uid).eq('crew_id', cid);
    }
  }

  // 3) Login löschen – alle persönlichen Daten gehen per Cascade mit
  const { error: de } = await admin.auth.admin.deleteUser(uid);
  if (de) return out({ error: 'Löschen hat nicht geklappt – bitte später nochmal.' }, 500);
  return out({ ok: true });
});
