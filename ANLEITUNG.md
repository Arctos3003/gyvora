# GORDVIK – so bringst du die App aufs iPhone

Dauer: etwa 20 Minuten. Du brauchst einen GitHub-Account (hast du schon) und einen kostenlosen Supabase-Account.

Tipp vorab: Öffne `index.html` einfach mal im Browser oder lade alles auf GitHub hoch, bevor du Supabase einrichtest. Ohne Zugangsdaten läuft GORDVIK im **Demo-Modus** mit Beispieldaten, dann siehst du sofort, wie die App aussieht.

---

## 1. Datenbank bei Supabase anlegen

1. Geh auf **supabase.com** und melde dich an (geht auch mit deinem GitHub-Account).
2. Klick auf **New project**:
   - Name: `gyvora`
   - Datenbank-Passwort: ein beliebiges starkes Passwort (das brauchst du später nicht)
   - Region: **Central EU (Frankfurt)**
3. Warte, bis das Projekt fertig ist (1–2 Minuten).
4. Links im Menü auf **SQL Editor**, dann auf **New query**.
5. Öffne die Datei `supabase.sql` aus diesem Ordner, kopiere den **kompletten** Inhalt hinein und klick auf **Run**. Unten sollte „Success“ stehen.

## 2. Anmeldung einstellen

1. Links auf **Authentication**, dann auf **Sign In / Providers**. In älteren Versionen heißt das **Providers**.
2. Bei **Email** die Option **Confirm email** ausschalten und speichern.
   Dann können sich deine Freunde direkt registrieren, ohne erst eine Bestätigungsmail anzuklicken.
   Wenn du die Option anlässt, funktioniert die App trotzdem. Dann muss aber jeder zuerst den Link in der Mail bestätigen.

## 3. Zugangsdaten in die App eintragen

1. In Supabase links auf das Zahnrad **Project Settings**, dann auf **Data API**. Dort kopierst du die **Project URL**.
2. Dann auf **API Keys**. Dort kopierst du den **Publishable key**. Bei älteren Projekten heißt er **anon public**.
3. Öffne die Datei `config.js` und trag beide Werte zwischen die Anführungszeichen ein:

```js
window.GYVORA_CONFIG = {
  supabaseUrl: "https://deinprojekt.supabase.co",
  supabaseAnonKey: "sb_publishable_…"
};
```

Dieser Schlüssel ist **öffentlich gedacht**. Er darf in einem öffentlichen Repository stehen. Die Daten schützen die Zugriffsregeln aus `supabase.sql`: Jeder sieht nur sich selbst und seine eigene Crew.

## 4. Auf GitHub Pages veröffentlichen

1. Auf **github.com** oben rechts **+** und dann **New repository**.
   - Name: `gyvora`
   - Sichtbarkeit: **Public**. Für das kostenlose GitHub Pages muss das Repository öffentlich sein.
   - Auf **Create repository** klicken.
2. Auf der neuen Seite **uploading an existing file** anklicken.
3. **Alle Dateien und den Ordner `icons`** aus diesem Ordner ins Fenster ziehen. Danach **Commit changes**.
   Wichtig: `index.html` muss direkt im Hauptverzeichnis liegen, nicht in einem Unterordner.
4. Im Repository auf **Settings**, dann links auf **Pages**.
   - Unter „Build and deployment“ bei **Source** die Option **Deploy from a branch** wählen.
   - Branch: **main**, Ordner: **/ (root)**, dann auf **Save**.
5. Nach 1–2 Minuten ist die App online unter:
   **`https://DEIN-GITHUB-NAME.github.io/gyvora/`**

## 5. Adresse bei Supabase hinterlegen (für „Passwort vergessen“)

In Supabase unter **Authentication**, dann **URL Configuration**:
- **Site URL:** `https://DEIN-GITHUB-NAME.github.io/gyvora/`
- Dieselbe Adresse zusätzlich bei **Redirect URLs** hinzufügen.

## 6. Aufs iPhone holen

1. Den Link in **Safari** öffnen. Andere Browser können auf dem iPhone keine Web-Apps installieren.
2. Unten auf **Teilen** (das Quadrat mit Pfeil) tippen und dann **Zum Home-Bildschirm** wählen.
3. GORDVIK liegt jetzt mit Logo auf dem Homescreen und startet im Vollbild wie eine echte App.

## 7. Freunde einladen

1. Registrier dich und tipp auf **Neue Crew gründen**. Du bekommst einen 6-stelligen Code.
2. Unter **Crew** auf **Einladen** tippen. Damit schickst du Link und Code direkt per WhatsApp & Co.
3. Deine Freunde öffnen den Link, installieren die App, registrieren sich und geben den Code ein. Fertig.

---

## Updates einspielen

Wenn du neue Dateien von mir bekommst:
1. Im GitHub-Repository **Add file**, dann **Upload files** und die geänderten Dateien hochladen. Gleiche Namen werden überschrieben.
2. In `sw.js` steht oben `VERSION`. Die Zahl wird bei jedem Update erhöht. Das erledige ich, wenn ich dir Updates schicke.
3. Auf dem iPhone die App einmal komplett schließen und neu öffnen. Manchmal braucht es zwei Starts.

**Achtung:** `config.js` nicht mit einer leeren Version überschreiben, sonst landest du wieder im Demo-Modus.

## Gut zu wissen

- **Kosten:** GitHub Pages und der kostenlose Supabase-Plan reichen für eine Freundesgruppe locker.
- **Pause bei Inaktivität:** Kostenlose Supabase-Projekte werden nach längerer Zeit ohne Nutzung pausiert, laut Supabase nach etwa einer Woche. Dann im Supabase-Dashboard auf **Restore** klicken. Wenn ihr regelmäßig trainiert, passiert das nicht.
- **Offline:** Im Gym ohne Netz läuft alles weiter. Ein fertiges Training wird automatisch hochgeladen, sobald wieder Verbindung da ist.
- **Daten:** Deine Pläne und Trainings sieht nur deine Crew. Das Körpergewicht sieht nur du selbst.

## Was in diesem Ordner liegt

| Datei | Wofür |
|---|---|
| `index.html` | Grundgerüst der App |
| `styles.css` | Design und Animationen |
| `app.js` | Die komplette App-Logik |
| `config.js` | **Deine** Supabase-Zugangsdaten |
| `sw.js` | Offline-Modus |
| `manifest.webmanifest` | Name, Icon und Farben für den Homescreen |
| `icons/` | App-Icons im GORDVIK-Logo |
| `supabase.sql` | Einmal in Supabase ausführen (Tabellen und Zugriffsregeln) |
