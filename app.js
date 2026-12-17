/* Schutz vor Einbetten in fremde Seiten (Clickjacking): auf der echten Adresse läuft GODVYM nur als eigene Seite */
if (window.top !== window.self && /(^|\.)github\.io$/.test(location.hostname)) { try { window.top.location.href = location.href } catch (e) { } throw new Error('GODVYM darf nicht eingebettet werden') }
/* GODVYM – App-Logik */
'use strict';
(() => {
const VERSION = '2.21.0';
/* ===== Neuigkeiten (Patch-Notizen) =====
   Bei JEDEM Update oben einen Eintrag ergänzen (neueste zuerst). Nach dem Update
   sieht jeder einmal ein Fenster mit allem, was seit seiner letzten Version neu ist.
   i = Icon-Name aus IP, t = Titel, d = kurze Beschreibung. */
const CHANGES = [
  { v: '2.21.0', d: '2026-12-17', items: [
    { i: 'save', t: 'Änderungen im Training landen im Plan', d: 'Fügst du im Training einen Satz oder eine Übung hinzu oder nimmst eine weg, wird das beim Beenden automatisch in deinen Plan übernommen. Ab dann gilt es für jedes nächste Mal. Unten im Training steht, was sich ändert, und mit einem Schalter lässt du es nur für heute gelten. Nach dem Training kannst du es auch noch rückgängig machen.' },
    { i: 'check', t: 'Aufwärmsätze ändern den Plan nicht', d: 'Machst du einen Satz zum Aufwärm- oder Dropsatz, bleibt die Satzanzahl im Plan gleich.' }] },
  { v: '2.20.1', d: '2026-12-14', items: [
    { i: 'check', t: 'Kein „Eingeben widerrufen“ mehr', d: 'Auf dem iPhone kam nach dem Wechsel zurück in die App oft das Fenster „Eingeben widerrufen“. iOS hält das Hochnehmen des Handys für Schütteln und bietet an, die letzte Eingabe zurückzunehmen. GODVYM merkt sich jetzt nach jeder Eingabe nichts mehr zum Widerrufen, deshalb erscheint das Fenster nicht mehr.' }] },
  { v: '2.20.0', d: '2026-12-12', items: [
    { i: 'check', t: 'Untere Leiste bleibt unten', d: 'Beim schnellen Scrollen im Training ist die untere Leiste manchmal mitgewandert und mitten im Bild hängen geblieben, weil die Kopfzeile beim Kleinerwerden die Seite verschoben hat. Jetzt bleibt die Seite an ihrem Platz, und die Kopfzeile wird ohne Animation kleiner.' },
    { i: 'lock', t: 'Mehr Sicherheit', d: 'GODVYM führt nur noch eigene Skripte aus, und der Server prüft jetzt alle Eingaben auf Länge und Inhalt. Eine Lücke bei Portionsnamen im Ernährungsbereich ist geschlossen.' },
    { i: 'lock', t: 'Neue Passwörter mit 8 Zeichen', d: 'Wer ein Konto anlegt oder sein Passwort ändert, braucht jetzt mindestens 8 Zeichen. Bestehende Passwörter funktionieren weiter.' }] },
  { v: '2.19.0', d: '2026-12-08', items: [
    { i: 'bolt', t: 'Lädt viel sparsamer', d: 'GODVYM holt beim Öffnen und Aktualisieren nur noch das, was sich seit dem letzten Mal geändert hat. Ist nichts neu, fragt die App nur kurz nach. Das spart dein Datenvolumen und unseren Server. Für dich bleibt alles wie gewohnt.' },
    { i: 'crew', t: 'Live-Trainings direkt', d: 'Wenn jemand aus deiner Crew live trainiert, kommen seine Sätze jetzt direkt bei dir an. Bisher hat die App dafür alle 30 Sekunden nachgefragt.' }] },
  { v: '2.18.0', d: '2026-12-08', items: [
    { i: 'crew', t: 'Bis zu 3 Crews', d: 'Du kannst jetzt in bis zu drei Crews gleichzeitig sein, zum Beispiel mit deinen Gym-Freunden und deiner Laufgruppe. Oben im Crew-Tab wechselst du zwischen ihnen, mit „+ Crew“ trittst du einer weiteren bei oder gründest eine. Feed, Rankings und Rekorde gelten jeweils für die gewählte Crew.' },
    { i: 'lock', t: 'Privatsphäre gilt für alle Crews', d: 'Was du unter Profilbild → Crew & Privatsphäre teilst, sehen alle deine Crews. Dort kannst du auch jede Crew einzeln verlassen.' }] },
  { v: '2.17.0', d: '2026-12-08', items: [
    { i: 'copy', t: 'Für Strava kopieren', d: 'Nach dem Training und im Verlauf gibt es jetzt den Knopf „Für Strava kopieren“. Er kopiert deine Übungen und Sätze und zeigt dir, wie du das Training in Strava als manuelle Aktivität einträgst – einfach in die Beschreibung einsetzen. Brauchst du ihn nicht, blendest du ihn unter Profilbild → Training aus.' }] },
  { v: '2.16.0', d: '2026-12-07', items: [
    { i: 'dumbbell', t: 'Werte pro Trainingstag', d: 'Gewicht und Wiederholungen vom letzten Mal kommen jetzt vom selben Trainingstag deines Plans. Machst du Bankdrücken am Push-Tag als erste und an einem anderen Tag als letzte Übung, siehst du jeweils die passenden Werte. Hast du eine Übung an diesem Tag noch nie gemacht, nimmt GODVYM wie bisher das letzte Mal überhaupt.' }] },
  { v: '2.15.0', d: '2026-12-05', items: [
    { i: 'crown', t: 'GORDVIK heißt jetzt GODVYM', d: 'Trainings, Pläne, Crew und alle Einstellungen bleiben genau so, wie sie sind, und auch das G-Logo bleibt.' },
    { i: 'trash', t: 'Konto löschen', d: 'Du kannst dein Konto jetzt selbst löschen: Profilbild → Profil → „Konto löschen“. Login und alle deine Daten werden endgültig entfernt. Übungen und Lebensmittel, die du für die Crew angelegt hast, bleiben für die anderen erhalten.' },
    { i: 'info', t: 'Am Home-Bildschirm', d: 'Unter dem Icon kann noch eine Weile der alte Name stehen. Die App funktioniert ganz normal weiter. Dein Schritte-Kurzbefehl behält seinen Namen und läuft ohne Änderung weiter.' }] },
  { v: '2.14.0', d: '2026-12-04', items: [
    { i: 'crown', t: 'GYVORA heißt jetzt GORDVIK', d: 'Trainings, Pläne, Crew und alle Einstellungen bleiben genau so, wie sie sind, und auch das G-Logo bleibt.' },
    { i: 'info', t: 'Am Home-Bildschirm', d: 'Unter dem Icon kann noch eine Weile „GYVORA“ stehen. Die App funktioniert ganz normal weiter. Dein Schritte-Kurzbefehl behält seinen Namen und läuft ohne Änderung weiter.' }] },
  { v: '2.13.0', d: '2026-12-03', items: [
    { i: 'edit', t: 'Training nachträglich bearbeiten', d: 'Zu lange laufen lassen? Unter „Fortschritt“ → Verlauf, auf der Crew-Seite bei deinen eigenen Trainings oder direkt nach dem Beenden: „Bearbeiten“ antippen. Dort korrigierst du Datum, Start und Ende, Gewichte, Wiederholungen und die Notiz – oder entfernst einzelne Sätze.' },
    { i: 'timer', t: 'Dauer mit einem Tipp', d: 'Chips für 45 min, 1 h, 1 h 15, 1 h 30 und 2 h setzen das Ende passend zum Start. Volumen und Rekorde werden automatisch neu berechnet.' }] },
  { v: '2.12.0', d: '2026-12-03', items: [
    { i: 'dumbbell', t: 'Mehr Platz beim Training', d: 'Sobald du scrollst, schrumpft die Kopfzeile mit Zeit, Sätzen und „Beenden“ auf eine schmale Leiste, und für deine Sätze bleibt mehr Platz.' },
    { i: 'layers', t: 'Schnell springen', d: 'Auf „Crew“ und „Fortschritt“ gibt es oben eine Leiste mit allen Abschnitten. Ein Tipp springt direkt hin, beim Scrollen leuchtet mit, wo du gerade bist.' },
    { i: 'crew', t: 'Aufgeräumte Crew-Seite', d: 'Die Mitgliederliste zeigt erst 5 Leute, den Rest siehst du mit „Alle anzeigen“. „Entfernen“ findet der Gründer jetzt im Profil der Person statt in jeder Zeile.' },
    { i: 'up', t: 'Tabs wie bei iPhone-Apps', d: 'Den aktiven Tab nochmal antippen bringt dich nach oben. Und wenn du zwischen Tabs wechselst, bist du wieder genau da, wo du warst.' },
    { i: 'check', t: 'Viele kleine Anzeigefehler behoben', d: 'Vor allem auf kleineren iPhones: Avatare und Crew-Name in der Crew-Karte, lange Übungsnamen bei Rekorden und im Rückblick, der ⋯-Knopf bei Übungen und die Schritte-Überschrift.' }] },
  { v: '2.11.1', d: '2026-12-03', items: [
    { i: 'lock', t: 'Training ausblenden = privat', d: 'Blendest du den Tab „Training“ aus, machst du beim Training in der Crew nicht mehr mit: Die anderen sehen deine Trainings nicht, und du siehst Ranking, Rekorde, Rückblick und Trainings der anderen auch nicht. In der Crew siehst du nur noch die Bereiche, bei denen du selbst dabei bist.' }] },
  { v: '2.11.0', d: '2026-12-03', items: [
    { i: 'layers', t: 'Tabs selbst auswählen', d: 'Jeder Tab unten lässt sich ausblenden: Training, Pläne, Ernährung, Cardio, Fortschritt und Crew. Wer nur Kalorien zählen will, behält einfach „Ernährung“. Profilbild → „Leiste & Bereiche“.' },
    { i: 'lock', t: 'Crew & Privatsphäre', d: 'Pro Bereich entscheidest du: in der Crew teilen oder privat. Privat gilt in beide Richtungen – die Crew sieht nichts davon, und du bekommst die Daten der anderen dort auch nicht. Auch dein Krafttraining kannst du jetzt privat halten.' },
    { i: 'edit', t: 'Aufgeräumtes Profil-Menü', d: 'Hinter deinem Profilbild ist alles neu sortiert: Profil, Leiste & Bereiche, Crew & Privatsphäre, Darstellung und Training haben jeweils eine eigene Seite.' },
    { i: 'eye', t: 'Freigaben auf der Crew-Seite', d: 'Auf der Crew-Seite steht, was du gerade teilst. Ein Tipp darauf führt direkt zu den Einstellungen.' }] },
  { v: '2.10.2', d: '2026-12-03', items: [
    { i: 'flame', t: 'Ernährungs-Wertung repariert', d: 'In der Crew-Wertung standen bei allen keine Kalorien, obwohl eingetragen war. Jetzt kommen die Tagessummen an. Wer mitmachen will, stimmt einmal neu zu: Profilbild → Ernährung → „Ernährungs-Wertung in der Crew“.' },
    { i: 'crew', t: 'Trainings im Crew-Ranking', d: 'Unter jedem Namen steht jetzt, wie viele Trainings jemand insgesamt hat – statt der Wochen-Serie.' },
    { i: 'steps', t: 'Keine falsche 0 bei den Schritten', d: 'Wo bisher „0 Ø kcal aktiv“ stand, siehst du jetzt deinen besten Tag. Der Kurzbefehl schickt nur Schritte, keine Kalorien.' }] },
  { v: '2.10.1', d: '2026-12-02', items: [
    { i: 'flame', t: 'Ernährungs-Wertung zeigt jetzt Kalorien', d: 'Statt „Ziel erreicht“ siehst du die Kalorien der anderen – heute und im Schnitt der Woche. Weil sich geändert hat, was geteilt wird, musst du nochmal zustimmen, wenn du mitmachen willst (Menü → Ernährung).' }] },
  { v: '2.10.0', d: '2026-12-02', items: [
    { i: 'skip', t: 'Sätze überspringen', d: 'Keine Zeit oder keine Kraft mehr? Tipp bei einer Übung auf „Skip“ – oder unter ⋯ auf „Restliche Sätze überspringen“. Übersprungene Sätze zählen nicht zu Sätzen und Volumen. Mit dem Pfeil holst du einen Satz zurück.' },
    { i: 'crown', t: 'Neu im Monats-Rückblick: Größter Skipper', d: 'In der Crew steht jetzt auch, wer im Monat die meisten Sätze übersprungen hat.' },
    { i: 'flame', t: 'Ernährungs-Wertung in der Crew', d: 'Wer zustimmt, vergleicht sich mit den anderen: Tage im Kalorienziel, Proteinziel und eingetragene Tage. Was du isst, bleibt privat. Die Wertung ist standardmäßig aus; einschalten kannst du sie im Menü unter „Ernährung“.' }] },
  { v: '2.9.1', d: '2026-12-02', items: [
    { i: 'steps', t: 'Fertiger Kurzbefehl für Schritte', d: 'Unter „Schritte“ → „Einrichtung“ gibt es den fertigen Kurzbefehl. Du kopierst deinen Link, holst den Kurzbefehl und fügst den Link dort ein. Selbst bauen musst du ihn nicht mehr.' },
    { i: 'info', t: 'Hilfe bei „Keine Schritte gefunden“', d: 'Die Anleitung zeigt jetzt, wo du dem Kurzbefehl erlaubst, deine Schritte aus Health zu lesen.' }] },
  { v: '2.9.0', d: '2026-12-02', items: [
    { i: 'run', t: 'Neu: Cardio (zum Einschalten)', d: 'Laufen, Rad, Crosstrainer, Schwimmen, Skifahren, Langlauf, Skitour und mehr eintragen – mit Dauer, Distanz, Tempo und geschätzten Kalorien. Einschalten: oben rechts auf dein Profilbild → „Cardio“.' },
    { i: 'timer', t: 'Stoppuhr', d: 'Sportart wählen, Start drücken, am Ende speichern. Das Display bleibt dabei an.' },
    { i: 'bolt', t: 'Intervall-Trainer', d: 'Aufwärmen, Runden mit Laufen und Gehen (oder Schnell und Locker), Auslaufen – frei einstellbar oder aus 10 Vorlagen. Ton und Stimme sagen dir jeden Wechsel an.' },
    { i: 'trophy', t: 'Lauf-Plan bis zum Marathon', d: '5 km, 10 km, Halbmarathon oder Marathon: GODVYM plant deine Wochen mit lockeren Läufen, Intervallen, Tempo und langem Lauf – mit Erholungswochen und weniger Umfang vor dem Wettkampf.' },
    { i: 'target', t: 'Wochenziel, Bestwerte und Crew-Ranking', d: 'Minuten pro Woche, Serie, schnellstes Tempo, Skitage und ein Cardio-Ranking in der Crew. Wer nicht mitmachen will, schaltet es im Menü aus.' },
    { i: 'flame', t: 'Cardio-Kalorien im Tagesziel', d: 'Auf Wunsch kommen die Cardio-Kalorien auf dein Tagesziel drauf.' },
    { i: 'check', t: 'Kleine Verbesserungen', d: 'Fenster wie dein Profil schließt du jetzt mit einem Wisch nach unten. Doppeltippen zoomt nicht mehr in die App hinein.' }] },
  { v: '2.8.0', d: '2026-12-02', items: [
    { i: 'search', t: 'Über 900 Lebensmittel', d: 'Die Liste ist dreimal so groß: 616 neue Lebensmittel und Gerichte – von Brettljause, Kaiserschmarrn und Käsekrainer über Döner-Box, Sushi und Pad Thai bis Whey Isolat, Proteinquark und Reiscreme. Alle mit typischen Portionen.' },
    { i: 'flame', t: 'Österreichische Namen', d: 'Topfen, Erdäpfel, Paradeiser, Karfiol, Fisolen, Schlagobers, Marillen, Eierschwammerl, Vogerlsalat, Kren, Faschiertes, Palatschinken – die Suche kennt jetzt die österreichischen Namen.' },
    { i: 'edit', t: 'Eigenes Essen: pro Portion oder pro 100 g', d: 'Beim Anlegen wählst du, wie du die Nährwerte eingibst. Steht auf der Packung nur „pro Riegel“ oder kennst du nur die Werte für deinen Teller, tippst du sie pro Portion ein – GODVYM rechnet selbst auf 100 g um. Beim Eintragen wechselst du danach jederzeit zwischen Portionen und Gramm.' },
    { i: 'mic', t: 'Spracheingabe versteht mehr', d: 'Neue Mengen wie „ein Stamperl“, „zwei Spieße“, „ein Viertel“ oder „ein Beutel“ – und „ein halbes Hendl“ wird richtig berechnet.' }] },
  { v: '2.7.1', d: '2026-12-02', items: [
    { i: 'steps', t: 'Schritte auch für Android', d: 'Android-Handys bekommen eine eigene Anleitung: Über die App „Health Connect Webhook“ kommen Schritte und Kalorien aus Samsung Health, Google Fit oder Fitbit automatisch zu GODVYM.' },
    { i: 'edit', t: 'Schritte von Hand eintragen', d: 'Wer nichts einrichten will, tippt die Zahl einfach ab – unter „Schritte“ → „Von Hand eintragen“.' }] },
  { v: '2.7.0', d: '2026-12-02', items: [
    { i: 'steps', t: 'Neu: Schritte', d: 'GODVYM zählt jetzt deine Schritte und aktiven Kalorien aus Apple Health mit – über einen Kurzbefehl, den du einmal einrichtest. Auf der Startseite unter „Schritte“ auf „Einrichten“ tippen.' },
    { i: 'trophy', t: 'Schritte-Ranking', d: 'In der Crew gibt es ein Ranking für heute und die ganze Woche, dazu deinen 14-Tage-Verlauf und ein eigenes Tagesziel.' },
    { i: 'crew', t: 'Schritte privat halten', d: 'Wer seine Schritte nicht zeigen will, schaltet das im Menü unter „Schritte“ aus. Ohne eingerichteten Kurzbefehl wird ohnehin nichts geteilt.' }] },
  { v: '2.6.0', d: '2026-12-01', items: [
    { i: 'flame', t: 'Neu: Ernährung (zum Einschalten)', d: 'Kalorien und Makros zählen – mit Tagesring, Eiweiß, Kohlenhydraten und Fett, vier Mahlzeiten und deinem Wochenverlauf. Einschalten: oben rechts auf dein Profilbild → „Ernährung“.' },
    { i: 'barcode', t: 'Barcode-Scanner', d: 'Scann verpackte Produkte mit der Kamera, die Nährwerte kommen von Open Food Facts. Unbekannte Produkte legst du einmal an – danach kennt sie die ganze Crew.' },
    { i: 'search', t: '290 Lebensmittel + Online-Suche', d: 'Grundlebensmittel, Gerichte und Fitness-Produkte sind schon drin, mit typischen Portionen. Alles andere findest du über die Online-Suche.' },
    { i: 'mic', t: 'Per Sprache eintragen', d: 'Sag einfach „zwei Eier und ein Brötchen mit Butter“ – GODVYM erkennt Lebensmittel und Mengen, du prüfst kurz und speicherst alles mit einem Tipp.' },
    { i: 'target', t: 'Dein Tagesziel', d: 'Gib Größe, Alter, Training und Ziel an – GODVYM rechnet dir Kalorien und Eiweiß aus. Oder trag deine eigenen Werte ein.' },
    { i: 'star', t: 'Schnell eingetragen', d: '„Zuletzt“ mit deiner üblichen Menge, Favoriten, „Wie gestern“ und „Nur Kalorien“ – meist reicht ein Tipp.' },
    { i: 'crew', t: 'Bleibt privat', d: 'Was du isst, sieht nur du. Mit der Crew geteilt werden nur Lebensmittel, die du selbst anlegst oder scannst.' }] },
  { v: '2.5.2', d: '2026-12-01', items: [
    { i: 'dumbbell', t: '7 neue Übungen', d: 'Latzug weit mit Neutralgriff, Rudern eng, Rudern mit Brustauflage weit und eng, Schulterpresse eng, Negative Brustpresse und Preacher Curls am Kabelturm – jeweils mit Animation und Muskeln im Männchen. Wer sie schon im Plan hat, muss nichts tun: Bisherige Trainings zählen automatisch dazu.' },
    { i: 'search', t: 'Bessere Suche', d: 'Die Übungssuche findet jetzt auch Treffer, wenn du nur einzelne Wörter eingibst – z. B. „preacher kabel“ oder „latzug neutral“.' }] },
  { v: '2.5.1', d: '2026-12-01', items: [
    { i: 'up', t: 'Automatisch steigern ist jetzt aus', d: 'Die App schlägt nicht mehr von selbst mehr Gewicht vor. Wer das möchte, schaltet es im Menü unter „Training“ → „Automatisch steigern“ wieder ein.' }] },
  { v: '2.5.0', d: '2026-12-01', items: [
    { i: 'swap', t: 'Tage im Plan sortieren', d: 'Im Plan-Editor schiebst du Trainingstage mit den Pfeilen nach oben oder unten.' },
    { i: 'layers', t: 'Feste Reihenfolge', d: 'Im Plan-Editor unter „Ablauf“ einschaltbar: Die Tage werden nummeriert, die App gibt immer den nächsten Tag vor und zeigt „Tag 2 von 3“.' },
    { i: 'calendar', t: 'Feste Wochentage', d: 'Ebenfalls unter „Ablauf“: Jeder Tag bekommt seine Wochentage. Die Startseite zeigt, was heute dran ist, und hakt die Woche ab.' }] },
  { v: '2.4.0', d: '2026-12-01', items: [
    { i: 'crew', t: 'Muskel-Männchen', d: 'Zeigt, welche Muskeln du trainierst – beim Trainingstag, live im Training, danach, im Fortschritt und in jedem Profil. Im Menü wählst du männlich oder weiblich.' },
    { i: 'search', t: 'Über 300 Übungen', d: 'Große Übungsliste mit deutschen Namen, Gerät und Muskeln. Die Suche findet Übungen auch mit Tippfehlern.' },
    { i: 'play', t: 'Animation und Infos zu jeder Übung', d: 'In der Übungsauswahl auf ⓘ tippen oder im Training unter „Optionen“ → „Übungsinfo“.' },
    { i: 'plus', t: 'Eigene Übungen für die Crew', d: 'Neue Übungen gelten für alle. Vorher fragt die App „Meintest du …?“. Der Gründer kann Tippfehler unter Menü → „Übungen zusammenführen“ zuordnen.' },
    { i: 'live', t: 'Live-Modus', d: 'Sieh in der Crew, wer gerade trainiert und bei welchem Satz er ist.' },
    { i: 'trophy', t: 'Profile, Abzeichen und Monats-Rückblick', d: 'Tipp auf ein Mitglied für Stats und Bestleistungen. Dazu 22 Abzeichen und ein Rückblick pro Monat – für dich und die Crew.' },
    { i: 'link', t: 'Supersätze, Dropsätze und Notizen', d: 'Übungen als Supersatz verbinden, Dropsätze mit einem Tipp, eigene Notizen pro Übung.' },
    { i: 'swap', t: 'Training flexibel anpassen', d: 'Übungen im Training verschieben, austauschen und die Änderung im Plan speichern. Training ohne Sätze lässt sich einfach abbrechen.' },
    { i: 'timer', t: 'Nachricht bei Pausenende', d: 'Auch bei gesperrtem iPhone. Einschalten im Menü unter „Training“.' },
    { i: 'paste', t: 'Vorlagen, Plan einfügen und teilen', d: '10 fertige Pläne, Pläne als Text einfügen und per Link an Freunde schicken. Tage lassen sich duplizieren.' },
    { i: 'sun', t: 'Eigene Farben', d: '8 Akzentfarben für die ganze App und 24 Farben für dein Profilbild.' },
    { i: 'edit', t: 'Crew verwalten', d: 'Der Gründer kann die Crew umbenennen, Mitglieder entfernen und einen neuen Einladungscode erzeugen.' }] }
];
const CFG = window.GYVORA_CONFIG || {};
const DEMO = !(CFG.supabaseUrl && CFG.supabaseAnonKey) || /[?&]demo\b/.test(location.search);
const EMBED = (() => { try { return window.top !== window.self } catch (e) { return true } })();

/* ===== Hilfen ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isFinite(n) ? n : 0 };
const fmt = (n, d = 1) => (+n || 0).toLocaleString('de-DE', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const arr = v => Array.isArray(v) ? v : [];
const low = s => String(s || '').trim().toLowerCase();
const uuid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16) });
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch (e) { return d } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const DAY = 864e5;

/* ===== Icons ===== */
const IP = {
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  trend: '<path d="M4 19l5-6 4 3 7-9"/><path d="M15 7h5v5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
  apple: '<path d="M12 7.5c-1.6-1.4-5.2-1.6-6.6 1.2-1.6 3.1-.4 8 2 10.2 1.4 1.3 2.8 1.3 4.6.5 1.8.8 3.2.8 4.6-.5 2.4-2.2 3.6-7.1 2-10.2-1.4-2.8-5-2.6-6.6-1.2z"/><path d="M12 7.5c0-2.2.8-3.6 2.6-4.5"/>',
  scale: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9.5a5.5 5.5 0 0 1 8 0M12 9.5l1.5-2"/>',
  skip: '<path d="M5 5.5l9 6.5-9 6.5zM18 5.5v13"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  run: '<circle cx="14.5" cy="4.5" r="2"/><path d="M8.5 21l3-5.5 3.5 2.5V22M5.5 12.5l3.5-4h4.5l2.5 3.5 3 1M11.5 15.5L13 8.5"/>',
  bike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9 9.5h6.5l3 7M9 9.5l3.5 7H5.5M14 6h3l-1.5 3.5"/>',
  swim: '<circle cx="16.5" cy="6" r="2"/><path d="M2.5 18.5c1.6 1.1 3.1 1.1 4.7 0s3.1-1.1 4.8 0 3.1 1.1 4.7 0 3.2-1.1 4.8 0M5.5 13.5l5-4.5 3 3 3-2"/>',
  ski: '<circle cx="15" cy="4" r="2"/><path d="M3.5 17.5l17 3.5M7.5 12.5l4-4 3 3-3 4 4.5 2M11.5 8.5l5 1"/>',
  mountain: '<path d="M2.5 20l6.5-11 4 6.5 2.5-3.5 6 8z"/><path d="M7 11.5l2 1.5 2-1.5"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7.2l4.2 3.1-1.6 4.9H9.4l-1.6-4.9zM12 3v4.2M3.6 9.3l4.2 1M20.4 9.3l-4.2 1M7 19.5l2.4-4.3M17 19.5l-2.4-4.3"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  row: '<path d="M2.5 17.5h19M6 17.5l3-6h5l3 6M11.5 11.5V6.5M9.5 6.5h4"/><circle cx="11.5" cy="4" r="1.5"/>',
  pause: '<path d="M8 5.5v13M16 5.5v13"/>',
  dumbbell: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  chevup: '<path d="M6 15l6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  flame: '<path d="M12 3c.6 3.2 5 5.4 5 10.2A5 5 0 0 1 7 13.5c0-2 .9-3.4 2-4.4.2 1.8 1 2.9 2.2 3.2C11 9.3 10.6 6.2 12 3z"/>',
  bolt: '<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
  share: '<path d="M12 15V3M7.5 7.5L12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  edit: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0V4zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 14v3M8.5 20.5h7M10 17h4v3.5h-4z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  logout: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  crew: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.6a3.3 3.3 0 0 1 0 6.6M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
  dots: '<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  paste: '<rect x="6" y="4" width="12" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 11h6M9 15h4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  note: '<path d="M5 4h14v11l-5 5H5z"/><path d="M14 20v-5h5M9 9h6M9 13h3"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  live: '<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7M8 20v-6h8v6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5L3 8z"/>',
  plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M12 18v3"/>',
  wifi: '<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3"/>',
  barcode: '<path d="M4 7V5h3M17 5h3v2M20 17v2h-3M7 19H4v-2M7.5 9v6M10.5 9v6M13 9v6M16.5 9v6"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
  sunrise: '<path d="M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M12 3v5M9.5 5.5L12 3l2.5 2.5M4.2 11.2l1.4 1.4M19.8 11.2l-1.4 1.4"/>',
  cookie: '<path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 4 3.6 3 3 0 0 0 5 5.4z"/><path d="M8.5 9.5h.01M8 14h.01M12 12.5h.01M15.5 15.5h.01M11.5 17h.01"/>',
  chevl: '<path d="M15 6l-6 6 6 6"/>',
  steps: '<circle cx="13.5" cy="4.2" r="2"/><path d="M12.4 7.6L11 13.4M11 13.4l-2.1 3.9-1.6 3.9M11 13.4l2.7 3.3.8 4.5M7.6 11.6l2.7-3.5 2.1-.5 2.4 3.1 2.8 1.1"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.7-4.3L4 8M4 4v4h4M4 13a8 8 0 0 0 14.7 4.3L20 16M20 20v-4h-4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  chevr: '<path d="M9 6l6 6-6 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'
};
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n] || ''}</svg>`;
const LOGO_D = 'M55.50 18.60L30.67 18.60Q27.27 18.60 25.66 21.59L11.98 47.01Q10.37 50.00 11.98 52.99L25.66 78.41Q27.27 81.40 30.67 81.40L66.33 81.40Q69.73 81.40 71.34 78.41L87.93 47.59Q89.54 44.60 86.14 44.60L55.50 44.60L55.50 55.40L68.06 55.40Q71.46 55.40 69.85 58.39L64.89 67.61Q63.27 70.60 59.87 70.60L37.13 70.60Q33.73 70.60 32.11 67.61L24.25 52.99Q22.63 50.00 24.25 47.01L32.11 32.39Q33.73 29.40 37.13 29.40L55.50 29.40Z';
const LOGO = (c = '', anim = false) => `<svg class="logo ${c}${anim ? ' anim' : ''}" viewBox="0 0 100 100" aria-hidden="true">${anim ? '<path class="ls" d="M55.5 24H30.5L16.5 50l14 26h36l14-26H55.5" pathLength="100"/>' : ''}<path class="lf" d="${LOGO_D}"/></svg>`;

/* ===== Übungen ===== */
const GROUPS = ['Brust', 'Rücken', 'Schultern', 'Arme', 'Beine', 'Bauch'];
const NORM = x => String(x || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
const EQN = { lh: 'Langhantel', kh: 'Kurzhantel', sz: 'SZ-Stange', kz: 'Kabelzug', ma: 'Maschine', sm: 'Multipresse', kg: 'Körpergewicht', ke: 'Kettlebell', so: 'Sonstiges' };
const MUSN = k => (window.GVB && GVB.MUS[k]) ? GVB.MUS[k][0] : k;
const MUSG = k => (window.GVB && GVB.MUS[k]) ? GVB.MUS[k][1] : 'Sonstige';
const EXL = String(window.GV_EX_RAW || '').trim().split('\n').filter(Boolean).map(l => { const [n, al, eq, pat, pr, se] = l.split('|'); const pp = pr.split(','); return { n, al: al ? al.split(';') : [], eq, pat, p: pp, s: se ? se.split(',') : [], g: MUSG(pp[0]) } });
const EXK = new Map(); for (const e of EXL) for (const k of [e.n, ...e.al]) { const x = NORM(k); if (x && !EXK.has(x)) EXK.set(x, e) }
const LIB = EXL.map(e => [e.n, e.g]);
function exInfo(n, depth = 0) {
  const k = NORM(n); if (!k) return null;
  const a = depth < 3 && S.aliases && S.aliases[k]; if (a && NORM(a) !== k) { const t = exInfo(a, depth + 1); if (t) return t }
  const e = EXK.get(k); if (e) return e;
  const c = arr(S.cex).find(x => NORM(x.name) === k);
  if (c) { const m = arr(c.muscles); return { n: c.name, al: [], eq: c.equip || 'so', pat: '', p: m.slice(0, 1), s: m.slice(1), g: m[0] ? MUSG(m[0]) : 'Sonstige', custom: c } }
  if (a) return { n: a, al: [], eq: 'so', pat: '', p: [], s: [], g: 'Sonstige' };
  return null;
}
const canon = n => { const i = exInfo(n); return i ? i.n : String(n || '').trim() };
const xk = n => NORM(canon(n));
function lev(a, b, max = 9) {
  if (a === b) return 0; if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const cur = [i]; let mn = i; for (let j = 1; j <= b.length; j++) { const v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); cur.push(v); if (v < mn) mn = v } if (mn > max) return max + 1; prev = cur }
  return prev[b.length];
}
/* Kandidaten: Bibliothek (mit Aliasen) + Crew-Übungen + eigene Namen aus dem Verlauf */
function exCands() {
  const out = EXL.map(e => ({ n: e.n, keys: [e.n, ...e.al].map(NORM), e }));
  for (const c of arr(S.cex)) if (!EXK.has(NORM(c.name))) out.push({ n: c.name, keys: [NORM(c.name)], e: exInfo(c.name), crew: true });
  return out;
}
function exSearch(q) {
  const k = NORM(q); if (!k) return [];
  const tol = k.length < 5 ? 1 : k.length < 9 ? 2 : 3, res = [], toks = String(q).split(/\s+/).map(NORM).filter(Boolean);
  for (const c of exCands()) {
    let sc = 99;
    for (const x of c.keys) {
      if (x === k) { sc = 0; break }
      if (x.startsWith(k)) sc = Math.min(sc, 1);
      else if (x.includes(k)) sc = Math.min(sc, 2);
      else if (sc > 2) { const d = Math.min(lev(k, x, tol), lev(k, x.slice(0, k.length), tol), lev(k, x.slice(0, k.length + 1), tol)); if (d <= tol) sc = Math.min(sc, 3 + d) }
    }
    if (sc > 2 && toks.length > 1 && c.keys.some(x => toks.every(t => x.includes(t)))) sc = 2.5;
    if (sc < 99) res.push({ ...c, sc });
  }
  return res.sort((a, b) => a.sc - b.sc || a.n.length - b.n.length);
}
function groupOf(n) {
  const l = low(n), hit = exInfo(n); if (hit && hit.g !== 'Sonstige') return hit.g;
  if (/bein|knie|squat|wade|hip|glute|ausfall|lunge|leg|po\b/.test(l)) return 'Beine';
  if (/curl|bizeps|trizeps|french|arm|skull/.test(l)) return 'Arme';
  if (/bank|brust|fly|butterfly|dips|liegest|chest|push/.test(l)) return 'Brust';
  if (/rudern|klimm|lat|kreuzheb|pull|row|rücken|deadlift/.test(l)) return 'Rücken';
  if (/schulter|seit|front|military|press|delt|shoulder/.test(l)) return 'Schultern';
  if (/bauch|crunch|plank|abs|sit/.test(l)) return 'Bauch';
  return 'Sonstige';
}
const X = (n, s, r) => ({ n, s: String(s), r: String(r), kg: '' });
const TPL = {
  ppl: { name: 'Push / Pull / Beine', tag: 'Muskelaufbau', note: '3 Tage, gern 2× pro Woche', days: [
    { name: 'Push', ex: [X('Bankdrücken', 4, '6-8'), X('Schulterdrücken', 3, '8-10'), X('Schrägbankdrücken', 3, '8-12'), X('Seitheben', 3, '12-15'), X('Trizepsdrücken', 3, '10-12')] },
    { name: 'Pull', ex: [X('Kreuzheben', 3, '5'), X('Klimmzüge', 4, '6-10'), X('Rudern vorgebeugt', 3, '8-10'), X('Face Pulls', 3, '12-15'), X('Bizepscurls', 3, '10-12')] },
    { name: 'Beine', ex: [X('Kniebeuge', 4, '6-8'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinpresse', 3, '10-12'), X('Beinbeuger', 3, '10-12'), X('Wadenheben', 4, '12-15')] }] },
  ou: { name: 'Ober- / Unterkörper', tag: 'Muskelaufbau', note: '4 Tage pro Woche', days: [
    { name: 'Oberkörper A', ex: [X('Bankdrücken', 4, '6-8'), X('Rudern vorgebeugt', 4, '6-8'), X('Schulterdrücken', 3, '8-10'), X('Latzug', 3, '10-12'), X('Bizepscurls', 2, '10-12'), X('Trizepsdrücken', 2, '10-12')] },
    { name: 'Unterkörper A', ex: [X('Kniebeuge', 4, '5-7'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinpresse', 3, '10-12'), X('Wadenheben', 4, '12-15'), X('Plank', 3, '45')] },
    { name: 'Oberkörper B', ex: [X('Schrägbankdrücken', 4, '8-10'), X('Klimmzüge', 4, '6-10'), X('Kurzhantel-Schulterdrücken', 3, '10-12'), X('Kabelrudern', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Hammercurls', 2, '10-12')] },
    { name: 'Unterkörper B', ex: [X('Kreuzheben', 3, '4-6'), X('Bulgarian Split Squats', 3, '8-10'), X('Beinbeuger', 3, '10-12'), X('Hip Thrust', 3, '8-12'), X('Beinheben hängend', 3, '10-15')] }] },
  gk: { name: 'Ganzkörper A/B', tag: 'Allround', note: '3× pro Woche, abwechselnd', days: [
    { name: 'Ganzkörper A', ex: [X('Kniebeuge', 3, '5'), X('Bankdrücken', 3, '5'), X('Rudern vorgebeugt', 3, '8'), X('Plank', 3, '45')] },
    { name: 'Ganzkörper B', ex: [X('Kreuzheben', 3, '5'), X('Schulterdrücken', 3, '6-8'), X('Klimmzüge', 3, '6-10'), X('Ausfallschritte', 3, '10')] }] },
  anf: { name: 'Anfänger Ganzkörper', tag: 'Anfänger', note: '2–3× pro Woche, viel an Maschinen', days: [
    { name: 'Ganzkörper A', ex: [X('Beinpresse', 3, '10-12'), X('Brustpresse', 3, '10-12'), X('Latzug', 3, '10-12'), X('Kurzhantel-Schulterdrücken', 3, '10-12'), X('Beinbeuger', 3, '10-12'), X('Plank', 3, '30')] },
    { name: 'Ganzkörper B', ex: [X('Goblet Squat', 3, '10-12'), X('Kurzhantel-Bankdrücken', 3, '10-12'), X('Kabelrudern', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Beinstrecker', 3, '12-15'), X('Crunches', 3, '12-15')] }] },
  x55: { name: 'Kraft 5×5', tag: 'Kraft', note: '3× pro Woche, A/B abwechselnd', days: [
    { name: 'Training A', ex: [X('Kniebeuge', 5, '5'), X('Bankdrücken', 5, '5'), X('Rudern vorgebeugt', 5, '5')] },
    { name: 'Training B', ex: [X('Kniebeuge', 5, '5'), X('Schulterdrücken', 5, '5'), X('Kreuzheben', 1, '5')] }] },
  phul: { name: 'PHUL', tag: 'Kraft + Masse', note: '4 Tage: 2× schwer, 2× Volumen', days: [
    { name: 'Oberkörper Kraft', ex: [X('Bankdrücken', 4, '3-5'), X('Rudern vorgebeugt', 4, '3-5'), X('Schulterdrücken', 3, '5-8'), X('Klimmzüge', 3, '6-8'), X('SZ-Curls', 2, '6-10'), X('French Press', 2, '6-10')] },
    { name: 'Unterkörper Kraft', ex: [X('Kniebeuge', 4, '3-5'), X('Kreuzheben', 3, '3-5'), X('Beinpresse', 3, '10-12'), X('Beinbeuger', 3, '6-10'), X('Wadenheben', 4, '6-10')] },
    { name: 'Oberkörper Volumen', ex: [X('Schrägbankdrücken', 4, '8-12'), X('Butterfly', 3, '12-15'), X('Kabelrudern', 4, '8-12'), X('Latzug', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Hammercurls', 3, '10-12'), X('Trizepsdrücken', 3, '10-12')] },
    { name: 'Unterkörper Volumen', ex: [X('Frontkniebeuge', 3, '8-12'), X('Bulgarian Split Squats', 3, '10-12'), X('Beinstrecker', 3, '12-15'), X('Beinbeuger', 3, '12-15'), X('Hip Thrust', 3, '10-12'), X('Wadenheben', 4, '12-15')] }] },
  bro: { name: 'Split (5 Tage)', tag: 'Muskelaufbau', note: '5× pro Woche, jeder Muskel 1× richtig', days: [
    { name: 'Brust', ex: [X('Bankdrücken', 4, '6-8'), X('Schrägbankdrücken', 3, '8-10'), X('Kurzhantel-Bankdrücken', 3, '8-12'), X('Butterfly', 3, '12-15'), X('Dips', 3, '8-12')] },
    { name: 'Rücken', ex: [X('Kreuzheben', 3, '5'), X('Klimmzüge', 4, '6-10'), X('Rudern vorgebeugt', 3, '8-10'), X('Latzug', 3, '10-12'), X('Kabelrudern', 3, '10-12')] },
    { name: 'Schultern', ex: [X('Schulterdrücken', 4, '6-8'), X('Seitheben', 4, '12-15'), X('Frontheben', 3, '10-12'), X('Reverse Flys', 3, '12-15'), X('Face Pulls', 3, '12-15')] },
    { name: 'Beine', ex: [X('Kniebeuge', 4, '6-8'), X('Beinpresse', 3, '10-12'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinstrecker', 3, '12-15'), X('Beinbeuger', 3, '10-12'), X('Wadenheben', 4, '12-15')] },
    { name: 'Arme', ex: [{ ...X('SZ-Curls', 3, '8-10'), ss: true }, X('French Press', 3, '8-10'), { ...X('Hammercurls', 3, '10-12'), ss: true }, X('Trizepsdrücken', 3, '10-12'), { ...X('Bizepscurls', 3, '12-15'), ss: true }, X('Überkopf-Trizeps', 3, '12-15')] }] },
  arnold: { name: 'Arnold-Split', tag: 'Fortgeschritten', note: '3 Tage, 2× pro Woche = 6 Tage', days: [
    { name: 'Brust & Rücken', ex: [{ ...X('Bankdrücken', 4, '6-8'), ss: true }, X('Klimmzüge', 4, '6-10'), X('Schrägbankdrücken', 3, '8-10'), X('Rudern vorgebeugt', 3, '8-10'), X('Butterfly', 3, '12-15'), X('Latzug', 3, '10-12')] },
    { name: 'Schultern & Arme', ex: [X('Schulterdrücken', 4, '6-8'), X('Seitheben', 4, '12-15'), X('Reverse Flys', 3, '12-15'), { ...X('SZ-Curls', 3, '8-10'), ss: true }, X('French Press', 3, '8-10'), { ...X('Hammercurls', 3, '10-12'), ss: true }, X('Überkopf-Trizeps', 3, '10-12')] },
    { name: 'Beine', ex: [X('Kniebeuge', 4, '6-8'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Beinpresse', 3, '10-12'), X('Beinbeuger', 3, '10-12'), X('Wadenheben', 4, '12-15'), X('Beinheben hängend', 3, '10-15')] }] },
  glute: { name: 'Beine & Po', tag: 'Unterkörper', note: '3× pro Woche, Fokus Unterkörper', days: [
    { name: 'Unterkörper A', ex: [X('Hip Thrust', 4, '8-10'), X('Kniebeuge', 3, '8-10'), X('Rumänisches Kreuzheben', 3, '8-10'), X('Bulgarian Split Squats', 3, '10-12'), X('Abduktoren-Maschine', 3, '15-20')] },
    { name: 'Oberkörper', ex: [X('Latzug', 3, '10-12'), X('Kurzhantel-Bankdrücken', 3, '8-12'), X('Kabelrudern', 3, '10-12'), X('Kurzhantel-Schulterdrücken', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Crunches', 3, '12-15')] },
    { name: 'Unterkörper B', ex: [X('Beinpresse', 4, '10-12'), X('Ausfallschritte', 3, '10-12'), X('Beinbeuger', 3, '10-12'), X('Hip Thrust', 3, '12-15'), X('Kabel-Kickbacks', 3, '12-15'), X('Wadenheben', 3, '12-15')] }] },
  home: { name: 'Zuhause mit Kurzhanteln', tag: 'Zuhause', note: '3× pro Woche, nur Kurzhanteln + Bank', days: [
    { name: 'Ganzkörper A', ex: [X('Goblet Squat', 4, '10-12'), X('Kurzhantel-Bankdrücken', 4, '8-12'), X('Kurzhantelrudern', 4, '8-12'), X('Kurzhantel-Schulterdrücken', 3, '10-12'), X('Hammercurls', 3, '10-12'), X('Plank', 3, '45')] },
    { name: 'Ganzkörper B', ex: [X('Rumänisches Kreuzheben', 3, '10-12'), X('Bulgarian Split Squats', 3, '10-12'), X('Liegestütze', 3, '10-20'), X('Kurzhantelrudern', 3, '10-12'), X('Seitheben', 3, '12-15'), X('Überkopf-Trizeps', 3, '10-12')] }] }
};

/* ===== Einstellungen & Zustand ===== */
const P = Object.assign({ reps: true, prev: true, autoRest: true, restLen: 90, sound: true, wake: true, inc: 2.5, theme: 'dark', accent: 'red', prog: false, propKg: false, live: true, push: false, stv: true }, ls.get('gv-prefs', {}));
const ACCENTS = [['red', 'Rot', '#e8202e', '#ff4651'], ['orange', 'Orange', '#ee5a17', '#ff7f3f'], ['amber', 'Bernstein', '#d97706', '#f59e0b'], ['green', 'Grün', '#16a34a', '#22c55e'], ['teal', 'Türkis', '#0d9488', '#14b8a6'], ['blue', 'Blau', '#2563eb', '#4f86ff'], ['violet', 'Lila', '#8b3ff0', '#a466ff'], ['pink', 'Pink', '#e3266f', '#ff4d8f']];
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function applyTheme() {
  const r = document.documentElement;
  if (P.theme === 'system') r.removeAttribute('data-theme'); else r.dataset.theme = P.theme;
  if (!P.accent || P.accent === 'red' || !ACCENTS.some(a => a[0] === P.accent)) r.removeAttribute('data-accent'); else r.dataset.accent = P.accent;
  document.body.classList.toggle('noreps', !P.reps);
  document.body.classList.toggle('noprev', !P.prev);
}
const saveP = () => { ls.set('gv-prefs', P); applyTheme() };

const S = {
  view: 'home', me: null, email: '', profile: null, crew: null, crews: [], cm: [], members: [], plans: [], workouts: [], kudos: [], bw: [], bwCrew: [], cex: [], aliasList: [], aliases: {},
  loaded: false, offline: false, fatal: '', edit: null, pick: null, sheet: null, arm: null, exSel: '', authMode: 'login',
  authMsg: '', afEmail: '', animate: true, lbMode: 'n', pq: '', pg: 'Alle', openH: new Set(), tmpColor: null,
  skipCrew: ls.get('gv-skipcrew', false), notes: {}, live: [], food: [], nset: null, cfood: [], fday: '', fq: '', ftab: '', foff: null, steps: [], stepKey: null, stMode: 'd'
};
let api = null, W = ls.get('gv-draft', null), pending = false, lastLoad = 0, subscribed = false;
const main = $('#main');

/* ===== Abgeleitete Daten ===== */
const ts = w => Date.parse(w.finished_at) || 0;
const outbox = () => ls.get('gv-outbox', []);
function WK() { const ob = outbox().filter(w => w.owner === S.me && !S.workouts.some(x => x.id === w.id)); return [...ob, ...S.workouts].sort((a, b) => ts(b) - ts(a)) }
const mine = () => WK().filter(w => w.owner === S.me);
const prof = id => S.members.find(p => p.id === id);
const PAL0 = ['#e8202e', '#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
const PAL = ['#e8202e', '#9f1239', '#f43f5e', '#ec4899', '#d946ef', '#a855f7', '#8b5cf6', '#6366f1', '#1e3a8a', '#3b82f6', '#0ea5e9', '#06b6d4', '#14b8a6', '#10b981', '#065f46', '#22c55e', '#84cc16', '#eab308', '#f59e0b', '#f97316', '#a16207', '#78716c', '#64748b', '#e5e7eb'];
const lightCol = c => { const n = parseInt(String(c).slice(1), 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) > 175 };
function colorOf(id) { const p = id === S.me ? S.profile : prof(id); if (p && /^#[0-9a-f]{6}$/i.test(p.color || '')) return p.color; let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PAL0[h % PAL0.length] }
const nameOf = id => id === S.me ? (S.profile?.name || 'Du') : (prof(id)?.name || 'Jemand');
const first = n => String(n || '').trim().split(/\s+/)[0] || '';
const av = (id, sz = 36, col) => { col = col || colorOf(id); return `<span class="av${lightCol(col) ? ' lt' : ''}" style="--c:${col};--s:${sz}px" aria-hidden="true">${esc((nameOf(id)[0] || '?').toUpperCase())}</span>` };
function weekStart(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime() }
const dayFmt = t => new Date(t).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' });
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` };
function ago(t) {
  const m = Math.round((Date.now() - t) / 60000); if (m < 1) return 'gerade eben'; if (m < 60) return `vor ${m} Min.`;
  const h = Math.round(m / 60); if (h < 24) return `vor ${h} Std.`;
  const d = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(t).setHours(0, 0, 0, 0)) / DAY);
  if (d <= 1) return 'gestern'; if (d < 7) return `vor ${d} Tagen`; return dayFmt(t);
}
function streak(list) { const keys = new Set(list.map(w => weekStart(ts(w)))); const d = new Date(weekStart(Date.now())); if (!keys.has(d.getTime())) d.setDate(d.getDate() - 7); let n = 0; while (keys.has(weekStart(d.getTime()))) { n++; d.setDate(d.getDate() - 7) } return n }
const work = s => arr(s).filter(x => !x.w);
const actv = s => arr(s).filter(x => !x.sk);
const handled = s => arr(s).length > 0 && arr(s).every(x => x.done || x.sk);
const e1 = (kg, r) => r <= 1 ? kg : kg * (1 + r / 30);
function bestOf(e) { let b = 0; for (const s of work(e && e.sets)) if (num(s.kg) > 0 && num(s.r) > 0) b = Math.max(b, e1(num(s.kg), num(s.r))); return b }
function bestIn(n, list) { const k = xk(n); let b = 0; for (const w of list) { const e = arr(w.exercises).find(x => xk(x.n) === k); if (e) b = Math.max(b, bestOf(e)) } return b }
// Werte vom letzten Mal: zuerst vom selben Trainingstag desselben Plans (andere Reihenfolge der Übungen = andere Gewichte),
// gibt es dort die Übung noch nicht, vom letzten Mal überhaupt
const dayKey = w => low(String(w.day_name || '').trim());
const sameDay = w => !!(W && W.plan_id && w.plan_id === W.plan_id && (dayKey(W) && dayKey(w) ? dayKey(w) === dayKey(W) : W.day_idx != null && w.day_idx === W.day_idx));
function lastSets(n) {
  const k = xk(n), ws = mine(), pick = w => { const e = arr(w.exercises).find(x => xk(x.n) === k); return e && arr(e.sets).length ? arr(e.sets) : null };
  if (W && W.plan_id) for (const w of ws) if (sameDay(w)) { const s = pick(w); if (s) return s }
  for (const w of ws) { const s = pick(w); if (s) return s }
  return null;
}
function range(t) { const m = String(t || '').match(/(\d+)\s*[-–]\s*(\d+)/); if (m) return [+m[1], +m[2]]; const n = parseInt(t, 10); return isFinite(n) ? [n, n] : [0, 0] }
function suggest(n, tr) {
  const l = lastSets(n); if (!l) return null;
  const ws = work(l).filter(s => num(s.kg) > 0); if (!ws.length) return null;
  const [lo, hi] = range(tr), kg = Math.max(...ws.map(s => num(s.kg))), rr = ws.filter(s => num(s.kg) === kg).map(s => num(s.r));
  if (hi && rr.every(r => r >= hi)) return P.prog ? { kg: Math.round((kg + P.inc) * 100) / 100, r: lo || hi, up: true } : { kg, r: hi, up: false };
  return { kg, r: hi ? Math.min(hi, Math.min(...rr) + 1) : Math.min(...rr), up: false };
}
const volOf = exs => arr(exs).reduce((a, e) => a + work(e.sets).reduce((b, s) => b + num(s.kg) * num(s.r), 0), 0);
const setsCount = exs => arr(exs).reduce((a, e) => a + work(e.sets).length, 0);
function sumEx(e) { const s = work(e.sets), mx = Math.max(0, ...s.map(x => num(x.kg))); return `${canon(e.n)}: ${s.length} ${s.length === 1 ? 'Satz' : 'Sätze'}${mx ? ', bis ' + fmt(mx) + ' kg' : ''}` }
const wTitle = w => w.day_name ? w.day_name + (w.plan_name ? ' · ' + w.plan_name : '') : 'Freies Training';
const liveVol = () => W ? W.ex.reduce((a, e) => a + e.sets.filter(s => s.done && !s.w).reduce((b, s) => b + num(s.kg) * num(s.r), 0), 0) : 0;

/* ===== UI-Hilfen ===== */
let tT;
document.addEventListener('error', e => { const t = e.target; if (t && t.tagName === 'IMG' && t.hasAttribute('data-fimg')) { if (t.parentNode) t.parentNode.classList.remove('im'); t.remove() } }, true);
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('on'), 3400) }
function armed(k) { if (S.arm === k) { S.arm = null; return true } S.arm = k; render(); if (S.sheet) renderSheet(); return false }
const isTyping = () => { const a = document.activeElement; return !!(a && a.matches && a.matches('input,select,textarea')) };
function soft() { if (isTyping()) { pending = true; return } render() }
const isNet = e => !navigator.onLine || /fetch|network|load failed|timeout/i.test(String(e && e.message || e));
function fail(e) { console.warn(e); toast(isNet(e) ? 'Keine Verbindung – bitte später nochmal.' : 'Das hat nicht geklappt: ' + String(e && e.message || e)) }
function countUp(root) {
  if (RM.matches) return;
  $$('[data-count]', root).forEach(el => {
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), t0 = performance.now(), D = 900;
    el.textContent = fmt(0, d);
    const f = t => { const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(to * e, d); if (k < 1) requestAnimationFrame(f) };
    requestAnimationFrame(f);
  });
}
function confetti(n = 120) {
  if (RM.matches) return;
  const c = $('#confetti'), x = c.getContext('2d'), dpr = devicePixelRatio || 1, Wd = innerWidth, H = innerHeight;
  c.width = Wd * dpr; c.height = H * dpr; x.scale(dpr, dpr); c.classList.add('on');
  const cols = [cssVar('--red') || '#e8202e', cssVar('--red2') || '#ff4651', '#ffffff', '#f5a524', '#8f8f98'];
  const ps = Array.from({ length: n }, () => ({ x: Wd / 2 + (Math.random() - .5) * 120, y: H * .32, vx: (Math.random() - .5) * 13, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.random() * cols.length | 0] }));
  const t0 = performance.now();
  (function f(t) {
    const el = t - t0; x.clearRect(0, 0, Wd, H);
    for (const p of ps) { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = Math.max(0, 1 - el / 2800); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore() }
    if (el < 2800) requestAnimationFrame(f); else { x.clearRect(0, 0, Wd, H); c.classList.remove('on') }
  })(t0);
}

/* ===== Backend: Demo (lokal) ===== */
function seed() {
  const me = 'demo-me', now = Date.now();
  const people = [{ id: me, name: 'Alex', color: '#e8202e', f: 1, tpl: 'ppl' }, { id: 'demo-lena', name: 'Lena', color: '#8b5cf6', f: .62, tpl: 'ou' }, { id: 'demo-jonas', name: 'Jonas', color: '#3b82f6', f: 1.18, tpl: 'ppl' }, { id: 'demo-tim', name: 'Tim', color: '#f59e0b', f: .88, tpl: 'gk' }];
  const BASE = { 'Bankdrücken': 70, 'Schulterdrücken': 42, 'Schrägbankdrücken': 26, 'Seitheben': 10, 'Trizepsdrücken': 25, 'Kreuzheben': 115, 'Klimmzüge': 0, 'Rudern vorgebeugt': 62, 'Face Pulls': 20, 'Bizepscurls': 14, 'Kniebeuge': 92, 'Rumänisches Kreuzheben': 80, 'Beinpresse': 150, 'Beinbeuger': 40, 'Wadenheben': 60, 'Latzug': 58, 'Plank': 0, 'Kurzhantel-Schulterdrücken': 22, 'Kabelrudern': 55, 'Hammercurls': 16, 'Bulgarian Split Squats': 20, 'Hip Thrust': 90, 'Beinheben hängend': 0, 'Ausfallschritte': 20 };
  let s = 11; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const plans = [], workouts = [], kudos = [];
  for (const p of people) {
    const T = TPL[p.tpl], plan = { id: uuid(), owner: p.id, name: T.name, note: T.note, days: JSON.parse(JSON.stringify(T.days)), updated_at: new Date(now - 30 * DAY).toISOString() };
    plans.push(plan);
    let t = now - 40 * DAY + R() * DAY, k = 0; const best = {};
    while (t < now - (p.id === me ? 30 : 4) * 3600e3) {
      const di = k % plan.days.length, d = plan.days[di];
      const exs = d.ex.map(x => { const [lo, hi] = range(x.r), b = BASE[x.n] ?? 20, kg = b ? Math.round(b * p.f * (1 + .012 * k) / 2.5) * 2.5 : 0, n = +x.s || 3, top = hi || lo || 8; return { n: x.n, sets: Array.from({ length: n }, (_, j) => ({ kg, r: Math.max(1, top - Math.floor(R() * ((hi - lo) + 1) + j * .45)) })) } });
      const dur = Math.round(46 + R() * 32), prs = [];
      for (const e of exs) { const b = bestOf(e); if (best[e.n] && b > best[e.n] + .01) prs.push(e.n); best[e.n] = Math.max(best[e.n] || 0, b) }
      workouts.push({ id: uuid(), owner: p.id, plan_id: plan.id, plan_name: plan.name, day_name: d.name, day_idx: di, started_at: new Date(t).toISOString(), finished_at: new Date(t + dur * 60e3).toISOString(), duration_min: dur, exercises: exs, volume: Math.round(volOf(exs)), prs: prs.slice(0, 2), note: null });
      t += (1.7 + R() * 1.3) * DAY; k++;
    }
  }
  workouts.sort((a, b) => ts(b) - ts(a));
  const fw = workouts.find(w => w.owner === 'demo-lena'); if (fw) fw.note = 'Knie fühlt sich wieder richtig gut an.';
  for (const w of workouts.slice(0, 26)) for (const p of people) if (p.id !== w.owner && R() > .45) kudos.push({ workout_id: w.id, user_id: p.id });
  const bw = []; for (let i = 0; i < 14; i++) { const d = new Date(now - (58 - i * 4.2) * DAY); bw.push({ id: uuid(), owner: me, day: d.toISOString().slice(0, 10), kg: Math.round((82.6 - i * .13 + (R() - .5) * .6) * 10) / 10 }) }
  const jp = plans.find(x => x.owner === 'demo-jonas'), jd = jp.days[1];
  const live = [{ owner: 'demo-jonas', updated_at: new Date(now).toISOString(), data: { title: jd.name, plan: jp.name, start: now - 34 * 60e3, ex: jd.ex.map((x, k) => ({ n: x.n, ss: false, sets: Array.from({ length: +x.s || 3 }, (_, j) => ({ kg: Math.round((BASE[x.n] ?? 20) * 1.18 * 1.4 / 2.5) * 2.5, r: k < 2 ? range(x.r)[1] - j : k === 2 && j < 1 ? range(x.r)[1] : 0, done: k < 2 || (k === 2 && j < 1), w: false, d: false })) })) } }];
  const notes = { 'kniebeuge': 'Schuhe mit fester Sohle, Stange tief auf dem Rücken', 'bankdrücken': 'Griff: Ringfinger auf dem Ring' };
  return { v: 1, me, live, notes, crew: { id: 'demo-crew', name: 'Montagsgang', code: 'GVM42K' }, profiles: people.map(p => ({ id: p.id, name: p.name, color: p.color, crew_id: 'demo-crew' })), plans, workouts, kudos, bw };
}
function makeLocal() {
  const K = 'gv-demo'; let D = ls.get(K, null); if (!D || D.v !== 1) { D = seed(); ls.set(K, D) }
  if (D.crew && !D.crew.created_by) { D.crew.created_by = D.me; ls.set(K, D) }
  if (!D.crews) { // 2.18: mehrere Crews – alte Demo-Stände umbauen, zweite Beispiel-Crew dazu
    const t0 = new Date(Date.now() - 40 * DAY).toISOString(), t1 = new Date(Date.now() - 20 * DAY).toISOString();
    D.crews = D.crew ? [{ ...D.crew, created_by: D.crew.created_by || D.me }] : [];
    D.cm = D.profiles.filter(x => x.crew_id).map(x => ({ crew_id: x.crew_id, user_id: x.id, joined_at: t0 }));
    if (!D.profiles.find(x => x.id === 'demo-mia')) D.profiles.push({ id: 'demo-mia', name: 'Mia', color: '#10b981', crew_id: 'demo-run', share_cardio: true, share_steps: true });
    D.crews.push({ id: 'demo-run', name: 'Laufgruppe', code: 'LAUF77', created_by: 'demo-mia' });
    D.cm.push({ crew_id: 'demo-run', user_id: 'demo-mia', joined_at: t1 }, { crew_id: 'demo-run', user_id: 'demo-lena', joined_at: t1 });
    delete D.crew; ls.set(K, D);
  }
  const sv = () => ls.set(K, D), me = D.me, meP = () => D.profiles.find(x => x.id === me);
  const up = (a, o) => { const i = a.findIndex(x => x.id === o.id); i < 0 ? a.unshift(o) : a[i] = o };
  const myC = () => D.cm.filter(m => m.user_id === me).map(m => m.crew_id), ac = () => D.crews.find(c => c.id === meP().crew_id && myC().includes(c.id));
  const inCrew = id => id === me || D.cm.some(m => m.user_id === id && myC().includes(m.crew_id));
  const afterLeave = (cid, uid) => { const c = D.crews.find(x => x.id === cid); if (c && c.created_by === uid) { const h = D.cm.filter(m => m.crew_id === cid).sort((a, b) => String(a.joined_at).localeCompare(String(b.joined_at)))[0]; if (h) c.created_by = h.user_id } const q = D.profiles.find(x => x.id === uid); if (q && q.crew_id === cid) { const n = D.cm.filter(m => m.user_id === uid).sort((a, b) => String(b.joined_at).localeCompare(String(a.joined_at)))[0]; q.crew_id = n ? n.crew_id : null } };
  const newCodeD = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from({ length: 8 }, () => a[Math.random() * a.length | 0]).join('') };
  return {
    demo: true, me,
    async load() { const p = meP(); { const le = D.profiles.find(x => x.id === 'demo-lena'); if (le && !le.figure) le.figure = 'w' } if (!D.bwc) { const j = D.profiles.find(x => x.id === 'demo-jonas'); D.bwc = []; if (j) { j.share_bw = true; for (let i = 0; i < 12; i++) D.bwc.push({ id: uuid(), owner: j.id, day: new Date(Date.now() - (55 - i * 4.6) * DAY).toISOString().slice(0, 10), kg: Math.round((88.9 + i * .21 + (Math.random() - .5) * .5) * 10) / 10 }) } sv() } if (!D.live) D.live = []; if (!D.notes) D.notes = {}; if (!D.food) { Object.assign(D, seedFood(me)); sv() } if (!D.steps) { D.steps = seedSteps(D.profiles.map(x => x.id), me); D.stepKey = 'demoKey7x2QpLm9RtVw4aZk'; sv() } if (!D.cardio) { D.cardio = seedCardio(D.profiles.map(x => x.id), me); sv() } if (!D.fshareSeed) { D.profiles.forEach(x => { if (x.id === 'demo-lena' || x.id === 'demo-jonas') x.share_food = true }); D.fshareSeed = 1; sv() } if (!D.skipSeed) { let q = 3; const R = () => (q = (q * 16807) % 2147483647) / 2147483647; D.workouts.forEach(w => { const f = { 'demo-tim': .75, 'demo-jonas': .35, 'demo-lena': .15 }[w.owner] || .25; w.skipped = R() < f ? 1 + Math.floor(R() * (w.owner === 'demo-tim' ? 4 : 2)) : 0 }); D.skipSeed = 1; sv() } D.live.forEach(l => { if (l.owner !== me) l.updated_at = new Date().toISOString() }); return JSON.parse(JSON.stringify({ live: D.live.filter(l => inCrew(l.owner)), notes: D.notes, profile: p, crew: ac() || null, crews: D.crews.filter(c => myC().includes(c.id)), cm: D.cm.filter(m => myC().includes(m.crew_id)), members: D.profiles.filter(x => inCrew(x.id)), plans: D.plans.filter(x => inCrew(x.owner)), workouts: D.workouts.filter(x => inCrew(x.owner)), kudos: D.kudos, cex: (D.cex || []).filter(x => myC().includes(x.crew_id)), aliasList: (D.aliases || []).filter(x => myC().includes(x.crew_id)), food: D.food || [], nset: D.nset || { goals: null, favs: [] }, steps: (D.steps || []).filter(x => inCrew(x.owner) && (x.owner === me || (D.profiles.find(q => q.id === x.owner) || {}).share_steps !== false)), stepKey: D.stepKey || null, cardio: (D.cardio || []).filter(x => inCrew(x.owner) && (x.owner === me || (D.profiles.find(q => q.id === x.owner) || {}).share_cardio !== false)), cset: D.cset || null, cfd: demoCrewFood(D, p), cfood: (D.cfood || []).filter(x => myC().includes(x.crew_id)), bw: D.bw, bwCrew: (D.bwc || []).filter(x => inCrew(x.owner) && (D.profiles.find(p => p.id === x.owner) || {}).share_bw !== false) })) },
    async savePlan(p) { up(D.plans, p); sv() },
    async deletePlan(id) { D.plans = D.plans.filter(x => x.id !== id); sv() },
    async saveWorkout(w) { up(D.workouts, w); D.workouts.sort((a, b) => ts(b) - ts(a)); sv() },
    async deleteWorkout(id) { D.workouts = D.workouts.filter(x => x.id !== id); D.kudos = D.kudos.filter(k => k.workout_id !== id); sv() },
    async kudos(wid, on) { D.kudos = D.kudos.filter(k => !(k.workout_id === wid && k.user_id === me)); if (on) D.kudos.push({ workout_id: wid, user_id: me }); sv() },
    async addBw(e) { D.bw = D.bw.filter(x => x.day !== e.day); D.bw.push({ id: uuid(), owner: me, ...e }); sv() },
    async deleteBw(id) { D.bw = D.bw.filter(x => x.id !== id); sv() },
    async updateProfile(f) { Object.assign(meP(), f); sv() },
    async createCrew(name) { if (myC().length >= 3) throw new Error('Du bist schon in 3 Crews – verlass zuerst eine.'); const c = { id: uuid(), name, code: newCodeD(), created_by: me }; D.crews.push(c); D.cm.push({ crew_id: c.id, user_id: me, joined_at: new Date().toISOString() }); meP().crew_id = c.id; sv(); return c.code },
    async joinCrew(code) { const c = D.crews.find(x => x.code === String(code).trim().toUpperCase()); if (!c) throw new Error('Code ungültig – in der Demo gibt es die Codes ' + D.crews.map(x => x.code).join(' und ')); if (!myC().includes(c.id)) { if (myC().length >= 3) throw new Error('Du bist schon in 3 Crews – verlass zuerst eine.'); D.cm.push({ crew_id: c.id, user_id: me, joined_at: new Date().toISOString() }) } meP().crew_id = c.id; sv(); return c.name },
    async setCrew(id) { if (!myC().includes(id)) throw new Error('Du bist nicht in dieser Crew'); meP().crew_id = id; sv() },
    async leaveCrew(id) { const cid = id || meP().crew_id; if (!cid) return; D.cm = D.cm.filter(m => !(m.crew_id === cid && m.user_id === me)); afterLeave(cid, me); sv() },
    async kick(id) { const cid = meP().crew_id; D.cm = D.cm.filter(m => !(m.crew_id === cid && m.user_id === id)); afterLeave(cid, id); sv() },
    async renameCrew(n) { const c = ac(); if (c) c.name = n; sv(); return n },
    async addCex(o) { if (!D.cex) D.cex = []; const c = { id: uuid(), crew_id: meP().crew_id, created_by: me, created_at: new Date().toISOString(), ...o }; D.cex.push(c); sv(); return c },
    async delCex(id) { D.cex = (D.cex || []).filter(x => x.id !== id); sv() },
    async addAlias(alias, target) { if (!D.aliases) D.aliases = []; D.aliases = D.aliases.filter(x => NORM(x.alias) !== NORM(alias)); D.aliases.push({ crew_id: meP().crew_id, alias, target, created_by: me }); sv() },
    async delAlias(alias) { D.aliases = (D.aliases || []).filter(x => x.alias !== alias); sv() },
    async sharePlan(p) { if (!D.shares) D.shares = {}; const f = Object.keys(D.shares).find(k => JSON.stringify(D.shares[k]) === JSON.stringify(p)); if (f) return f; const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = Array.from({ length: 8 }, () => a[Math.random() * a.length | 0]).join(''); D.shares[c] = p; sv(); return c },
    async getSharedPlan(c) { const p = D.shares && D.shares[String(c).toUpperCase()]; if (!p) throw new Error('Plan-Code ungültig'); return JSON.parse(JSON.stringify(p)) },
    async newCode() { const c = ac(); if (!c) throw new Error('Keine Crew'); c.code = newCodeD(); sv(); return c.code },
    async loadLive() { return JSON.parse(JSON.stringify((D.live || []).filter(l => inCrew(l.owner)))) },
    async pushLive(data) { D.live = (D.live || []).filter(l => l.owner !== me); D.live.push({ owner: me, data, updated_at: new Date().toISOString() }); sv() },
    async clearLive() { D.live = (D.live || []).filter(l => l.owner !== me); sv() },
    async setStepKey(k) { D.stepKey = k; sv() },
    async saveSteps(r) { D.steps = (D.steps || []).filter(x => !(x.owner === me && x.day === r.day)); D.steps.push({ ...r, owner: me }); sv() },
    async addFood(e) { if (!D.food) D.food = []; D.food.unshift(e); sv() },
    async updFood(e) { D.food = (D.food || []).map(x => x.id === e.id ? e : x); sv() },
    async delFood(id) { D.food = (D.food || []).filter(x => x.id !== id); sv() },
    async saveNset(o) { D.nset = { goals: o.goals, favs: o.favs }; sv() },
    async addCardio(o) { if (!D.cardio) D.cardio = []; D.cardio.unshift(o); sv() },
    async updCardio(o) { D.cardio = (D.cardio || []).map(x => x.id === o.id ? o : x); sv() },
    async delCardio(id) { D.cardio = (D.cardio || []).filter(x => x.id !== id); sv() },
    async saveCset(o) { D.cset = JSON.parse(JSON.stringify(o)); sv() },
    async crewFood() { return demoCrewFood(D, meP()) },
    async addCfood(o) { if (!D.cfood) D.cfood = []; const c = { id: uuid(), crew_id: meP().crew_id, created_by: me, created_at: new Date().toISOString(), ...o }; D.cfood.push(c); sv(); return c },
    async updCfood(id, o) { D.cfood = (D.cfood || []).map(x => x.id === id ? { ...x, ...o } : x); sv() },
    async delCfood(id) { D.cfood = (D.cfood || []).filter(x => x.id !== id); sv() },
    async saveNote(name, note) { if (!D.notes) D.notes = {}; if (note) D.notes[low(name)] = note; else delete D.notes[low(name)]; sv() },
    async vapidKey() { throw new Error('In der Demo nicht verfügbar – in der echten App funktioniert es.') },
    async savePushSub() { }, async setRestTimer() { }, async clearRestTimer() { },
    subscribe() { }, reset() { ls.set(K, null) }, async deleteAccount() { ls.set(K, null) }
  };
}

/* ===== Backend: Supabase ===== */
async function makeSupa() {
  /* feste, geprüfte Version statt „immer die neueste 2.x“ – schützt vor untergeschobenen Paket-Updates */
  const mod = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/+esm').catch(() => import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'));
  const sb = mod.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'gyvora-auth' } });
  const chk = r => { if (r.error) throw r.error; return r.data };
  /* Bisheriges Komplett-Laden – bleibt als Rückfall, falls der sparsame Weg einmal nicht klappt */
  async function legacyLoad(uid) {
      const rs = await Promise.all([
        sb.from('profiles').select('*'),
        sb.from('plans').select('*').order('updated_at', { ascending: false }),
        sb.from('workouts').select('*').order('finished_at', { ascending: false }).limit(1000),
        sb.from('kudos').select('workout_id,user_id'),
        sb.from('body_weights').select('*').order('day', { ascending: true }),
        sb.from('exercise_notes').select('name,note'),
        sb.from('live_sessions').select('*'),
        sb.from('crew_exercises').select('*').order('name'),
        sb.from('exercise_aliases').select('*'),
        sb.from('food_entries').select('*').gte('day', dstr(new Date(Date.now() - 120 * DAY))).order('created_at', { ascending: false }).limit(4000),
        sb.from('nutrition_settings').select('*').eq('owner', uid).maybeSingle(),
        sb.from('crew_foods').select('*').order('name'),
        sb.from('steps_daily').select('owner,day,steps,kcal,updated_at').gte('day', dstr(new Date(Date.now() - 62 * DAY))),
        sb.from('step_keys').select('key').eq('owner', uid).maybeSingle(),
        sb.from('cardio_sessions').select('*').gte('day', dstr(new Date(Date.now() - 730 * DAY))).order('day', { ascending: false }).limit(5000),
        sb.from('cardio_settings').select('goal,food,programs,plan').eq('owner', uid).maybeSingle(),
        sb.rpc('crew_food_days', { p_from: dstr(new Date(Date.now() - 35 * DAY)) })]);
      const cfdR = rs.pop(); rs.forEach(r => { if (r.error) throw r.error });
      const profile = rs[0].data.find(p => p.id === uid) || null;
      let crew = null;
      const [crR, cmR] = await Promise.all([sb.from('crews').select('*'), sb.from('crew_members').select('crew_id,user_id,joined_at')]);
      let crews = crR.error ? [] : crR.data || [];
      const cm = cmR.error ? [] : cmR.data || [];
      if (profile && profile.crew_id) { crew = crews.find(c => c.id === profile.crew_id) || null; if (!crew) { const c = await sb.from('crews').select('*').eq('id', profile.crew_id).maybeSingle(); if (c.error) throw c.error; crew = c.data } }
      if (crew && !crews.some(c => c.id === crew.id)) crews = [crew, ...crews];
      const notes = {}; for (const n of rs[5].data) notes[low(n.name)] = n.note;
      const d = { profile, crew, crews, cm, members: rs[0].data, plans: rs[1].data, workouts: rs[2].data, kudos: rs[3].data, bw: rs[4].data.filter(e => e.owner === uid), bwCrew: rs[4].data.filter(e => e.owner !== uid), notes, live: rs[6].data, cex: rs[7].data, aliasList: rs[8].data, food: rs[9].data, nset: rs[10].data || { goals: null, favs: [] }, cfood: rs[11].data, steps: rs[12].data, stepKey: rs[13].data ? rs[13].data.key : null, cardio: rs[14].data, cset: rs[15].data || null, cfd: cfdR.error ? [] : arr(cfdR.data) };
      ls.set('gv-cache:' + uid, d); return d;
  }
  /* ===== Sparsames Laden (2.19) =====
     1) sync_check holt pro Tabelle nur einen kleinen Fingerabdruck (Anzahl + Versionssumme).
     2) Nur Tabellen mit geändertem Fingerabdruck werden geholt – bei großen Tabellen nur die
        geänderten Zeilen (sync_rows bekommt die bekannten Versionen und schickt nur Neues zurück).
     Alles läuft mit den normalen Zugriffsregeln des Nutzers. Ändert sich die Datenbank-Struktur
     (_schema) oder SYV, wird einmal alles neu geladen. */
  const SYV = 1;
  const tms = s => { const t = Date.parse(s); return isNaN(t) ? Infinity : t };
  const desc = f => (a, b) => { const x = tms(a[f]), y = tms(b[f]); return x === y ? 0 : x < y ? 1 : -1 };
  const strCmp = (f, dir) => (a, b) => { const x = String(a[f] ?? ''), y = String(b[f] ?? ''); return x === y ? 0 : (x < y ? -1 : 1) * dir };
  const FULL = {
    profiles: () => sb.from('profiles').select('*'),
    exercise_notes: () => sb.from('exercise_notes').select('name,note'),
    crew_exercises: () => sb.from('crew_exercises').select('*').order('name'),
    exercise_aliases: () => sb.from('exercise_aliases').select('*'),
    nutrition_settings: uid => sb.from('nutrition_settings').select('*').eq('owner', uid).maybeSingle(),
    step_keys: uid => sb.from('step_keys').select('key').eq('owner', uid).maybeSingle(),
    cardio_settings: uid => sb.from('cardio_settings').select('goal,food,programs,plan').eq('owner', uid).maybeSingle(),
    crews: () => sb.from('crews').select('*'),
    crew_members: () => sb.from('crew_members').select('crew_id,user_id,joined_at')
  };
  const SOFT = { crews: 1, crew_members: 1 }; /* Fehler hier wie bisher tolerieren */
  const ROWS = {
    workouts: { sort: desc('finished_at') },
    plans: { sort: desc('updated_at') },
    kudos: {},
    body_weights: { sort: strCmp('day', 1) },
    food_entries: { from: 120, sort: desc('created_at') },
    steps_daily: { from: 62 },
    cardio_sessions: { from: 730, sort: strCmp('day', -1) },
    crew_foods: { sort: (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'en') },
    cfd: { from: 35 }
  };
  const clone = o => typeof structuredClone === 'function' ? structuredClone(o) : JSON.parse(JSON.stringify(o));
  let SY = null, syQ = Promise.resolve();
  const syKey = uid => 'gv-sync:' + uid;
  function syGet(uid) {
    if (!SY || SY.uid !== uid) { const c = ls.get(syKey(uid), null); SY = c && c.v === SYV && c.uid === uid && c.fp && c.data && c.ver ? c : { v: SYV, uid, fp: {}, data: {}, ver: {} } }
    return SY;
  }
  function syBuild(sy, uid) {
    const D = clone(sy.data), vals = t => Object.values(D[t] || {}), srt = t => { const a = vals(t); if (ROWS[t].sort) a.sort(ROWS[t].sort); return a };
    const members = arr(D.profiles), profile = members.find(p => p.id === uid) || null, crews = arr(D.crews), bw = srt('body_weights');
    const crew = profile && profile.crew_id ? crews.find(c => c.id === profile.crew_id) || null : null;
    const notes = {}; for (const n of arr(D.exercise_notes)) notes[low(n.name)] = n.note;
    return { profile, crew, crews, cm: arr(D.crew_members), members, plans: srt('plans'), workouts: srt('workouts'), kudos: vals('kudos'), bw: bw.filter(e => e.owner === uid), bwCrew: bw.filter(e => e.owner !== uid), notes, live: [], cex: arr(D.crew_exercises), aliasList: arr(D.exercise_aliases), food: srt('food_entries'), nset: D.nutrition_settings || { goals: null, favs: [] }, cfood: srt('crew_foods'), steps: vals('steps_daily'), stepKey: D.step_keys ? D.step_keys.key : null, cardio: srt('cardio_sessions'), cset: D.cardio_settings || null, cfd: vals('cfd') };
  }
  const liveQ = () => sb.from('live_sessions').select('*').gt('updated_at', new Date(Date.now() - LIVE_MAX).toISOString());
  async function syncLoad(uid) {
    let sy = syGet(uid); const win = {};
    for (const t in ROWS) if (ROWS[t].from) win[t] = dstr(new Date(Date.now() - ROWS[t].from * DAY));
    const [ck, lv] = await Promise.all([sb.rpc('sync_check', { p: win }), liveQ()]);
    if (ck.error) throw ck.error; if (lv.error) throw lv.error;
    const fp = ck.data || {};
    if (!fp._schema) throw new Error('sync_check ohne Inhalt');
    if (sy.fp._schema !== fp._schema) sy = { v: SYV, uid, fp: {}, data: {}, ver: {} }; /* Struktur geändert -> alles neu */
    const need = t => fp[t] == null || sy.fp[t] !== fp[t] || !(t in sy.data);
    const jobs = [];
    for (const t in FULL) if (need(t)) jobs.push(FULL[t](uid).then(r => { if (r.error) { if (SOFT[t]) return { t, d: [], bad: true }; throw r.error } return { t, d: r.data } }));
    for (const t in ROWS) if (need(t)) {
      const ver = sy.data[t] && sy.ver[t] ? sy.ver[t] : {}, keys = Object.keys(ver);
      jobs.push(sb.rpc('sync_rows', { p_table: t, p_from: win[t] || null, p_keys: keys, p_vs: keys.map(k => ver[k]) }).then(r => { if (r.error) throw r.error; if (!r.data || !Array.isArray(r.data.rows) || !Array.isArray(r.data.del)) throw new Error('sync_rows ohne Inhalt'); return { t, rows: r.data, base: keys.length } }));
    }
    const res = await Promise.all(jobs);
    for (const j of res) {
      if (j.rows) {
        const m = j.base ? { ...sy.data[j.t] } : {}, ver = j.base ? { ...sy.ver[j.t] } : {};
        for (const k of j.rows.del) { delete m[k]; delete ver[k] }
        for (const [k, v, row] of j.rows.rows) { m[k] = row; ver[k] = v }
        sy.data[j.t] = m; sy.ver[j.t] = ver;
      } else sy.data[j.t] = j.d;
      if (j.bad || fp[j.t] == null) delete sy.fp[j.t]; else sy.fp[j.t] = fp[j.t];
    }
    sy.fp._schema = fp._schema; SY = sy;
    if (res.length) { ls.set(syKey(uid), sy); ls.set('gv-cache:' + uid, null) }
    const d = syBuild(sy, uid); d.live = lv.data || [];
    if (d.profile && d.profile.crew_id && !d.crew) { const c = await sb.from('crews').select('*').eq('id', d.profile.crew_id).maybeSingle(); if (c.error) throw c.error; d.crew = c.data; if (c.data) d.crews = [c.data, ...d.crews] }
    syncLoad.n = res.length;
    return d;
  }
  return {
    demo: false, sb,
    async session() { const { data } = await sb.auth.getSession(); return data.session },
    onAuth(cb) { sb.auth.onAuthStateChange(cb) },
    async signIn(email, password) { chk(await sb.auth.signInWithPassword({ email, password })) },
    async signUp(email, password, name) { const d = chk(await sb.auth.signUp({ email, password, options: { data: { name } } })); return !!d.session },
    async signOut() { await sb.auth.signOut() },
    async deleteAccount() {
      const { data, error } = await sb.functions.invoke('delete-account', { body: { confirm: 'LOESCHEN' } });
      if (error) { let m = error.message; try { const j = await error.context.json(); if (j && j.error) m = j.error } catch (e) { } throw new Error(m) }
      if (!data || !data.ok) throw new Error((data && data.error) || 'Löschen hat nicht geklappt');
    },
    async resetPw(email) { chk(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })) },
    async updatePw(password) { chk(await sb.auth.updateUser({ password })) },
    async load(uid) {
      const run = async () => { try { return await syncLoad(uid) } catch (e) { console.warn('Sparsames Laden ging nicht, lade alles:', e); return legacyLoad(uid) } };
      const p = syQ.then(run); syQ = p.catch(() => { }); return p;
    },
    cached(uid) { const sy = syGet(uid); return sy.fp._schema && Object.keys(sy.data).length ? syBuild(sy, uid) : null },
    forget(uid) { SY = null; ls.set(syKey(uid), null); ls.set('gv-cache:' + uid, null) },
    async savePlan(p) { chk(await sb.from('plans').upsert(p)) },
    async deletePlan(id) { chk(await sb.from('plans').delete().eq('id', id)) },
    async saveWorkout(w) { chk(await sb.from('workouts').upsert(w)) },
    async deleteWorkout(id) { chk(await sb.from('workouts').delete().eq('id', id)) },
    async kudos(wid, on) { if (on) chk(await sb.from('kudos').insert({ workout_id: wid })); else chk(await sb.from('kudos').delete().eq('workout_id', wid).eq('user_id', S.me)) },
    async addBw(e) { chk(await sb.from('body_weights').upsert({ owner: S.me, day: e.day, kg: e.kg }, { onConflict: 'owner,day' })) },
    async deleteBw(id) { chk(await sb.from('body_weights').delete().eq('id', id)) },
    async updateProfile(f) { chk(await sb.from('profiles').update(f).eq('id', S.me)) },
    async createCrew(name) { return chk(await sb.rpc('create_crew', { p_name: name })) },
    async joinCrew(code) { return chk(await sb.rpc('join_crew', { p_code: code })) },
    async leaveCrew(id) { chk(await sb.rpc('leave_crew', id ? { p_crew: id } : {})) },
    async setCrew(id) { chk(await sb.rpc('set_active_crew', { p_crew: id })) },
    async kick(id) { chk(await sb.rpc('kick_member', { p_user: id, p_crew: S.crew && S.crew.id })) },
    async newCode() { return chk(await sb.rpc('regenerate_crew_code')) },
    async renameCrew(n) { return chk(await sb.rpc('rename_crew', { p_name: n })) },
    async addCex(o) { const r = await sb.from('crew_exercises').insert({ crew_id: S.crew && S.crew.id, ...o }).select().single(); if (r.error) throw r.error; return r.data },
    async delCex(id) { chk(await sb.from('crew_exercises').delete().eq('id', id)) },
    async addAlias(alias, target) { chk(await sb.from('exercise_aliases').upsert({ crew_id: S.crew && S.crew.id, alias, target }, { onConflict: 'crew_id,alias' })) },
    async delAlias(alias) { chk(await sb.from('exercise_aliases').delete().eq('crew_id', S.crew && S.crew.id).eq('alias', alias)) },
    async sharePlan(p) { return chk(await sb.rpc('share_plan', { p_plan: p })) },
    async getSharedPlan(c) { return chk(await sb.rpc('get_shared_plan', { p_code: c })) },
    async loadLive() { return chk(await liveQ()) },
    async vapidKey() { const r = await fetch(CFG.supabaseUrl + '/functions/v1/push', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'vapid' }) }); const j = await r.json(); if (!j.publicKey) throw new Error('Server-Schlüssel nicht erreichbar'); return j.publicKey },
    async savePushSub(sub) { chk(await sb.from('push_subscriptions').upsert({ endpoint: sub.endpoint, owner: S.me, sub })) },
    async setRestTimer(fire_at, title, body) { chk(await sb.from('rest_timers').upsert({ owner: S.me, fire_at, title, body })) },
    async clearRestTimer() { chk(await sb.from('rest_timers').delete().eq('owner', S.me)) },
    async pushLive(data) { chk(await sb.from('live_sessions').upsert({ owner: S.me, data, updated_at: new Date().toISOString() })) },
    async clearLive() { chk(await sb.from('live_sessions').delete().eq('owner', S.me)) },
    async setStepKey(k) { chk(await sb.from('step_keys').upsert({ owner: S.me, key: k, created_at: new Date().toISOString() })) },
    async saveSteps(r, withK) { const o = { owner: S.me, day: r.day, steps: r.steps, updated_at: r.updated_at }; if (withK) o.kcal = r.kcal; chk(await sb.from('steps_daily').upsert(o, { onConflict: 'owner,day' })) },
    async addFood(e) { chk(await sb.from('food_entries').insert(e)) },
    async updFood(e) { chk(await sb.from('food_entries').update({ day: e.day, meal: e.meal, name: e.name, brand: e.brand, ref: e.ref, amount: e.amount, unit: e.unit, grams: e.grams, kcal: e.kcal, p: e.p, c: e.c, f: e.f, base: e.base }).eq('id', e.id)) },
    async delFood(id) { chk(await sb.from('food_entries').delete().eq('id', id)) },
    async addCardio(o) { chk(await sb.from('cardio_sessions').insert(o)) },
    async updCardio(o) { const { id, owner, created_at, ...r } = o; chk(await sb.from('cardio_sessions').update(r).eq('id', id)) },
    async delCardio(id) { chk(await sb.from('cardio_sessions').delete().eq('id', id)) },
    async crewFood() { const r = await sb.rpc('crew_food_days', { p_from: dstr(new Date(Date.now() - 35 * DAY)) }); chk(r); return arr(r.data) },
    async saveCset(o) { chk(await sb.from('cardio_settings').upsert({ owner: S.me, goal: o.goal, food: !!o.food, programs: o.programs || [], plan: o.plan || null, updated_at: new Date().toISOString() })) },
    async saveNset(o) { chk(await sb.from('nutrition_settings').upsert({ owner: S.me, goals: o.goals, favs: o.favs, updated_at: new Date().toISOString() })) },
    async addCfood(o) { const r = await sb.from('crew_foods').insert({ crew_id: S.crew && S.crew.id, ...o }).select().single(); if (r.error) throw r.error; return r.data },
    async updCfood(id, o) { chk(await sb.from('crew_foods').update(o).eq('id', id)) },
    async delCfood(id) { chk(await sb.from('crew_foods').delete().eq('id', id)) },
    async saveNote(name, note) { if (note) chk(await sb.from('exercise_notes').upsert({ owner: S.me, name: low(name), note, updated_at: new Date().toISOString() }, { onConflict: 'owner,name' })); else chk(await sb.from('exercise_notes').delete().eq('owner', S.me).eq('name', low(name))) },
    subscribe(cb) {
      /* Live-Trainings kommen direkt mit der Nachricht an (kein Nachladen nötig). Bricht die Verbindung ab
         und kommt wieder, wird einmal kurz abgeglichen, damit nichts verpasst wird. */
      try { sb.channel('gyvora-live').on('postgres_changes', { event: '*', schema: 'public', table: 'workouts' }, cb).on('postgres_changes', { event: '*', schema: 'public', table: 'kudos' }, cb).on('postgres_changes', { event: '*', schema: 'public', table: 'live_sessions' }, p => liveApply(p)).on('postgres_changes', { event: '*', schema: 'public', table: 'plans' }, cb).subscribe(st => { const ok = st === 'SUBSCRIBED'; if (ok && RTS.seen) cb(); if (ok) RTS.seen = true; RTS.ok = ok }) } catch (e) { }
    }
  };
}

/* ===== Live-Modus (Trainingspartner) ===== */
const LIVE_MAX = 45 * 60e3;
const liveOthers = () => !inCrew('train') ? [] : arr(S.live).filter(l => l.owner !== S.me && crewSees(l.owner, 'train') && Date.now() - Date.parse(l.updated_at) < LIVE_MAX && l.data && arr(l.data.ex).length).sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
const liveProg = d => { const all = arr(d.ex).flatMap(e => actv(e.sets)); return { dn: all.filter(s => s.done).length, all: all.length } };
const livePayload = () => ({ title: W.title, plan: W.plan_name || null, start: W.start, ex: W.ex.map(e => ({ n: e.n, ss: !!e.ss, sets: e.sets.map(s => ({ kg: num(s.kg), r: num(s.r), done: !!s.done, w: !!s.w, d: !!s.d })) })) });
/* Sparsam: nur senden, wenn sich wirklich etwas geändert hat (spätestens alle 5 min ein Lebenszeichen),
   und beim Wegschalten der App sofort senden, damit nichts hängen bleibt. */
let lsT = 0, lsLast = '', lsAt = 0;
function livePushNow() { clearTimeout(lsT); lsT = 0; if (!(W && P.live && inCrew('train') && api && S.me)) return; const d = livePayload(), j = JSON.stringify(d); if (j === lsLast && Date.now() - lsAt < 5 * 60e3) return; lsLast = j; lsAt = Date.now(); api.pushLive(d).catch(() => { lsLast = '' }) }
function liveSync() { clearTimeout(lsT); lsT = setTimeout(livePushNow, 2000) }
function liveClear() { clearTimeout(lsT); lsT = 0; lsLast = ''; if (api && S.me) api.clearLive().catch(() => { }) }
const RTS = { ok: false, seen: false, at: 0 }; /* Status der Echtzeit-Verbindung */
let lrT, lvT;
function liveShow() { clearTimeout(lvT); lvT = setTimeout(() => { if (S.sheet && S.sheet.k === 'partner') renderSheet(); if (W || S.view === 'home' || S.view === 'crew') soft() }, 250) }
function liveRefresh() { clearTimeout(lrT); lrT = setTimeout(async () => { try { S.live = await api.loadLive(); RTS.at = Date.now() } catch (e) { return } liveShow() }, 400) }
function liveApply(p) {
  try {
    if (!p || (p.errors && p.errors.length)) return liveRefresh();
    if (p.eventType === 'DELETE') { const o = p.old && p.old.owner; if (!o) return liveRefresh(); S.live = arr(S.live).filter(l => l.owner !== o) }
    else {
      const n = p.new; if (!n || !n.owner || !n.data || typeof n.data !== 'object') return liveRefresh();
      const t = Date.parse(String(n.updated_at || '').replace(' ', 'T').replace(/([+-]\d\d)$/, '$1:00'));
      S.live = [...arr(S.live).filter(l => l.owner !== n.owner), { owner: n.owner, data: n.data, updated_at: new Date(isNaN(t) ? Date.now() : t).toISOString() }];
    }
    liveShow();
  } catch (e) { liveRefresh() }
}
/* Nachladen nur, wenn die Echtzeit-Verbindung gerade nicht steht (sonst alle 5 min zur Sicherheit) */
setInterval(() => { if (api && !api.demo && S.me && S.loaded && document.visibilityState === 'visible' && (W || S.view === 'home' || S.view === 'crew' || (S.sheet && S.sheet.k === 'partner'))) { if (!RTS.ok || Date.now() - RTS.at > 5 * 60e3) liveRefresh(); else liveShow() } }, 30000);
function liveCards(only) {
  const L = liveOthers().filter(l => !only || only.includes(l.owner)); if (!L.length) return '';
  return `<div class="sec-h"><h3><span class="livedot"></span>Gerade live</h3></div>${L.map(l => { const g = liveProg(l.data), m = Math.max(1, Math.round((Date.now() - (+l.data.start || Date.parse(l.updated_at))) / 60000)); return `<button class="card livecard" data-act="partner" data-id="${esc(l.owner)}">${av(l.owner, 42)}<span><b>${esc(nameOf(l.owner))}</b><small>${esc(l.data.title || 'Training')} · ${g.dn}/${g.all} Sätze · seit ${m} min</small></span><span class="livetag">Live</span></button>` }).join('')}`;
}
function shPartner() {
  const l = arr(S.live).find(x => x.owner === S.sheet.id);
  if (!l || Date.now() - Date.parse(l.updated_at) >= LIVE_MAX) return `<div class="grab"></div><h2 id="shT">${esc(nameOf(S.sheet.id))}</h2><p class="muted">Das Training ist gerade beendet oder nicht mehr live.</p><button class="btn pri wide" style="margin-top:16px" data-act="closesheet">Schließen</button>`;
  const d = l.data, g = liveProg(d), cur = arr(d.ex).findIndex(e => arr(e.sets).some(s => !s.done)), m = Math.max(1, Math.round((Date.now() - (+d.start || Date.parse(l.updated_at))) / 60000));
  return `<div class="grab"></div><div class="me-head">${av(l.owner, 52)}<div><h2 id="shT">${esc(nameOf(l.owner))}</h2><small class="muted"><span class="livedot"></span>live · ${esc(d.title || 'Training')} · seit ${m} min</small></div></div>
  <div class="prog" style="margin:0 0 6px"><i style="width:${g.all ? g.dn / g.all * 100 : 0}%"></i></div><p class="muted small">${g.dn} von ${g.all} Sätzen erledigt</p>
  <div class="pex">${arr(d.ex).map((e, k) => `<div class="pexr${k === cur ? ' now' : ''}"><div class="pexh"><b>${esc(e.n)}</b>${k === cur ? '<span class="livetag">Jetzt</span>' : ''}${e.ss ? '<span class="sschip">Supersatz</span>' : ''}</div><div class="pset">${arr(e.sets).map(s => `<i class="${s.done ? 'on' : ''}${s.w ? ' w' : ''}${s.d ? ' dd' : ''}">${s.w ? 'W ' : s.d ? 'D ' : ''}${num(s.kg) ? fmt(s.kg) + (s.done && num(s.r) ? ' × ' + fmt(s.r, 0) : '') : (s.done && num(s.r) ? fmt(s.r, 0) + ' Wdh.' : '–')}</i>`).join('')}</div></div>`).join('')}</div>
  <p class="muted small center" style="margin-top:12px">Aktualisiert sich automatisch.</p>`;
}

/* ===== Daten laden & synchronisieren ===== */
function mkAliases() { mkFood(); const m = {}; for (const a of arr(S.aliasList)) if (NORM(a.alias)) m[NORM(a.alias)] = a.target; S.aliases = m; const loc = ls.get('gv-mycex', []); if (!S.crew && loc.length) S.cex = [...arr(S.cex).filter(c => !loc.some(l => l.id === c.id)), ...loc] }
async function reload() {
  if (!api || !S.me) return;
  lastLoad = Date.now();
  try {
    const d = await api.load(S.me);
    Object.assign(S, d); S.offline = false; S.loaded = true; RTS.at = Date.now(); mkAliases(); applyUi();
  } catch (e) {
    console.warn(e); S.offline = true;
    if (!S.loaded) { const c = cacheOf(S.me); if (c) { Object.assign(S, c); S.loaded = true; mkAliases() } else S.fatal = 'Keine Verbindung zum Server. Prüfe dein Internet und lade neu.' }
  }
  soft();
}
const cacheOf = uid => ls.get('gv-cache:' + uid, null) || (api && api.cached ? api.cached(uid) : null);
let rT; const debReload = () => { clearTimeout(rT); rT = setTimeout(reload, 800) };
async function flushOutbox() {
  const q = outbox(); if (!q.length || !api || !S.me || !navigator.onLine) return;
  const left = [];
  for (const w of q) { try { await api.saveWorkout(w) } catch (e) { left.push(w) } }
  ls.set('gv-outbox', left);
  if (left.length < q.length) { toast('Offline gespeicherte Trainings sind jetzt hochgeladen.'); await reload() }
}
addEventListener('online', () => { flushOutbox(); reload() });
addEventListener('offline', () => { S.offline = true; appbarUpdate() });

/* ===== Timer, Ton, Display ===== */
const RT = { end: 0, len: 90, beeped: false };
let AC = null;
function unlockAudio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)() } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }) }
function beep() {
  try { navigator.vibrate && navigator.vibrate([200, 80, 200]) } catch (e) { }
  if (!P.sound || !AC) return;
  try { const t = AC.currentTime; [0, .22, .44].forEach((d, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = i === 2 ? 1320 : 880; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.25, t + d + .02); g.gain.exponentialRampToValueAtTime(.001, t + d + .18); o.connect(g); g.connect(AC.destination); o.start(t + d); o.stop(t + d + .2) }) } catch (e) { }
}
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pushOK = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function b64u(s) { const p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)) }
async function enablePush(prompt) {
  if (!api || api.demo) throw new Error('In der Demo nicht verfügbar – in der echten App funktioniert es.');
  if (!pushOK() || EMBED) throw new Error(isIOS() ? 'Auf dem iPhone geht das nur, wenn du GODVYM über das Icon auf dem Home-Bildschirm öffnest (ab iOS 16.4).' : 'Dieser Browser unterstützt keine Push-Nachrichten.');
  let perm = Notification.permission;
  if (perm === 'default' && prompt) perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new Error(perm === 'denied' ? 'Mitteilungen sind blockiert. Erlaube sie in den iPhone-Einstellungen unter Mitteilungen → GODVYM.' : 'Ohne deine Erlaubnis kann GODVYM keine Nachrichten schicken.');
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(await api.vapidKey()) });
  await api.savePushSub(sub.toJSON());
}
function pushTimer() {
  if (!P.push || !api || api.demo || !RT.end || !W) return;
  let nx = null; for (const e of W.ex) { const st = e.sets.find(x => !x.done); if (st) { nx = { e, st }; break } }
  const body = nx ? `Nächster Satz: ${nx.e.n}${num(nx.st.kg) ? ' · ' + fmt(nx.st.kg) + ' kg' : ''}` : 'Weiter geht’s!';
  api.setRestTimer(new Date(RT.end).toISOString(), 'Pause vorbei – weiter geht’s!', body).catch(() => { });
}
const pushClear = () => { if (P.push && api && !api.demo) api.clearRestTimer().catch(() => { }) };
function restStart() { RT.len = P.restLen; RT.end = Date.now() + RT.len * 1000; RT.beeped = false; tickRest(); pushTimer() }
function restStop() { const had = RT.end; RT.end = 0; tickRest(); if (had) pushClear() }
function tickRest() {
  const bar = $('#restbar'), left = (RT.end - Date.now()) / 1000;
  if (!RT.end || left < -5 || !W) { bar.classList.remove('show', 'over'); if (RT.end && left < -5) RT.end = 0; return }
  bar.classList.add('show');
  const l = Math.max(0, Math.ceil(left));
  $('#restT').textContent = left > 0 ? `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}` : 'Los!';
  $('#restRing').style.strokeDashoffset = String(100 - Math.max(0, left) / RT.len * 100);
  bar.classList.toggle('over', left <= 0);
  if (left <= 0 && !RT.beeped) { RT.beeped = true; beep(); if (document.visibilityState === 'visible') pushClear() }
}
function tickClock() {
  const c = $('#wclock'); if (!c || !W) return;
  const s = Math.max(0, Math.floor((Date.now() - W.start) / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
  c.textContent = h ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${m}:${String(ss).padStart(2, '0')}`;
}
setInterval(() => { tickClock(); tickRest(); cardioTick() }, 500);
let wl = null;
async function wake() { if (!W || !P.wake || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return; try { wl = await navigator.wakeLock.request('screen') } catch (e) { } }
function releaseWake() { try { wl && wl.release() } catch (e) { } wl = null }
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') { if (lsT) livePushNow(); return }
  if (W) wake();
  if (CR || (IV && !IV.fin)) cWake();
  if (S.view === 'essen' && S.fday && S.fday !== todayStr() && Date.now() - lastLoad > 3 * 3600e3) { S.fday = ''; render() }
  if (api && S.me && !api.demo && Date.now() - lastLoad > 30000) reload();
});

/* ===== Ansichten ===== */
function banners() {
  let h = '';
  if (api && api.demo && S.view === 'home' && !W) h += `<div class="banner">${ic('info')}<p><b>Demo-Modus</b> mit Beispieldaten. Alles bleibt auf diesem Gerät. Für deine echte Crew trägst du Supabase in <b>config.js</b> ein.</p></div>`;
  const ob = outbox().length;
  if (S.offline || ob) h += `<div class="note warn">${ic('wifi')}<p>${S.offline ? 'Du bist offline. ' : ''}${ob ? `${ob} ${ob === 1 ? 'Training wartet' : 'Trainings warten'} auf den Upload.` : 'Änderungen werden synchronisiert, sobald du wieder Netz hast.'}</p></div>`;
  return h;
}
function installHint() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const sa = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (!ios || sa || EMBED || ls.get('gv-hint-off', false)) return '';
  return `<div class="banner">${ic('share')}<p><b>Als App installieren:</b> In Safari unten auf Teilen tippen, dann „Zum Home-Bildschirm“.</p><button class="btn icon sm ghost" data-act="hintoff" aria-label="Hinweis ausblenden">${ic('close')}</button></div>`;
}

function vAuth() {
  const su = S.authMode === 'signup';
  return `<section class="auth">
  <div class="auth-hero"><div class="auth-logo">${LOGO('', true)}</div><h1 class="wordmark">GODVYM</h1><p>Eigene Trainingspläne, dein Fortschritt und deine Crew in einer App.</p></div>
  <form class="card auth-form" id="authForm" novalidate>
    <div class="seg"><button type="button" data-act="authmode" data-id="login" aria-pressed="${!su}">Anmelden</button><button type="button" data-act="authmode" data-id="signup" aria-pressed="${su}">Registrieren</button></div>
    ${S.authMsg ? `<p class="okmsg">${esc(S.authMsg)}</p>` : ''}
    ${su ? `<label for="an">Name</label><input id="an" name="name" autocomplete="given-name" maxlength="30" placeholder="So sehen dich deine Freunde">` : ''}
    <label for="ae">E-Mail</label><input id="ae" name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(S.afEmail)}" required>
    <label for="ap">Passwort</label><input id="ap" name="password" type="password" autocomplete="${su ? 'new-password' : 'current-password'}" minlength="${su ? 8 : 6}" required${su ? ' placeholder="Mindestens 8 Zeichen"' : ''}>
    <p class="err" id="authErr" role="alert"></p>
    <button class="btn pri big" type="submit" style="margin-top:18px">${su ? 'Konto erstellen' : 'Anmelden'}</button>
    ${su ? '' : '<button type="button" class="btn ghost wide" data-act="forgot">Passwort vergessen?</button>'}
  </form></section>`;
}
function vOnboard() {
  return `<section class="onb"><div class="auth-logo sm">${LOGO('', true)}</div>
  <h1>Hey ${esc(first(S.profile?.name) || 'du')}, mit wem trainierst du?</h1>
  <p class="muted">Gründe eine Crew und schick den Code an deine Freunde – oder tritt mit einem Code bei.</p>
  <form class="card" id="crewJoin"><h3>${ic('crew')}Mit Code beitreten</h3><label for="cj">Einladungscode</label><input id="cj" name="code" class="code-in" maxlength="8" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Code" required><p class="err" id="joinErr" role="alert"></p><button class="btn pri wide">Beitreten</button></form>
  <form class="card" id="crewCreate"><h3>${ic('plus')}Neue Crew gründen</h3><label for="cc">Name der Crew</label><input id="cc" name="cname" maxlength="40" placeholder="z. B. Montagsgang" required><p class="err" id="createErr" role="alert"></p><button class="btn sec wide">Crew gründen</button></form>
  <button class="btn ghost wide" data-act="skipcrew">Erst mal allein trainieren</button></section>`;
}
const vSkeleton = () => `<div class="skel"><i style="height:48px;width:55%"></i><i style="height:104px"></i><i style="height:320px"></i><i style="height:56px"></i></div>`;

/* ===== Ablauf: feste Reihenfolge und feste Wochentage ===== */
const WDN = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
const pOpt = p => (p && p.opts) || {};
const wdOf = t => (new Date(t).getDay() + 6) % 7;
function dayIdxOf(p, w) { const ds = arr(p.days), i = ds.findIndex(d => d.name === w.day_name); return i >= 0 ? i : (Number.isInteger(+w.day_idx) && +w.day_idx < ds.length ? +w.day_idx : -1) }
function nextIdx(p) { const n = arr(p.days).length; if (!n) return 0; const w = mine().find(x => x.plan_id === p.id); if (!w) return 0; const i = dayIdxOf(p, w); return i < 0 ? 0 : (i + 1) % n }
/* Wochenplan: Slots Mo–So mit dem geplanten Tag; erledigt, wenn ein Training dieses Tages in dieser Woche dafür übrig ist */
function weekSlots(p) {
  const ds = arr(p.days), slots = [], ws = weekStart(Date.now()), today = wdOf(Date.now());
  for (let wd = 0; wd < 7; wd++) ds.forEach((d, i) => { if (arr(d.wd).includes(wd)) slots.push({ wd, i, name: d.name }) });
  const done = mine().filter(w => w.plan_id === p.id && ts(w) >= ws).sort((a, b) => ts(a) - ts(b)), used = new Set();
  for (const sl of slots) { const w = done.find(x => !used.has(x.id) && dayIdxOf(p, x) === sl.i); if (w) { used.add(w.id); sl.done = true } }
  for (const sl of slots) { sl.today = sl.wd === today; sl.missed = !sl.done && sl.wd < today }
  return slots;
}
function schedPick(p) { const sl = weekSlots(p), t = wdOf(Date.now()); const open = sl.filter(x => !x.done && x.wd >= t); return open[0] || null }

function vHome() {
  if (W) return vActive();
  const my = S.plans.filter(p => p.owner === S.me), days = my.flatMap(p => arr(p.days).map((d, i) => ({ p, d, i, key: p.id + '|' + i })));
  const mw = mine(), last = mw.find(w => w.plan_id && my.some(p => p.id === w.plan_id));
  let sug = null, sp = null, slot = null;
  { const lp = last && my.find(x => x.id === last.plan_id), sched = my.find(x => pOpt(x).wd && arr(x.days).some(d => arr(d.wd).length));
    sp = (lp && pOpt(lp).wd) ? lp : (sched || lp);
    if (sp && arr(sp.days).length) { if (pOpt(sp).wd) { slot = schedPick(sp); sug = sp.id + '|' + (slot ? slot.i : nextIdx(sp)) } else sug = sp.id + '|' + nextIdx(sp) } }
  if (!days.some(x => x.key === S.pick)) S.pick = days.some(x => x.key === sug) ? sug : (days[0] && days[0].key);
  const cur = days.find(x => x.key === S.pick), ws = weekStart(Date.now()), wk = mw.filter(w => ts(w) >= ws);
  const tr = new Set(wk.map(w => (new Date(ts(w)).getDay() + 6) % 7)), today = (new Date().getDay() + 6) % 7, st = streak(mw);
  const hr = new Date().getHours(), greet = hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Hallo' : 'Guten Abend';
  const cx = cur ? arr(cur.d.ex).filter(x => x && x.n) : [], sg = cx.map(x => suggest(x.n, x.r)), ups = sg.filter(s => s && s.up).length;
  const others = inCrew('train') ? WK().filter(w => w.owner !== S.me && crewSees(w.owner, 'train')).slice(0, 2) : [];
  return `${banners()}${installHint()}
  <div class="hello"><div><p class="muted">${greet}</p><h1>${esc(first(S.profile?.name) || 'Willkommen')}</h1></div>${st ? `<div class="streak" title="Wochen in Folge mit Training">${ic('flame')}<b>${st}</b>${st === 1 ? 'Woche' : 'Wochen'}</div>` : ''}</div>
  ${(() => { const sl = sp && pOpt(sp).wd ? weekSlots(sp) : null; return `<div class="card week${sl ? ' sched' : ''}">${WDN.map((n, i) => { const s = sl ? sl.filter(x => x.wd === i) : [], dn = sl ? s.length && s.every(x => x.done) : tr.has(i), ms = s.some(x => x.missed); return `<div class="wd${dn ? ' on' : ''}${i === today ? ' td' : ''}${i > today ? ' fut' : ''}${ms ? ' miss' : ''}${sl && !s.length ? ' rest' : ''}"><span>${n}</span><i>${dn ? ic('check') : ''}</i>${sl ? `<small>${s.length ? esc(s.map(x => x.name).join(' + ')) : '–'}</small>` : ''}</div>` }).join('')}` })()}
    <p class="wk-sum">${sp && pOpt(sp).wd && weekSlots(sp).length ? (() => { const sl = weekSlots(sp), d = sl.filter(x => x.done).length; return `<b>${d} von ${sl.length}</b> geplanten Trainings erledigt · ${esc(sp.name)}` })() : `<b>${wk.length}</b> ${wk.length === 1 ? 'Training' : 'Trainings'} diese Woche · <b>${fmt(volOf(wk.flatMap(w => arr(w.exercises))) / 1000)} t</b> bewegt`}</p></div>
  ${liveCards()}
  ${cur ? `<article class="hero">${LOGO('hero-mark')}
    <div class="hero-top"><span class="pill">${S.pick !== sug ? 'Ausgewählt' : slot ? (slot.today ? 'Heute dran' : 'Als Nächstes · ' + WDN[slot.wd]) : 'Als Nächstes'}</span><span>${esc(cur.p.name)}</span></div>
    ${pOpt(cur.p).order && arr(cur.p.days).length > 1 ? `<div class="hero-round"><span>Tag ${cur.i + 1} von ${arr(cur.p.days).length}</span><i>${arr(cur.p.days).map((d, k) => `<b class="${k < nextIdx(cur.p) && S.pick === sug ? 'on' : ''}${k === cur.i ? ' cur' : ''}"></b>`).join('')}</i></div>` : ''}
    <div class="hero-row"><div><h2>${esc(cur.d.name)}</h2>
    <div class="hero-meta"><span>${ic('dumbbell')}${cx.length} Übungen</span><span>${ic('layers')}${cx.reduce((a, x) => a + (num(x.s) || 3), 0)} Sätze</span>${ups ? `<span class="up">${ic('up')}${ups} ${ups === 1 ? 'Steigerung' : 'Steigerungen'}</span>` : ''}</div></div>
    ${Object.keys(mPlan(cx)).length ? `<div class="hero-map">${bodyMap(mPlan(cx), { labels: false, when: 'geplant' })}</div>` : ''}</div>
    <ul class="hero-list">${cx.map((x, k) => `<li><span>${esc(x.n)}</span><span>${sg[k] && sg[k].up ? `<em>${ic('up')}${fmt(sg[k].kg)} kg</em>` : ''}${P.reps ? `${esc(x.s || 3)} × ${esc(x.r || '–')}` : `${esc(x.s || 3)} Sätze`}</span></li>`).join('')}</ul>
    <button class="btn light big" data-act="start">${ic('play')}Training starten</button></article>
    ${days.length > 1 ? `<div class="sec-h"><h3>Anderen Tag wählen</h3></div><div class="chips">${days.map(x => `<button class="chip${x.key === S.pick ? ' sel' : ''}" data-act="pick" data-id="${esc(x.key)}">${pOpt(x.p).order ? `<em>${x.i + 1}</em>` : ''}${esc(x.d.name)}<small>${esc(x.p.name)}${pOpt(x.p).wd && arr(x.d.wd).length ? ' · ' + arr(x.d.wd).map(k => WDN[k]).join('/') : ''}</small></button>`).join('')}</div>` : ''}`
  : `<article class="card empty">${LOGO()}<h3>Leg deinen ersten Plan an</h3><p class="muted">Bau dir deinen eigenen Plan oder starte mit einer Vorlage.</p><div class="row"><button class="btn pri" data-act="newplan">${ic('plus')}Eigener Plan</button><button class="btn" data-act="tpl" data-id="ppl">Push / Pull / Beine</button><button class="btn" data-act="tpl" data-id="ou">Ober- / Unterkörper</button></div></article>`}
  <button class="btn sec wide" data-act="startfree">${ic('plus')}Freies Training starten</button>
  ${stepsHome()}
  ${others.length ? `<div class="sec-h"><h3>Aus deiner Crew</h3><a href="#crew">Alle ansehen</a></div>${others.map(feedCard).join('')}` : ''}`;
}

function vActive() {
  const all = W.ex.flatMap(e => actv(e.sets)), dn = all.filter(s => s.done).length;
  return `<div class="wkhead">
    <div class="wk-top"><div><p class="muted">${esc(W.plan_name || 'Training')}</p><h1>${esc(W.title)}</h1></div><button class="btn pri" data-act="finish">Beenden</button></div>
    <div class="wk-stats"><span>${ic('timer')}<b id="wclock">0:00</b></span><span><b id="wdone">${dn}</b>&nbsp;/ <span id="wall">${all.length}</span> Sätze</span><span>${ic('layers')}<b id="wvol">${fmt(liveVol() / 1000, 2)}</b> t</span><button class="rt-tg" data-act="togglereps" aria-pressed="${P.reps}" aria-label="Wiederholungen vorher anzeigen (aus = Blind-Modus)">Wdh.<i></i></button></div>
    <div class="prog"><i id="wprog" style="width:${all.length ? dn / all.length * 100 : 0}%"></i></div>
    ${liveOthers().length ? `<div class="livechips"><span class="livedot"></span>${liveOthers().map(l => { const g = liveProg(l.data); return `<button class="lchip" data-act="partner" data-id="${esc(l.owner)}">${av(l.owner, 22)}${esc(first(nameOf(l.owner)))} · ${g.dn}/${g.all}</button>` }).join('')}</div>` : ''}</div>
  ${W.ex.map((e, i) => exCard(e, i) + (e.ss && W.ex[i + 1] ? `<div class="sslink">${ic('link')}Supersatz – abwechselnd, Pause erst nach ${esc(W.ex[i + 1].n)}</div>` : '')).join('') || '<p class="hint">Noch keine Übung – füg unten eine hinzu.</p>'}
  <button class="btn dashed wide addex" data-act="openpick" data-id="w">${ic('plus')}Übung hinzufügen</button>
  ${W.ex.length ? `<div class="card wmap-c"><div class="card-h"><h3>Muskeln heute</h3><small>füllt sich mit jedem Satz</small></div><div id="wmap">${wMap()}</div></div>` : ''}
  ${(() => { const pd = planDiff(); return pd ? `<div class="card plk"><div class="sw"><div><b id="sw-plk">Fürs nächste Mal in „${esc(pd.day)}“ übernehmen</b><small>${esc(pd.ch.join(' · '))}</small></div><button class="tg" role="switch" aria-labelledby="sw-plk" aria-checked="${W.keep !== false}" data-act="plankeep"></button></div><p class="hint">Wird beim Beenden in deinen Plan gespeichert. Ausschalten, wenn es nur heute so sein soll.</p></div>` : '' })()}
  <label for="wnote">Notiz zum Training</label><textarea id="wnote" maxlength="2000" rows="2" placeholder="Wie lief’s? (optional, sieht deine Crew)">${esc(W.note || '')}</textarea>
  <p class="hint">Tipp: Auf die Satznummer tippen wechselt zwischen normalem Satz, Aufwärmsatz (W, zählt nicht ins Volumen) und Dropsatz (D).</p>
  <button class="btn wide ${S.arm === 'cancel' ? 'danger' : 'ghost'}" style="margin-top:14px" data-act="cancel">${S.arm === 'cancel' ? 'Wirklich verwerfen? Nochmal tippen' : 'Training verwerfen'}</button>`;
}
function ringH(p, inner) { return `<span class="ring"><svg viewBox="0 0 44 44"><circle class="rt" cx="22" cy="22" r="19"/><circle class="rp" cx="22" cy="22" r="19" pathLength="100" style="stroke-dashoffset:${100 - p * 100};opacity:${p ? 1 : 0}"/></svg><b>${inner}</b></span>` }
function exCard(e, i) {
  const st = e.sets, d = st.filter(s => s.done).length, t = actv(st).length, sk = st.length - t, fin = handled(st), prev = P.prev ? lastSets(e.n) : null, note = S.notes[low(e.n)], inSS = e.ss && W.ex[i + 1], fromSS = i > 0 && W.ex[i - 1].ss;
  let wn = 0;
  return `<section class="card exc${fin ? ' fin' : ''}${inSS ? ' ssa' : ''}${fromSS ? ' ssb' : ''}" data-ex="${i}">
  <button class="exhd" data-act="toggle" data-i="${i}" aria-expanded="${!e.c}">
    ${ringH(t ? d / t : 0, fin ? ic(d ? 'check' : 'skip') : d)}
    <span class="ext"><b>${esc(e.n)}</b><small><span class="cnt">${d} von ${t} Sätzen${sk ? ` · ${sk} übersprungen` : ''}</span>${e.tr && P.reps ? ' · Ziel ' + esc(e.tr) + ' Wdh.' : ''}</small>${e.sg && e.sg.up ? `<span class="upchip">${ic('up')}Steigerung auf ${fmt(e.sg.kg)} kg</span>` : ''}${note ? `<span class="exnote">${ic('note')}${esc(note)}</span>` : ''}</span>
    ${ic('chev', 'chev')}</button>
  ${e.c ? '' : `<div class="sets"><div class="sr sh"><span>Satz</span><span class="cp">Vorher</span><span>kg</span><span class="cr">Wdh.</span><span></span></div>
  ${st.map((s, j) => { const pv = prev && prev[j], pt = pv ? (num(pv.kg) ? (P.reps && num(pv.r) ? `${fmt(pv.kg)} × ${fmt(pv.r, 0)}` : `${fmt(pv.kg)} kg`) : (P.reps && num(pv.r) ? `${fmt(pv.r, 0)} Wdh.` : 'ohne kg')) : '–'; if (!s.w && !s.d) wn++;
    if (s.sk) return `<div class="sr sk${s.w ? ' wu' : ''}" data-i="${i}" data-j="${j}"><button class="sn" data-act="warm" data-i="${i}" data-j="${j}" aria-label="Satz ${j + 1}: Satztyp wechseln">${s.w ? 'W' : s.d ? 'D' : wn}</button><span class="skl">${ic('skip')}Übersprungen</span><button class="chk unsk" data-act="unskip" data-i="${i}" data-j="${j}" aria-label="Satz ${j + 1} doch machen">${ic('refresh')}</button></div>`;
    return `<div class="sr${s.done ? ' done' : ''}${s.w ? ' wu' : ''}${s.d ? ' ds' : ''}" data-i="${i}" data-j="${j}">
    <button class="sn" data-act="warm" data-i="${i}" data-j="${j}" aria-label="Satz ${j + 1}: Satztyp wechseln (normal, Aufwärmen, Drop)">${s.w ? 'W' : s.d ? 'D' : wn}</button>
    ${s.done && !P.reps && !s.w ? `<button class="cp pv dr" data-act="editreps" data-i="${i}" data-j="${j}" aria-label="Wiederholungen ändern">${fmt(s.r, 0)} Wdh.</button>` : `<button class="cp pv" data-act="copyprev" data-i="${i}" data-j="${j}"${pv ? '' : ' disabled'} aria-label="Gewicht vom letzten Mal übernehmen">${esc(pt)}</button>`}
    <input type="number" inputmode="decimal" step="0.5" min="0" aria-label="Gewicht Satz ${j + 1}" data-f="kg" data-i="${i}" data-j="${j}" value="${esc(s.kg)}" placeholder="kg">
    <input class="cr" type="number" inputmode="numeric" min="0" aria-label="Wiederholungen Satz ${j + 1}" data-f="r" data-i="${i}" data-j="${j}" value="${esc(s.r)}" placeholder="${esc(s.tr || 'Wdh.')}">
    <button class="chk" data-act="tick" data-i="${i}" data-j="${j}" aria-pressed="${!!s.done}" aria-label="Satz ${j + 1} erledigt">${ic('check')}</button></div>` }).join('')}</div>
  <div class="exact"><button class="btn sm" data-act="addset" data-i="${i}">${ic('plus')}Satz</button><button class="btn sm ghost" data-act="adddrop" data-i="${i}" aria-label="Dropsatz hinzufügen">${ic('drop')}<span class="lbt">Drop</span></button>${st.length > 1 ? `<button class="btn icon sm ghost" data-act="rmset" data-i="${i}" aria-label="Letzten Satz entfernen">${ic('minus')}</button>` : ''}<span class="sp"></span>
  ${st.some(x => !x.done && !x.sk) ? `<button class="btn sm ghost" data-act="skipset" data-i="${i}" aria-label="Nächsten Satz überspringen">${ic('skip')}<span class="lbt">Skip</span></button>` : ''}<button class="btn icon sm ghost" data-act="exopt" data-i="${i}" aria-label="Optionen für ${esc(e.n)}">${ic('dots')}</button></div>`}
  </section>`;
}

function planCard(p) {
  const ds = arr(p.days), nEx = ds.reduce((a, d) => a + arr(d.ex).length, 0);
  return `<article class="card plan"><div class="plan-h"><div><h3>${esc(p.name)}</h3><p class="muted">${ds.length} ${ds.length === 1 ? 'Tag' : 'Tage'} · ${nEx} Übungen${p.note ? ' · ' + esc(p.note) : ''}</p></div><button class="btn icon sm ghost" data-act="shareplan" data-id="${esc(p.id)}" aria-label="Plan teilen">${ic('share')}</button><button class="btn icon sm ghost" data-act="editplan" data-id="${esc(p.id)}" aria-label="Plan bearbeiten">${ic('edit')}</button></div>
  <div class="days">${ds.map((d, i) => `<button class="dayrow" data-act="startplan" data-id="${esc(p.id)}|${i}" aria-label="${esc(d.name)} starten"><span class="dmap">${GVB.map(mNorm(mPlan(arr(d.ex).filter(x => x && x.n))), { labels: false, cls: 'tiny', sex: sexOf(p.owner) })}</span><span><b>${pOpt(p).order ? `<em class="dnum">${i + 1}</em>` : ''}${esc(d.name)}${pOpt(p).wd && arr(d.wd).length ? `<small class="dwd">${arr(d.wd).map(k => WDN[k]).join(' · ')}</small>` : ''}</b><small>${arr(d.ex).map(x => esc(x.n)).join(' · ') || 'Keine Übungen'}</small></span><i class="go">${ic('play')}</i></button>`).join('')}</div>
  <div class="plan-f"><button class="btn sm ${S.arm === 'p' + p.id ? 'danger' : 'ghost'}" data-act="delplan" data-id="${esc(p.id)}">${ic('trash')}${S.arm === 'p' + p.id ? 'Wirklich löschen?' : 'Löschen'}</button></div></article>`;
}
function vPlans() {
  if (S.edit) return vEdit();
  const my = S.plans.filter(p => p.owner === S.me), oth = inCrew('train') ? S.plans.filter(p => p.owner !== S.me && crewSees(p.owner, 'train')) : [];
  return `<div class="vh"><h1 class="vt">Pläne</h1><div class="vh-b"><button class="btn sec sm" data-act="import">${ic('paste')}Einfügen</button><button class="btn pri sm" data-act="newplan">${ic('plus')}Neu</button></div></div>
  ${my.map(planCard).join('') || `<div class="card empty">${LOGO()}<h3>Noch kein eigener Plan</h3><p class="muted">Bau dir deinen Plan selbst oder nimm unten eine Vorlage.</p></div>`}
  <div class="sec-h"><h3>Vorlagen</h3></div>
  <div class="tpls">${Object.entries(TPL).map(([k, t]) => `<article class="tpl">${t.tag ? `<span class="tpl-tag">${esc(t.tag)}</span>` : ''}<b>${esc(t.name)}</b><small>${esc(t.note)}</small><p>${t.days.map(d => esc(d.name)).join(' · ')}</p><div class="tpl-f"><span class="muted small">${t.days.reduce((a, d) => a + d.ex.length, 0)} Übungen</span><button class="btn sm sec" data-act="tpl" data-id="${k}">Übernehmen</button></div></article>`).join('')}</div>
  ${oth.length ? `<div class="sec-h"><h3>Pläne der Crew</h3></div>${oth.map(p => `<article class="card plan"><div class="plan-h">${av(p.owner, 38)}<div><h3>${esc(p.name)}</h3><p class="muted">von ${esc(nameOf(p.owner))} · ${arr(p.days).length} Tage</p></div></div><p class="plan-days">${arr(p.days).map(d => `<b>${esc(d.name)}:</b> ${arr(d.ex).map(x => esc(x.n)).join(', ')}`).join('<br>')}</p><button class="btn sm sec" data-act="copyplan" data-id="${esc(p.id)}">${ic('copy')}In meine Pläne kopieren</button></article>`).join('')}` : ''}`;
}
function vEdit() {
  const E = S.edit;
  return `<h1 class="vt">${E.isNew ? 'Neuer Plan' : 'Plan bearbeiten'}</h1>
  <div class="card"><label for="pn" style="margin-top:0">Name</label><input id="pn" data-e="name" value="${esc(E.name)}" maxlength="50" placeholder="z. B. Oberkörper / Unterkörper">
  <label for="pno">Notiz (optional)</label><input id="pno" data-e="note" value="${esc(E.note)}" maxlength="80" placeholder="z. B. 4× pro Woche"></div>
  <div class="card ed-opts"><h3 class="sh-h" style="margin-top:0">Ablauf</h3>
    <div class="sw"><div><b id="eo-o">Feste Reihenfolge</b><small>Tage werden nummeriert. Die App gibt immer den nächsten Tag vor und zeigt, wo du in der Runde stehst.</small></div><button class="tg" role="switch" aria-labelledby="eo-o" aria-checked="${!!(E.opts && E.opts.order)}" data-act="eopt" data-id="order"></button></div>
    <div class="sw"><div><b id="eo-w">Feste Wochentage</b><small>Jeder Tag bekommt seine Wochentage. Die App zeigt, was heute dran ist, und hakt ab, was diese Woche erledigt ist.</small></div><button class="tg" role="switch" aria-labelledby="eo-w" aria-checked="${!!(E.opts && E.opts.wd)}" data-act="eopt" data-id="wd"></button></div>
    <p class="hint" style="text-align:left;margin:6px 0 0">Die Reihenfolge der Tage änderst du mit den Pfeilen an jedem Tag.</p></div>
  ${E.days.map((d, di) => `<div class="card ed-day"><div class="row">${E.opts && E.opts.order ? `<span class="dnum big">${di + 1}</span>` : ''}<input class="dname" data-e="dname" data-d="${di}" value="${esc(d.name)}" aria-label="Name des Trainingstags" maxlength="40"><button class="btn icon sm ghost" data-act="dayup" data-d="${di}" aria-label="Tag nach oben"${di ? '' : ' disabled'}>${ic('chevup')}</button><button class="btn icon sm ghost" data-act="daydn" data-d="${di}" aria-label="Tag nach unten"${di < E.days.length - 1 ? '' : ' disabled'}>${ic('chevup', 'flip')}</button><button class="btn icon ghost" data-act="dupday" data-d="${di}" aria-label="Tag duplizieren">${ic('copy')}</button>${E.days.length > 1 ? `<button class="btn icon ghost" data-act="rmday" data-d="${di}" aria-label="Tag entfernen">${ic('trash')}</button>` : ''}</div>
    ${E.opts && E.opts.wd ? `<div class="wdpick" role="group" aria-label="Wochentage für ${esc(d.name)}">${WDN.map((n, k) => { const on = arr(d.wd).includes(k), tk = !on && E.days.some((x, j) => j !== di && arr(x.wd).includes(k)); return `<button type="button" class="${on ? 'on' : ''}${tk ? ' tk' : ''}" data-act="dwd" data-d="${di}" data-id="${k}" aria-pressed="${on}">${n}</button>` }).join('')}</div>` : ''}
    <div class="pe-h"><span>Übung</span><span>Sätze</span><span>Wdh.</span><span>Start-kg</span><span></span></div>
    ${d.ex.map((x, k) => `<div class="pe${x.ss && d.ex[k + 1] ? ' ss' : ''}${k > 0 && d.ex[k - 1].ss ? ' ssb' : ''}"><button type="button" class="pe-n${x.n && !exInfo(x.n) ? ' unk' : ''}" data-act="openpick" data-id="pe" data-d="${di}" data-k="${k}" aria-label="Übung wählen: ${esc(x.n)}"><span>${esc(x.n) || 'Übung wählen'}</span>${ic('swap')}</button><input type="number" min="1" max="12" inputmode="numeric" data-e="s" data-d="${di}" data-k="${k}" value="${esc(x.s)}" placeholder="Sätze" aria-label="Sätze"><input data-e="r" data-d="${di}" data-k="${k}" value="${esc(x.r)}" placeholder="8-12" aria-label="Wiederholungen"><input type="number" step="0.5" min="0" inputmode="decimal" data-e="kg" data-d="${di}" data-k="${k}" value="${esc(x.kg)}" placeholder="kg" aria-label="Startgewicht in kg">
      <div class="pe-btn"><button class="btn icon sm ${x.ss ? 'lnk-on' : 'ghost'}" data-act="rowss" data-d="${di}" data-k="${k}" aria-label="Supersatz mit nächster Übung" aria-pressed="${!!x.ss}"${d.ex[k + 1] ? '' : ' disabled'}>${ic('link')}</button><button class="btn icon sm ghost" data-act="rowup" data-d="${di}" data-k="${k}" aria-label="Nach oben"${k ? '' : ' disabled'}>${ic('chevup')}</button><button class="btn icon sm ghost" data-act="rmrow" data-d="${di}" data-k="${k}" aria-label="Übung entfernen">${ic('close')}</button></div></div>`).join('')}
    ${d.ex.some((x, k) => x.ss && d.ex[k + 1]) ? '<p class="hint" style="text-align:left;margin:0 0 8px">Rot markierte Übungen sind als Supersatz verbunden.</p>' : ''}
    <button class="btn sm dashed" data-act="openpick" data-id="p" data-d="${di}">${ic('plus')}Übung</button></div>`).join('')}
  <button class="btn sec wide" data-act="addday">${ic('plus')}Trainingstag hinzufügen</button>
  <div class="savebar"><button class="btn ghost" data-act="canceledit">Abbrechen</button><button class="btn pri" data-act="saveplan">Plan speichern</button></div>`;
}

function stat(icon, val, dec, label) { return `<div class="stat">${ic(icon)}<b data-count="${val}" data-dec="${dec}">${fmt(val, dec)}</b><span>${label}</span></div>` }
function heat(mw) {
  const N = 17, byDay = {};
  for (const w of mw) { const d = new Date(ts(w)); d.setHours(0, 0, 0, 0); const k = d.getTime(); byDay[k] = (byDay[k] || 0) + (+w.volume || 1) }
  const mx = Math.max(1, ...Object.values(byDay)), today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(weekStart(Date.now())); d.setDate(d.getDate() - (N - 1) * 7);
  let cells = '', months = '', lastM = -1;
  for (let c = 0; c < N; c++) {
    const m = d.getMonth(); months += `<span>${m !== lastM ? esc(d.toLocaleDateString('de-DE', { month: 'short' })) : ''}</span>`; lastM = m;
    for (let r = 0; r < 7; r++) { const k = d.getTime(), v = byDay[k] || 0, l = v ? Math.min(4, 1 + Math.floor(v / mx * 3.999)) : 0; cells += `<i class="l${l}${k > today.getTime() ? ' f' : ''}${k === today.getTime() ? ' t' : ''}"></i>`; d.setDate(d.getDate() + 1) }
  }
  return `<div class="heat-m" aria-hidden="true">${months}</div><div class="heat" role="img" aria-label="Trainingstage der letzten ${N} Wochen">${cells}</div><div class="legend"><span>weniger</span><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>mehr</span></div>`;
}
function bwCard() {
  const b = S.bw.slice().sort((a, c) => a.day < c.day ? -1 : 1), last = b[b.length - 1];
  const base = b.find(x => Date.parse(x.day) >= Date.now() - 31 * DAY), dl = last && base && base !== last ? num(last.kg) - num(base.kg) : null;
  return `<div class="card"><div class="card-h"><h3>Körpergewicht</h3><button class="bw-vis" data-act="menuareas">${inCrew('bw') ? `${ic('crew')}für deine Crew sichtbar` : `${ic('lock')}nur für dich sichtbar`}</button></div>
  ${last ? `<div class="bw-top"><b>${fmt(last.kg)}<small> kg</small></b>${dl !== null ? `<span class="dl">${dl > 0 ? '+' : ''}${fmt(dl)} kg in 30 Tagen</span>` : ''}</div><div class="fig sm"><svg id="bwchart" role="img" aria-label="Verlauf Körpergewicht"></svg></div>` : '<p class="muted">Trag dein Gewicht ein, dann siehst du hier den Verlauf.</p>'}
  <form id="bwForm" class="bw-form"><input name="kg" type="number" step="0.1" min="20" max="400" inputmode="decimal" placeholder="z. B. 80,5" aria-label="Körpergewicht in kg" required><input name="day" type="date" value="${todayStr()}" max="${todayStr()}" aria-label="Datum" required><button class="btn pri">Eintragen</button></form></div>`;
}
/* ===== Training nachträglich bearbeiten (Zeit, Sätze, Notiz) ===== */
const p2 = n => String(n).padStart(2, '0');
const dLoc = t => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}` };
const tLoc = t => { const d = new Date(t); return `${p2(d.getHours())}:${p2(d.getMinutes())}` };
const weFind = id => mine().find(x => x.id === id) || outbox().find(x => x.id === id);
function weOpen(id) {
  const w = weFind(id); if (!w) { toast('Training nicht gefunden.'); return }
  const en = ts(w), st = Date.parse(w.started_at) || en - Math.max(1, num(w.duration_min)) * 60e3;
  S.we = { id, date: dLoc(st), from: tLoc(st), to: tLoc(en), note: w.note || '', ex: arr(w.exercises).map(e => ({ ...e, sets: arr(e.sets).map(x => ({ ...x })) })) };
  openSheet({ k: 'wedit' });
}
function weRange() {
  const d = S.we; if (!d) return null; const st = Date.parse(`${d.date}T${d.from}`); let en = Date.parse(`${d.date}T${d.to}`);
  if (!(st > 0) || !(en > 0)) return null; const night = en <= st; if (night) en += DAY; return { st, en, min: Math.round((en - st) / 60000), night };
}
function weSync() {
  const f = $('#wEditForm'); if (!f || !S.we) return; const fd = new FormData(f), d = S.we;
  for (const k of ['date', 'from', 'to']) if (fd.get(k)) d[k] = String(fd.get(k));
  if (fd.get('note') !== null) d.note = String(fd.get('note'));
  d.ex.forEach((e, i) => e.sets.forEach((x, j) => { const kg = fd.get(`kg${i}_${j}`), r = fd.get(`r${i}_${j}`); if (kg !== null) x.kg = num(kg); if (r !== null) x.r = num(r) }));
}
const weDurHtml = () => { const r = weRange(); return r ? `${ic('timer')}<span>Dauer <b>${durTxt(r.min)}</b>${r.night ? ' · endet am nächsten Tag' : ''}</span>` : `${ic('info')}<span>Bitte Datum und Uhrzeit prüfen.</span>` };
function weDurUpd() { weSync(); const el = $('#weDur'); if (el) el.innerHTML = weDurHtml() }
function shWEdit() {
  const d = S.we, w = d && weFind(d.id); if (!w) return `<div class="grab"></div><h2 id="shT">Training bearbeiten</h2><p class="muted">Das Training gibt es nicht mehr.</p>`;
  const r = weRange();
  return `<div class="grab"></div><h2 id="shT">Training bearbeiten</h2><p class="muted">${esc(wTitle(w))}</p>
  <form id="wEditForm" class="we" autocomplete="off" novalidate>
    <span class="lbl">Wann warst du da?</span>
    <div class="we-time"><label class="we-f we-d"><span>Datum</span><input type="date" name="date" value="${d.date}" max="${todayStr()}" required></label>
      <label class="we-f"><span>Von</span><input type="time" name="from" value="${d.from}" required></label>
      <label class="we-f"><span>Bis</span><input type="time" name="to" value="${d.to}" required></label></div>
    <p class="we-dur${r && r.min > 180 ? ' warn' : ''}" id="weDur">${weDurHtml()}</p>
    <div class="chips we-q" role="group" aria-label="Dauer schnell setzen">${[45, 60, 75, 90, 120].map(m => `<button type="button" class="chip${r && r.min === m ? ' sel' : ''}" data-act="wedur" data-id="${m}">${durTxt(m)}</button>`).join('')}</div>
    <p class="muted small we-hint">Die Chips setzen das Ende passend zum Start.</p>
    <span class="lbl">Sätze</span>
    ${d.ex.map((e, i) => { let n = 0; const vis = e.sets.filter(x => !x.rm).length; return `<div class="we-ex${vis ? '' : ' gone'}"><b>${esc(canon(e.n))}</b>${vis ? e.sets.map((x, j) => { if (x.rm) return ''; const lab = x.w ? 'A' : x.d ? 'D' : String(++n); return `<div class="we-s"><span class="we-n${x.w ? ' w' : x.d ? ' d' : ''}" title="${x.w ? 'Aufwärmsatz' : x.d ? 'Dropsatz' : 'Satz ' + lab}">${lab}</span><input name="kg${i}_${j}" type="number" inputmode="decimal" step="any" min="0" max="1000" value="${num(x.kg) || ''}" placeholder="0" aria-label="${esc(canon(e.n))} Satz ${lab} Gewicht in kg"><span class="we-u">kg ×</span><input name="r${i}_${j}" type="number" inputmode="numeric" step="1" min="0" max="999" value="${num(x.r) || ''}" placeholder="0" aria-label="${esc(canon(e.n))} Satz ${lab} Wiederholungen"><button type="button" class="btn icon ghost sm" data-act="wesrm" data-i="${i}" data-j="${j}" aria-label="Satz ${lab} entfernen">${ic('close')}</button></div>` }).join('') : `<small class="muted">Alle Sätze entfernt – die Übung fällt beim Speichern weg.</small>`}</div>` }).join('')}
    <span class="lbl">Notiz</span><textarea name="note" rows="2" maxlength="500" placeholder="Wie lief's?">${esc(d.note)}</textarea>
    <button class="btn pri big" style="margin-top:16px">Speichern</button>
  </form>`;
}
function histCard(w) {
  const ex = arr(w.exercises), open = S.openH.has(w.id), prs = arr(w.prs);
  return `<details class="card hist" data-id="${esc(w.id)}"${open ? ' open' : ''}><summary><div><b>${esc(wTitle(w))}</b><small>${esc(dayFmt(ts(w)))} · ${fmt(w.duration_min, 0)} min · ${fmt((+w.volume || 0) / 1000)} t</small></div>${prs.length ? `<span class="pr">${ic('trophy')}${prs.length}</span>` : ''}${ic('chev', 'chev')}</summary>
  <div class="hist-b">${(() => { const L = mLoad(ex); return Object.keys(L).length ? `<div class="hist-map">${bodyMap(L, { labels: false, when: 'in diesem Training' })}</div>` : '' })()}${ex.map(e => `<div class="he"><b>${esc(canon(e.n))}</b><span>${arr(e.sets).map(s => `<i${s.w ? ' class="w"' : s.d ? ' class="dd"' : ''}>${s.d ? 'D ' : ''}${num(s.kg) ? fmt(s.kg) + '×' : ''}${fmt(s.r, 0)}</i>`).join('')}</span></div>`).join('')}
  ${w.note ? `<p class="fnote">„${esc(w.note)}“</p>` : ''}
  <div class="plan-f"><button class="btn sm sec" data-act="wedit" data-id="${esc(w.id)}">${ic('edit')}Bearbeiten</button>${P.stv ? `<button class="btn sm ghost" data-act="stvcopy" data-id="${esc(w.id)}">${ic('copy')}Strava</button>` : ''}<button class="btn sm ${S.arm === 'l' + w.id ? 'danger' : 'ghost'}" data-act="dellog" data-id="${esc(w.id)}">${ic('trash')}${S.arm === 'l' + w.id ? 'Wirklich löschen?' : 'Löschen'}</button></div></div></details>`;
}
function vProgress() {
  const mw = mine();
  if (!mw.length) return `<h1 class="vt">Fortschritt</h1><div class="card empty">${ic('trophy', 'big-i')}<h3>Noch keine Trainings</h3><p class="muted">Nach deinem ersten Training siehst du hier Kurven, Rekorde und deine Trainingstage.</p><div class="row"><a class="btn pri" href="#home">Training starten</a></div></div>${bwCard()}`;
  const ws = weekStart(Date.now()), wk = mw.filter(w => ts(w) >= ws), st = streak(mw);
  const freq = {}; for (const w of mw) for (const e of arr(w.exercises)) freq[e.n] = (freq[e.n] || 0) + 1;
  const names = Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
  if (!names.includes(S.exSel)) S.exSel = names.find(n => bestIn(n, mw) > 0) || names[0];
  const gs = {}; GROUPS.forEach(g => gs[g] = 0);
  const d7 = Date.now() - 7 * DAY; for (const w of mw.filter(w => ts(w) >= d7)) for (const e of arr(w.exercises)) { const g = groupOf(e.n); if (g in gs) gs[g] += work(e.sets).length }
  const gmax = Math.max(10, ...Object.values(gs));
  const recs = names.map(n => ({ n, b: bestIn(n, mw), mx: Math.max(0, ...mw.flatMap(w => arr(w.exercises).filter(e => xk(e.n) === xk(n)).flatMap(e => work(e.sets).map(s => num(s.kg))))) })).filter(r => r.b > 0).sort((a, b) => b.b - a.b).slice(0, 8);
  return `<h1 class="vt">Fortschritt</h1>
  <div class="stats">${stat('dumbbell', mw.length, 0, 'Trainings gesamt')}${stat('check', wk.length, 0, 'diese Woche')}${stat('layers', volOf(wk.flatMap(w => arr(w.exercises))) / 1000, 1, 'Tonnen diese Woche')}${stat('flame', st, 0, st === 1 ? 'Woche am Stück' : 'Wochen am Stück')}</div>
  <div class="card"><div class="card-h"><h3>Trainingstage</h3><small>letzte 17 Wochen</small></div>${heat(mw)}</div>
  ${progSteps()}
  ${reviewCard()}
  <div class="card"><div class="card-h"><h3>Kraftkurve</h3><small>geschätztes 1RM</small></div>
    <div class="chips">${names.slice(0, 14).map(n => `<button class="chip${n === S.exSel ? ' sel' : ''}" data-act="exsel" data-id="${esc(n)}">${esc(n)}</button>`).join('')}</div>
    <div class="fig"><svg id="chart" role="img" aria-label="Kraftverlauf ${esc(S.exSel)}"></svg></div>
    <p class="muted small" style="margin-top:8px">Bester Satz je Training, umgerechnet auf eine Wiederholung (Epley-Formel).</p></div>
  ${(() => { const L = mLoad(mw.filter(w => ts(w) >= d7).flatMap(w => arr(w.exercises))), top = Object.entries(L).sort((a, b) => b[1] - a[1]), mx = Math.max(10, ...Object.values(L)); return `<div class="card"><div class="card-h"><h3>Trainierte Muskeln</h3><small>letzte 7 Tage</small></div>
    ${bodyMap(L, { cap: 12, when: 'in den letzten 7 Tagen' })}<p class="muted small center" style="margin:4px 0 12px">Voll eingefärbt ab etwa 12 Sätzen pro Woche · Hilfsmuskeln zählen halb · Tippen zeigt die Sätze</p>
    ${top.length ? `<div class="bars mbars">${top.slice(0, 8).map(([k, v]) => `<div class="bar"><span>${esc(MUSN(k))}</span><div class="tr"><i style="width:${v / mx * 100}%"></i></div><b>${fmt(v, v % 1 ? 1 : 0)}</b></div>`).join('')}</div>` : '<p class="muted center">Diese Woche noch nichts trainiert.</p>'}</div>` })()}
  ${areaOn('bw') ? bwCard() : ''}
  ${recs.length ? `<div class="card"><div class="card-h"><h3>Rekorde</h3><small>bestes 1RM</small></div>${recs.map(r => `<div class="rec"><span class="ti">${ic('trophy')}</span><div><b>${esc(r.n)}</b><small>Max. Gewicht ${fmt(r.mx)} kg</small></div><span class="v">${fmt(r.b)} kg</span></div>`).join('')}</div>` : ''}
  ${(() => { const got = new Set(earned(badgeState(S.me, crownMap(crewIdsNow()))).map(b => b.id)); return `<div class="card"><div class="card-h"><h3>Abzeichen</h3><small>${got.size} von ${BADGES.length}</small></div><div class="bgrid">${BADGES.slice().sort((a, b) => got.has(b.id) - got.has(a.id) ? (got.has(b.id) ? 1 : -1) : 0).map(b => badgeTile(b, got.has(b.id))).join('')}</div></div>` })()}
  <div class="sec-h"><h3>Alle Trainings</h3></div>
  ${mw.slice(0, 60).map(histCard).join('')}`;
}

/* ===== Crew-Rekorde ===== */
let CREV = {};
const crewIds = cid => { if (!cid) return [S.me]; const cm = arr(S.cm), ids = cm.length ? cm.filter(m => m.crew_id === cid).map(m => m.user_id) : S.members.filter(p => p.crew_id === cid).map(p => p.id); if (!ids.includes(S.me)) ids.push(S.me); return ids };
const crewIdsNow = () => crewIds(S.crew && S.crew.id);
// Meine Crews in der Reihenfolge, in der ich beigetreten bin
const myCrews = () => { const cs = arr(S.crews).length ? arr(S.crews) : (S.crew ? [S.crew] : []), j = id => { const m = arr(S.cm).find(x => x.crew_id === id && x.user_id === S.me); return m ? String(m.joined_at || '') : '' }; return cs.slice().sort((a, b) => j(a.id).localeCompare(j(b.id))) };
const MAX_CREWS = 3;
function crewSwitch() {
  if (!S.crew) return '';
  const cs = myCrews(); if (cs.length < 2) return '';
  return `<div class="seg crew-seg" role="tablist" aria-label="Deine Crews" style="grid-template-columns:repeat(${cs.length},minmax(0,1fr))${cs.length < MAX_CREWS ? ' 44px' : ''}">${cs.map(c => `<button role="tab" aria-pressed="${c.id === S.crew.id}" aria-selected="${c.id === S.crew.id}" data-act="crewsw" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join('')}${cs.length < MAX_CREWS ? `<button class="crew-add" data-act="crewadd" aria-label="Weitere Crew hinzufügen">${ic('plus')}</button>` : ''}</div>`;
}
function shCrewAdd() {
  const n = myCrews().length;
  if (n >= MAX_CREWS) return `<div class="grab"></div><h2 id="shT">Weitere Crew</h2><div class="note">${ic('info')}<p>Du bist schon in ${MAX_CREWS} Crews. Verlass zuerst eine, dann kannst du einer neuen beitreten.</p></div><button class="btn pri big" data-act="closesheet">Okay</button>`;
  return `<div class="grab"></div><h2 id="shT">Weitere Crew</h2>
  <p class="muted">Du bist in ${n} von ${MAX_CREWS} Crews. Was du teilst, gilt für alle deine Crews.</p>
  <form class="card" id="crewJoin"><h3>${ic('crew')}Mit Code beitreten</h3><label for="cj">Einladungscode</label><input id="cj" name="code" class="code-in" maxlength="8" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Code" required><p class="err" id="joinErr" role="alert"></p><button class="btn pri wide">Beitreten</button></form>
  <form class="card" id="crewCreate"><h3>${ic('plus')}Neue Crew gründen</h3><label for="cc">Name der Crew</label><input id="cc" name="cname" maxlength="40" placeholder="z. B. Laufgruppe" required><p class="err" id="createErr" role="alert"></p><button class="btn sec wide">Crew gründen</button></form>`;
}
const topKg = e => Math.max(0, ...work(e.sets).filter(s => num(s.r) > 0).map(s => num(s.kg)));
function crewBoard(ids, mode) {
  const map = {};
  for (const w of WK()) {
    if (!ids.includes(w.owner)) continue;
    for (const e of arr(w.exercises)) {
      const k = xk(e.n), m = map[k] || (map[k] = { n: canon(e.n), per: {} });
      for (const s of work(e.sets)) {
        const kg = num(s.kg), r = num(s.r); if (kg <= 0 || r <= 0) continue;
        const v = mode === 'e1' ? e1(kg, r) : kg, cur = m.per[w.owner], t = ts(w);
        if (!cur || v > cur.v + 1e-9 || (Math.abs(v - cur.v) < 1e-9 && (r > cur.r || (r === cur.r && t < cur.t)))) m.per[w.owner] = { v, kg, r, t };
      }
    }
  }
  return Object.values(map).map(m => ({ n: m.n, rank: Object.entries(m.per).map(([id, x]) => ({ id, ...x })).sort((a, b) => b.v - a.v || b.r - a.r || a.t - b.t) }))
    .filter(x => x.rank.length).sort((a, b) => b.rank.length - a.rank.length || b.rank[0].v - a.rank[0].v);
}
function crewEvents(ids) {
  const ev = {}, best = {};
  for (const w of WK().filter(w => ids.includes(w.owner)).sort((a, b) => ts(a) - ts(b))) {
    for (const e of arr(w.exercises)) {
      const k = xk(e.n), mx = topKg(e); if (!mx) continue; const b = best[k];
      if (b && mx > b.kg + 1e-9) (ev[w.id] || (ev[w.id] = [])).push({ n: canon(e.n), kg: mx, prev: b.owner });
      if (!b || mx > b.kg + 1e-9) best[k] = { kg: mx, owner: w.owner };
    }
  }
  return ev;
}
function recRow(b, mode) {
  const top = b.rank[0], me = top.id === S.me, key = 'r:' + low(b.n), open = S.openH.has(key);
  const val = x => `${fmt(mode === 'e1' ? x.v : x.kg)} kg`, sub = x => mode === 'e1' ? `aus ${fmt(x.kg)} × ${fmt(x.r, 0)}` : `× ${fmt(x.r, 0)} Wdh.`;
  return `<details class="crec${me ? ' me' : ''}" data-id="${esc(key)}"${open ? ' open' : ''}><summary><span class="ti crown">${ic('crown')}</span><div><b>${esc(b.n)}</b><small>${av(top.id, 18)}${esc(nameOf(top.id))}${me ? ' (du)' : ''} · ${esc(dayFmt(top.t))}</small></div><span class="v">${val(top)}<small>${sub(top)}</small></span>${ic('chev', 'chev')}</summary>
  <ol class="podium">${b.rank.map((x, k) => `<li class="${x.id === S.me ? 'me' : ''}"><span class="rk">${k + 1}</span>${av(x.id, 30)}<span class="pn">${esc(nameOf(x.id))}</span><span class="v">${val(x)}<small>${sub(x)}</small></span></li>`).join('')}</ol></details>`;
}

/* ===== Abzeichen ===== */
const BADGES = [
  { id: 'first', n: 'Erster Schritt', d: 'Erstes Training abgeschlossen', i: 'play', t: s => s.n >= 1 },
  { id: 'w10', n: 'Dranbleiber', d: '10 Trainings', i: 'dumbbell', t: s => s.n >= 10 },
  { id: 'w25', n: 'Stammgast', d: '25 Trainings', i: 'dumbbell', t: s => s.n >= 25 },
  { id: 'w50', n: 'Eisenfresser', d: '50 Trainings', i: 'dumbbell', t: s => s.n >= 50 },
  { id: 'w100', n: 'Centurion', d: '100 Trainings', i: 'crown', t: s => s.n >= 100 },
  { id: 's4', n: 'Serientäter', d: '4 Wochen am Stück trainiert', i: 'flame', t: s => s.sm >= 4 },
  { id: 's8', n: 'Gewohnheitstier', d: '8 Wochen am Stück trainiert', i: 'flame', t: s => s.sm >= 8 },
  { id: 's12', n: 'Unaufhaltsam', d: '12 Wochen am Stück trainiert', i: 'flame', t: s => s.sm >= 12 },
  { id: 'v5', n: 'Fünf-Tonner', d: '5 t in einem Training bewegt', i: 'layers', t: s => s.mv >= 5000 },
  { id: 'v10', n: 'Zehn-Tonner', d: '10 t in einem Training bewegt', i: 'layers', t: s => s.mv >= 10000 },
  { id: 't100', n: '100-Tonnen-Club', d: '100 t insgesamt bewegt', i: 'layers', t: s => s.tot >= 1e5 },
  { id: 't500', n: 'Halbe Kilotonne', d: '500 t insgesamt bewegt', i: 'layers', t: s => s.tot >= 5e5 },
  { id: 't1000', n: 'Kilotonne', d: '1000 t insgesamt bewegt', i: 'crown', t: s => s.tot >= 1e6 },
  { id: 'pr10', n: 'Rekordjäger', d: '10 persönliche Rekorde', i: 'trophy', t: s => s.pr >= 10 },
  { id: 'pr50', n: 'Rekordmaschine', d: '50 persönliche Rekorde', i: 'trophy', t: s => s.pr >= 50 },
  { id: 'b100', n: 'Bank-Club 100', d: 'Bankdrücken mit 100 kg', i: 'trophy', t: s => (s.mx['bankdrücken'] || 0) >= 100 },
  { id: 'q140', n: 'Kniebeuge-Club 140', d: 'Kniebeuge mit 140 kg', i: 'trophy', t: s => (s.mx['kniebeuge'] || 0) >= 140 },
  { id: 'd180', n: 'Kreuzheben-Club 180', d: 'Kreuzheben mit 180 kg', i: 'trophy', t: s => (s.mx['kreuzheben'] || 0) >= 180 },
  { id: 'early', n: 'Frühaufsteher', d: 'Training vor 7 Uhr begonnen', i: 'sun', t: s => s.early },
  { id: 'night', n: 'Nachteule', d: 'Training nach 22 Uhr beendet', i: 'moon', t: s => s.night },
  { id: 'long', n: 'Marathon', d: 'Training über 2 Stunden', i: 'timer', t: s => s.md >= 120 },
  { id: 'king', n: 'Crew-König', d: '5 Crew-Rekorde gleichzeitig halten', i: 'crown', t: s => s.crowns >= 5 }
];
const HEX = 'M27 8h46l23 42-23 42H27L4 50z';
function bStats() { return { n: 0, tot: 0, mv: 0, md: 0, pr: 0, early: false, night: false, mx: {}, wk: new Set(), sm: 0, crowns: 0 } }
function bAdd(st, w) {
  st.n++; const v = +w.volume || 0; st.tot += v; st.mv = Math.max(st.mv, v); st.md = Math.max(st.md, +w.duration_min || 0); st.pr += arr(w.prs).length;
  const sh = new Date(Date.parse(w.started_at) || ts(w)).getHours(); if (sh >= 4 && sh < 7) st.early = true;
  const fh = new Date(ts(w)).getHours(); if (fh >= 22 || fh < 3) st.night = true;
  for (const e of arr(w.exercises)) { const k = xk(e.n), m = topKg(e); if (m > (st.mx[k] || 0)) st.mx[k] = m }
  const wk = weekStart(ts(w)); st.wk.add(wk);
  const d = new Date(wk); let c = 0; while (st.wk.has(weekStart(d.getTime()))) { c++; d.setDate(d.getDate() - 7) } st.sm = Math.max(st.sm, c);
}
function badgeState(id, crowns) { const st = bStats(); for (const w of WK().filter(w => w.owner === id).sort((a, b) => ts(a) - ts(b))) bAdd(st, w); st.crowns = crowns ? (crowns[id] || 0) : 0; return st }
const earned = st => BADGES.filter(b => b.t(st));
function crownMap(ids) { const m = {}; if (!S.crew) return m; for (const b of crewBoard(ids, 'kg')) m[b.rank[0].id] = (m[b.rank[0].id] || 0) + 1; return m }
let BADGEV = {};
function badgeEvents(ids) {
  const ev = {};
  for (const id of ids) {
    const st = bStats(), have = new Set();
    for (const w of WK().filter(w => w.owner === id).sort((a, b) => ts(a) - ts(b))) {
      bAdd(st, w); const nw = BADGES.filter(b => b.id !== 'king' && !have.has(b.id) && b.t(st));
      if (nw.length) ev[w.id] = nw; nw.forEach(b => have.add(b.id));
    }
  }
  return ev;
}
const bHex = (b, cls = '') => `<span class="bhex ${cls}"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${HEX}"/></svg>${ic(b.i)}</span>`;
const badgeTile = (b, on) => `<button class="bdg${on ? ' on' : ''}" data-act="badge" data-id="${b.id}" aria-label="${esc(b.n)}: ${esc(b.d)}${on ? '' : ' (noch nicht erreicht)'}">${bHex(b)}<small>${esc(b.n)}</small></button>`;

/* ===== Monats-Rückblick ===== */
const mKey = t => { const d = new Date(t); return d.getFullYear() * 12 + d.getMonth() };
const mName = k => new Date(Math.floor(k / 12), k % 12, 1).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
const mShort = k => mName(k).split(' ')[0];
function monthOpts(list) { const ks = new Set(list.map(w => mKey(ts(w)))); ks.add(mKey(Date.now())); return [...ks].sort((a, b) => b - a).slice(0, 6) }
function mStats(list) {
  const ex = list.flatMap(w => arr(w.exercises));
  const sets = ex.reduce((a, e) => a + work(e.sets).length, 0), reps = ex.reduce((a, e) => a + work(e.sets).reduce((b, s) => b + num(s.r), 0), 0);
  let heavy = null; for (const e of ex) { const m = topKg(e); if (m && (!heavy || m > heavy.kg)) heavy = { kg: m, n: e.n } }
  const cnt = {}; for (const e of ex) cnt[e.n] = (cnt[e.n] || 0) + work(e.sets).length; const fav = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0];
  return { n: list.length, skip: list.reduce((a, w) => a + (+w.skipped || 0), 0), vol: list.reduce((a, w) => a + (+w.volume || 0), 0), sets, reps, days: new Set(list.map(w => new Date(ts(w)).toDateString())).size, dur: list.reduce((a, w) => a + (+w.duration_min || 0), 0), prs: list.reduce((a, w) => a + arr(w.prs).length, 0), heavy, fav, favSets: fav ? cnt[fav] : 0 };
}
function pickMonth(cur, opts, list) { if (opts.includes(cur)) return cur; return opts.find(o => list.some(w => mKey(ts(w)) === o)) || opts[0] }
function reviewCard() {
  const mw = mine(), opts = monthOpts(mw); S.revM = pickMonth(S.revM, opts, mw);
  const k = S.revM, cur = mStats(mw.filter(w => mKey(ts(w)) === k)), prev = mStats(mw.filter(w => mKey(ts(w)) === k - 1));
  const dv = prev.vol && cur.n ? Math.round((cur.vol - prev.vol) / prev.vol * 100) : null;
  return `<div class="card review"><div class="card-h"><h3>Monats-Rückblick</h3>${cur.n ? `<button class="btn sm ghost" data-act="sharereview">${ic('share')}Teilen</button>` : ''}</div>
  <div class="chips">${opts.map(o => `<button class="chip${o === k ? ' sel' : ''}" data-act="revm" data-id="${o}">${esc(mName(o))}</button>`).join('')}</div>
  ${cur.n ? `<div class="rv-hero"><b>${fmt(cur.vol / 1000, 1)} t</b><span>bewegt im ${esc(mShort(k))}${dv !== null ? ` · <em class="${dv >= 0 ? 'pos' : 'neg'}">${dv >= 0 ? '+' : ''}${dv} % zum Vormonat</em>` : ''}</span></div>
  <div class="rv-grid"><div><b>${cur.n}</b><span>Trainings</span></div><div><b>${cur.days}</b><span>Trainingstage</span></div><div><b>${fmt(cur.sets, 0)}</b><span>Sätze</span></div><div><b>${fmt(cur.reps, 0)}</b><span>Wiederholungen</span></div><div><b>${fmt(cur.dur / 60, 1)} h</b><span>Trainingszeit</span></div><div><b>${cur.prs}</b><span>neue Rekorde</span></div></div>
  <div class="rv-rows">${cur.heavy ? `<p>${ic('trophy')}<span>Schwerster Satz</span><b>${fmt(cur.heavy.kg)} kg · ${esc(cur.heavy.n)}</b></p>` : ''}${cur.fav ? `<p>${ic('flame')}<span>Lieblingsübung</span><b>${esc(cur.fav)} · ${cur.favSets} Sätze</b></p>` : ''}${cur.skip ? `<p>${ic('skip')}<span>Übersprungen</span><b>${cur.skip} ${cur.skip === 1 ? 'Satz' : 'Sätze'}</b></p>` : ''}</div>` : `<p class="muted">Im ${esc(mShort(k))} hast du noch nicht trainiert.</p>`}</div>`;
}
function crewReview(ids) {
  const all = WK().filter(w => ids.includes(w.owner)), opts = monthOpts(all); S.crevM = pickMonth(S.crevM, opts, all);
  const k = S.crevM, per = ids.map(id => ({ id, ...mStats(all.filter(w => w.owner === id && mKey(ts(w)) === k)) }));
  const tn = per.reduce((a, p) => a + p.n, 0), tv = per.reduce((a, p) => a + p.vol, 0);
  const CATS = [
    { k: 'vol', n: 'Meistes Gewicht bewegt', i: 'layers', v: p => p.vol, f: p => fmt(p.vol / 1000, 1) + ' t' },
    { k: 'n', n: 'Meiste Trainings', i: 'dumbbell', v: p => p.n, f: p => String(p.n) },
    { k: 'sets', n: 'Meiste Sätze', i: 'check', v: p => p.sets, f: p => fmt(p.sets, 0) },
    { k: 'reps', n: 'Meiste Wiederholungen', i: 'up', v: p => p.reps, f: p => fmt(p.reps, 0) },
    { k: 'heavy', n: 'Schwerster Satz', i: 'trophy', v: p => p.heavy ? p.heavy.kg : 0, f: p => p.heavy ? fmt(p.heavy.kg) + ' kg' : '–', s: p => p.heavy ? p.heavy.n : '' },
    { k: 'prs', n: 'Meiste Rekorde', i: 'crown', v: p => p.prs, f: p => String(p.prs) },
    { k: 'dur', n: 'Meiste Trainingszeit', i: 'timer', v: p => p.dur, f: p => fmt(p.dur / 60, 1) + ' h' },
    { k: 'days', n: 'Meiste Trainingstage', i: 'calendar', v: p => p.days, f: p => String(p.days) },
    { k: 'skip', n: 'Größter Skipper', i: 'skip', v: p => p.skip, f: p => p.skip + (p.skip === 1 ? ' Satz' : ' Sätze'), s: () => 'übersprungen' }];
  return `<div class="sec-h"><h3>Monats-Rückblick</h3></div>
  <div class="chips">${opts.map(o => `<button class="chip${o === k ? ' sel' : ''}" data-act="crevm" data-id="${o}">${esc(mName(o))}</button>`).join('')}</div>
  ${tn ? `<div class="card crecs crev"><p class="crev-sum">Zusammen <b>${tn} ${tn === 1 ? 'Training' : 'Trainings'}</b> und <b>${fmt(tv / 1000, 1)} t</b> im ${esc(mShort(k))}.</p>${CATS.map(c => {
    const r = per.filter(p => c.v(p) > 0).sort((a, b) => c.v(b) - c.v(a)); if (!r.length) return '';
    const key = 'm:' + c.k, open = S.openH.has(key), sub = p => c.s ? `<small>${esc(c.s(p))}</small>` : '';
    return `<details class="crec${r[0].id === S.me ? ' me' : ''}" data-id="${key}"${open ? ' open' : ''}><summary><span class="ti crown">${ic(c.i)}</span><div><b>${c.n}</b><small>${av(r[0].id, 18)}${esc(nameOf(r[0].id))}${r[0].id === S.me ? ' (du)' : ''}</small></div><span class="v">${esc(c.f(r[0]))}${sub(r[0])}</span>${ic('chev', 'chev')}</summary>
    <ol class="podium">${r.map((p, i) => `<li class="${p.id === S.me ? 'me' : ''}"><span class="rk">${i + 1}</span>${av(p.id, 30)}<span class="pn">${esc(nameOf(p.id))}</span><span class="v">${esc(c.f(p))}${sub(p)}</span></li>`).join('')}</ol></details>` }).join('')}</div>` : `<p class="muted">Im ${esc(mShort(k))} hat noch niemand trainiert.</p>`}`;
}

function feedCard(w) {
  const own = w.owner === S.me, ks = S.kudos.filter(k => k.workout_id === w.id), on = ks.some(k => k.user_id === S.me), ex = arr(w.exercises), prs = arr(w.prs);
  const pend = outbox().some(o => o.id === w.id), cr = CREV[w.id] || [];
  return `<article class="card feed"><div class="fhead"><button class="fwho" data-act="member" data-id="${esc(w.owner)}" aria-label="Profil von ${esc(nameOf(w.owner))}">${av(w.owner, 42)}</button><div><b class="fname" data-act="member" data-id="${esc(w.owner)}">${esc(nameOf(w.owner))}</b><small>${esc(ago(ts(w)))}${pend ? ' · wartet auf Upload' : ''}</small></div>${cr.length ? `<span class="pr">${ic('crown')}Crew-Rekord</span>` : prs.length ? `<span class="pr">${ic('trophy')}${prs.length} ${prs.length === 1 ? 'Rekord' : 'Rekorde'}</span>` : ''}</div>
  <h4 class="ftitle">${esc(wTitle(w))}</h4>
  ${(BADGEV[w.id] || []).length ? `<div class="bline">${BADGEV[w.id].map(b => `<p>${bHex(b, 'xs')}<span>Neues Abzeichen: <b>${esc(b.n)}</b></span></p>`).join('')}</div>` : ''}
  ${cr.length ? `<div class="crline">${cr.map(c => `<p>${ic('crown')}<span><b>${esc(c.n)}</b> · ${fmt(c.kg)} kg${c.prev !== w.owner ? ' – vorher ' + esc(first(nameOf(c.prev))) : ''}</span></p>`).join('')}</div>` : ''}
  <div class="fstats"><span><b>${fmt(w.duration_min, 0)} min</b>Dauer</span><span><b>${setsCount(ex)}</b>Sätze</span><span><b>${fmt((+w.volume || 0) / 1000)} t</b>Volumen</span></div>
  <ul class="fex">${ex.slice(0, 3).map(e => `<li>${esc(sumEx(e))}</li>`).join('')}${ex.length > 3 ? `<li>+ ${ex.length - 3} weitere</li>` : ''}</ul>
  ${w.note ? `<p class="fnote">„${esc(w.note)}“</p>` : ''}
  <div class="ffoot"><button class="kudo${on ? ' on' : ''}" data-act="kudo" data-id="${esc(w.id)}"${own ? ' disabled' : ''} aria-pressed="${on}">${ic('bolt')}<span class="kn">${ks.length || ''}</span>Respekt</button>${ks.length ? `<div class="stack sm">${ks.slice(0, 5).map(k => av(k.user_id, 26)).join('')}</div>` : ''}${own ? `<button class="lnk fedit" data-act="wedit" data-id="${esc(w.id)}">${ic('edit')}Bearbeiten</button>` : ''}</div></article>`;
}
function vCrew() {
  if (!S.crew) return `<h1 class="vt">Crew</h1><div class="card empty">${ic('crew', 'big-i')}<h3>Noch keine Crew</h3><p class="muted">Gründe eine Crew oder tritt mit einem Code bei – dann seht ihr gegenseitig eure Trainings, Pläne und Rekorde.</p><div class="row"><button class="btn pri" data-act="crewsetup">Crew gründen oder beitreten</button></div></div>`;
  const ids = crewIdsNow();
  const ws = weekStart(Date.now()), all = WK(), key = S.lbMode === 'v' ? 'v' : 'n', tOn = inCrew('train'), tIds = ids.filter(id => crewSees(id, 'train'));
  const rows = tIds.map(id => { const l = all.filter(w => w.owner === id && ts(w) >= ws); return { id, n: l.length, v: volOf(l.flatMap(w => arr(w.exercises))), tot: all.filter(w => w.owner === id).length } }).sort((a, b) => b[key] - a[key] || b.n - a.n || b.v - a.v);
  const mx = Math.max(1, ...rows.map(r => r[key])), feed = tOn ? all.filter(w => tIds.includes(w.owner)).slice(0, 30) : [];
  const rmode = S.recMode === 'e1' ? 'e1' : 'kg', board = tOn ? crewBoard(tIds, rmode) : [], held = board.filter(b => b.rank[0].id === S.me).length, show = S.recAll ? board : board.slice(0, 8);
  const owner = S.crew.created_by === S.me, cm = crownMap(tIds);
  return `<h1 class="vt">Crew</h1>
  ${crewSwitch()}
  ${liveCards(ids)}
  <section class="card crewcard"><div class="crew-h"><div><small class="muted">Deine Crew</small><h2 class="cname">${esc(S.crew.name)}${owner ? `<button class="btn icon sm ghost" data-act="crewname" aria-label="Crew-Namen ändern">${ic('edit')}</button>` : ''}</h2><p class="muted small">${ids.length} ${ids.length === 1 ? 'Mitglied' : 'Mitglieder'}</p></div><div class="stack">${ids.slice(0, 4).map(id => av(id, 34)).join('')}${ids.length > 4 ? `<span class="av more" style="--s:34px">+${ids.length - 4}</span>` : ''}</div></div>
    <div class="code"><div><small>Einladungscode</small><b>${esc(S.crew.code)}</b></div><button class="btn pri sm" data-act="share">${ic('share')}Einladen</button></div>
    ${owner ? `<div class="code-f"><button class="btn sm ${S.arm === 'newcode' ? 'danger' : 'ghost'}" data-act="newcode">${S.arm === 'newcode' ? 'Alter Code wird ungültig – nochmal tippen' : 'Neuen Code erzeugen'}</button></div>` : ''}
    ${crewShareLine()}
    ${myCrews().length < 2 ? `<button class="btn sm ghost crew-more" data-act="crewadd">${ic('plus')}Weitere Crew</button>` : ''}</section>
  <div class="sec-h"><h3>Mitglieder</h3>${owner ? '<span class="muted small">Du bist Gründer</span>' : ''}</div>
  ${(() => { const srt = ids.slice().sort((a, b) => (b === S.me) - (a === S.me) || (b === S.crew.created_by) - (a === S.crew.created_by) || nameOf(a).localeCompare(nameOf(b), 'de')), show = S.mAll ? srt : srt.slice(0, 5);
    return `<div class="card mlist">${show.map(id => `<div class="mrow" data-act="member" data-id="${esc(id)}" role="button" tabindex="0" aria-label="Profil von ${esc(nameOf(id))}">${av(id, 40)}<div><b>${esc(nameOf(id))}${id === S.me ? ' <small>(du)</small>' : ''}</b><small>${id === S.crew.created_by ? 'Gründer' : 'Mitglied'}${crewSees(id, 'train') ? ` · ${earned(badgeState(id, cm)).length} Abzeichen` : ''}</small></div><i class="mchev">${ic('chev')}</i></div>`).join('')}
    ${srt.length > 5 ? `<button class="btn ghost wide sm mall" data-act="mall">${S.mAll ? 'Weniger anzeigen' : `Alle ${srt.length} Mitglieder anzeigen`}</button>` : ''}</div>` })()}
  ${tOn ? `  <div class="sec-h"><h3>Diese Woche</h3><div class="seg mini"><button data-act="lbmode" data-id="n" aria-pressed="${key === 'n'}">Trainings</button><button data-act="lbmode" data-id="v" aria-pressed="${key === 'v'}">Volumen</button></div></div>
  <div class="card lbc">${rows.map((r, k) => `<div class="lb" data-act="member" data-id="${esc(r.id)}" role="button" tabindex="0"><span class="rk">${k === 0 && r[key] > 0 ? ic('trophy') : k + 1}</span>${av(r.id, 38)}<div class="nm"><b>${esc(nameOf(r.id))}${r.id === S.me ? ' <small>(du)</small>' : ''}</b><div class="tr"><i style="width:${r[key] / mx * 100}%"></i></div></div><span class="v">${key === 'n' ? r.n : fmt(r.v / 1000) + ' t'}<small>${r.tot} ${r.tot === 1 ? 'Training' : 'Trainings'} gesamt</small></span></div>`).join('')}</div>` : ''}
  ${crewSteps(ids)}
  ${crewCardio(ids)}
  ${crewFoodCard(ids)}
  ${tOn ? `  <div class="sec-h"><h3>Crew-Rekorde</h3><div class="seg mini"><button data-act="recmode" data-id="kg" aria-pressed="${rmode === 'kg'}">Gewicht</button><button data-act="recmode" data-id="e1" aria-pressed="${rmode === 'e1'}">1RM</button></div></div>
  ${board.length ? `<p class="muted small rec-sum">Du hältst <b>${held}</b> von ${board.length} ${board.length === 1 ? 'Rekord' : 'Rekorden'}. Tipp auf eine Übung für die Rangliste.</p>
  <div class="card crecs">${show.map(b => recRow(b, rmode)).join('')}${board.length > 8 ? `<button class="btn ghost wide sm" data-act="recall">${S.recAll ? 'Weniger anzeigen' : `Alle ${board.length} Übungen anzeigen`}</button>` : ''}</div>` : '<p class="muted">Sobald jemand mit Gewicht trainiert, erscheinen hier die Bestwerte pro Übung.</p>'}` : ''}
  ${tOn ? crewReview(tIds) : ''}
  ${tOn ? `<div class="sec-h"><h3>Aktivität</h3></div>
  ${feed.map(feedCard).join('') || '<p class="muted">Noch keine Trainings in der Crew.</p>'}` : `<div class="card priv-note">${ic('lock')}<div><b>Krafttraining ist privat</b><p class="muted small">Deine Crew sieht keine Trainings, Rekorde und Pläne von dir – und du siehst Ranking, Rekorde, Rückblick und Aktivität der anderen nicht.</p><button class="btn sec sm" data-act="menuareas">Ändern</button></div></div>`}`;
}

/* ===== Sheets ===== */
/* ===== Bereiche & Privatsphäre =====
   Jeder Bereich lässt sich ausblenden (nur auf diesem Gerät) und separat für die Crew freigeben.
   „In der Crew“ aus = die Crew sieht nichts davon UND man selbst sieht diesen Bereich bei den anderen nicht. */
const AREAS = [
  { k: 'train', n: 'Krafttraining', i: 'dumbbell', d: 'Trainings, Pläne, Rekorde und Fortschritt.', c: 'Deine Trainings im Ranking und in der Aktivität, Crew-Rekorde, Monats-Rückblick, Live-Training und deine Pläne.' },
  { k: 'cardio', n: 'Cardio', i: 'run', d: 'Tab „Cardio“: Laufen, Rad, Skifahren & Co., Stoppuhr, Intervalle und Lauf-Plan.', c: 'Deine Minuten und Kilometer im Cardio-Ranking und in deinem Profil.' },
  { k: 'food', n: 'Ernährung', i: 'apple', d: 'Tab „Ernährung“: Kalorien und Makros, Barcode-Scanner und Diktieren.', c: 'Deine Kalorien pro Tag im Ranking – nur mit denen, die auch mitmachen. Was du isst, bleibt privat.' },
  { k: 'steps', n: 'Schritte', i: 'steps', d: 'Schritte aus Apple Health oder Health Connect.', c: 'Deine Schritte im Schritte-Ranking und in deinem Profil.' },
  { k: 'bw', n: 'Körpergewicht', i: 'scale', d: 'Gewicht eintragen und den Verlauf unter „Fortschritt“ sehen.', c: 'Dein aktuelles Gewicht und der Verlauf in deinem Profil.' }];
function areaOn(k) { return k === 'food' ? foodOn() : k === 'cardio' ? cardioOn() : k === 'steps' ? stepsOn() : k === 'bw' ? P.bw !== false : k === 'train' ? !(P.hide && P.hide.home) : true }
function shares(k, p) { if (!p) return false; return k === 'food' ? p.share_food === true : p['share_' + k] !== false }
function inCrew(k) { return !!S.crew && areaOn(k) && shares(k, S.profile) }
function crewSees(id, k) { return id === S.me ? inCrew(k) : inCrew(k) && shares(k, prof(id)) }
async function setShare(k, v) {
  await api.updateProfile({ ['share_' + k]: v }); S.profile['share_' + k] = v;
  if (k === 'train' && !v) { liveClear(); S.live = arr(S.live).filter(l => l.owner === S.me) }
  if (k === 'food' && !v) S.cfd = [];
  if (!api.demo) reload(); /* Server liefert die Daten der anderen nur, wenn man selbst teilt */
}
/* Tabs unten in der Leiste – jeder lässt sich ausblenden (mindestens einer bleibt) */
const TABS = [
  { v: 'home', n: 'Training', i: 'dumbbell', c: 'var(--red)', d: 'Training starten, Vorschläge für heute, deine Woche.' },
  { v: 'plaene', n: 'Pläne', i: 'list', c: '#0a84ff', d: 'Eigene Pläne, Vorlagen und Pläne der Crew.' },
  { v: 'essen', n: 'Ernährung', i: 'apple', c: '#22c55e', d: 'Kalorien und Makros, Barcode-Scanner, Diktieren.' },
  { v: 'cardio', n: 'Cardio', i: 'run', c: '#f97316', d: 'Laufen, Rad, Skifahren & Co., Stoppuhr, Intervalle, Lauf-Plan.' },
  { v: 'fortschritt', n: 'Fortschritt', i: 'trend', c: '#8b5cf6', d: 'Kurven, Rekorde, Abzeichen und Körpergewicht.' },
  { v: 'crew', n: 'Crew', i: 'crew', c: '#14b8a6', d: 'Rankings, Crew-Rekorde, Rückblick und Aktivität.' }];
function tabOn(v) { return v === 'essen' ? foodOn() : v === 'cardio' ? cardioOn() : v === 'home' && W ? true : !(P.hide && P.hide[v]) }
const firstTab = () => (TABS.find(t => tabOn(t.v)) || TABS[0]).v;
/* Vorgabe vom Server (profiles.ui), z. B. Training-Tabs für jemanden ausblenden – wird pro Gerät einmal übernommen und lässt sich danach selbst wieder ändern */
function applyUi() {
  const u = S.profile && S.profile.ui; if (!u || !u.rev || P.uiRev === u.rev) return;
  P.hide = { ...(P.hide || {}) }; for (const v of arr(u.hide)) if (TABS.some(t => t.v === v)) P.hide[v] = true;
  if (!TABS.some(t => tabOn(t.v))) P.hide = {};
  P.uiRev = u.rev; saveP();
}
function crewShareLine() {
  const on = AREAS.filter(a => inCrew(a.k));
  return `<button class="crew-priv" data-act="menuareas">${ic(on.length ? 'crew' : 'lock')}<span>${on.length ? `Du teilst: <b>${on.map(a => a.n).join(', ')}</b>` : '<b>Du teilst gerade nichts mit der Crew.</b>'}</span><em>Ändern</em></button>`;
}
const swH = (k, t, s) => `<div class="sw"><div><b id="sw-${k}">${t}</b><small>${s}</small></div><button class="tg" role="switch" aria-labelledby="sw-${k}" aria-checked="${!!P[k]}" data-act="pref" data-id="${k}"></button></div>`;
const meTop = (t, sub) => `<div class="grab"></div><div class="me-top"><button class="btn icon ghost sm" data-act="meback" aria-label="Zurück">${ic('chevl')}</button><h2 id="shT">${t}</h2></div>${sub ? `<p class="muted me-sub">${sub}</p>` : ''}`;
const mRow = (act, id, icon, c, t, sub) => `<button class="mnav-r" data-act="${act}" data-id="${esc(id)}"><span class="mnav-i" style="--c:${c}">${ic(icon)}</span><span class="mnav-t"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span>${ic('chevr')}</button>`;
const restTxt = s => s < 120 ? s + ' s' : fmt(s / 60) + ' min';
function shMe() {
  const pg = S.sheet && S.sheet.pg;
  if (pg === 'profil') return shMeProfil();
  if (pg === 'leiste') return shMeLeiste();
  if (pg === 'priv') return shMePriv();
  if (pg === 'train') return shMeTrain();
  if (pg === 'look') return shMeLook();
  if (pg === 'konto') return shMeKonto();
  const p = S.profile || {}, vis = TABS.filter(t => tabOn(t.v)), sh = AREAS.filter(a => inCrew(a.k));
  const acc = (ACCENTS.find(a => a[0] === (P.accent || 'red')) || ACCENTS[0])[1], th = { dark: 'Dunkel', light: 'Hell', system: 'Wie iPhone' }[P.theme] || 'Dunkel';
  return `<div class="grab"></div>
  <div class="me-head me-head-b" data-act="mepg" data-id="profil" role="button" tabindex="0">${av(S.me, 58, S.tmpColor || colorOf(S.me))}<div><h2 id="shT">${esc(p.name || 'Profil')}</h2><small class="muted">${esc(S.email)}${api && api.demo ? ' · Demo' : ''}</small><small class="me-edit">Profil bearbeiten</small></div>${ic('chevr')}</div>
  <span class="mgrp">Deine App</span>
  <div class="mnav">
    ${mRow('mepg', 'leiste', 'layers', '#0a84ff', 'Leiste &amp; Bereiche', esc(vis.map(t => t.n).join(' · ')))}
    ${mRow('mepg', 'priv', 'lock', '#22c55e', 'Crew &amp; Privatsphäre', S.crew ? (sh.length ? 'Du teilst: ' + esc(sh.map(a => a.n).join(', ')) : 'Du teilst gerade nichts') : 'Noch keine Crew')}
    ${mRow('mepg', 'look', 'sun', '#f5a524', 'Darstellung', `${th} · ${esc(acc)}`)}</div>
  <span class="mgrp">Einstellungen</span>
  <div class="mnav">
    ${mRow('mepg', 'train', 'dumbbell', 'var(--red)', 'Training', `Pause ${restTxt(P.restLen)} · ${P.reps ? 'Wdh. sichtbar' : 'Blind-Modus'}${P.prog ? ' · Auto-Steigern' : ''}`)}
    ${stepsOn() ? mRow('stepsetup', '', 'steps', '#14b8a6', 'Schritte einrichten', myStepDays().length ? 'Kurzbefehl, Link, Anleitung' : 'Noch nicht eingerichtet') : ''}</div>
  <div class="mnav">
    ${S.crew ? mRow('member', S.me, 'eye', '#8b5cf6', 'Mein Profil ansehen', 'So sehen dich die anderen') : ''}
    ${mRow('news', '', 'info', '#8f8f98', 'Neuigkeiten', 'Version ' + VERSION)}</div>
  ${api && api.demo ? `<button class="btn wide ${S.arm === 'reset' ? 'danger' : 'sec'}" style="margin-top:6px" data-act="resetdemo">${S.arm === 'reset' ? 'Wirklich alles zurücksetzen?' : 'Demo-Daten zurücksetzen'}</button>` : `<button class="btn sec wide" style="margin-top:6px" data-act="logout">${ic('logout')}Abmelden</button>`}
  <p class="muted small center" style="margin-top:10px">GODVYM ${VERSION}</p>`;
}
function shMeProfil() {
  const p = S.profile || {}, col = S.tmpColor || colorOf(S.me);
  return `${meTop('Profil')}
  <div class="me-head">${av(S.me, 58, col)}<div><b>${esc(p.name || 'Profil')}</b><small class="muted">${esc(S.email)}</small></div></div>
  <form id="profForm" class="card flat"><label for="pfn" style="margin-top:0">Name</label><input id="pfn" name="name" value="${esc(p.name || '')}" maxlength="30" required>
    <span class="lbl">Farbe</span><div class="colors">${PAL.map(c => `<button type="button" class="cdot" style="--c:${c}" data-act="color" data-id="${c}" aria-label="Farbe wählen" aria-pressed="${c === col}"></button>`).join('')}</div>
    <button class="btn sec wide" style="margin-top:16px">Profil speichern</button></form>
  <span class="lbl">Figur im Muskel-Männchen</span><div class="seg">${[['m', 'Männlich'], ['w', 'Weiblich']].map(([k, l]) => `<button data-act="figure" data-id="${k}" aria-pressed="${mySex() === k}">${l}</button>`).join('')}</div>
  <span class="mgrp">Konto</span>
  <div class="mnav">${mRow('mepg', 'konto', 'trash', '#ef4444', 'Konto löschen', 'Login und alle deine Daten endgültig löschen')}</div>`;
}
const delOk = v => ['LÖSCHEN', 'LOESCHEN'].includes(String(v || '').trim().toUpperCase());
function shMeKonto() {
  const demo = api && api.demo, founder = !!S.crew && S.crew.created_by === S.me, others = S.crew ? crewIdsNow().length - 1 : 0, nC = myCrews().length;
  const dc = (S.sheet && S.sheet.dc) || '', busy = !!(S.sheet && S.sheet.busy);
  const crewTxt = !S.crew ? '' : nC > 1 ? `Du verlässt alle ${nC} Crews. Wo du Gründer bist, geht die Rolle an ein anderes Mitglied – für die anderen ändert sich nichts. Übungen und Lebensmittel, die du für eine Crew angelegt hast, bleiben dort erhalten.` : founder && !others ? 'Du bist allein in deiner Crew – sie wird mitgelöscht.'
    : (founder ? 'Du bist Gründer: Die Gründer-Rolle geht an ein anderes Mitglied, die Crew bleibt bestehen.' : 'Du verlässt deine Crew, für die anderen ändert sich nichts.') + ' Übungen und Lebensmittel, die du für die Crew angelegt hast, bleiben für die anderen erhalten.';
  return `${meTop('Konto löschen')}
  <div class="note">${ic('info')}<p><b>Das kann man nicht rückgängig machen.</b> ${demo ? 'In der Vorschau werden nur die Demo-Daten auf diesem Gerät zurückgesetzt.' : 'Dein Login und alle deine Daten werden sofort und endgültig gelöscht.'}</p></div>
  <span class="lbl">Was gelöscht wird</span>
  <ul class="del-list">
    <li>Dein Profil und dein Login${S.email ? ` (${esc(S.email)})` : ''}</li>
    <li>Alle Trainings, Pläne, Notizen und Rekorde</li>
    <li>Ernährung, Cardio, Schritte und Körpergewicht</li>
    <li>Kudos, Live-Status und Push-Nachrichten</li></ul>
  ${crewTxt ? `<span class="lbl">${nC > 1 ? 'Deine Crews' : 'Deine Crew'}</span><p class="muted small">${crewTxt}</p>` : ''}
  <label for="delConf">Tippe <b>LÖSCHEN</b> zur Bestätigung</label>
  <input id="delConf" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="LÖSCHEN" value="${esc(dc)}">
  <button class="btn danger wide" style="margin-top:14px" data-act="delacct"${delOk(dc) && !busy ? '' : ' disabled'}>${busy ? 'Wird gelöscht …' : 'Konto endgültig löschen'}</button>`;
}
function shMeTrain() {
  return `${meTop('Training')}
  <span class="mgrp">Beim Trainieren</span>
  <div class="mnav pad">
  ${swH('reps', 'Wiederholungen vorher anzeigen', 'Aus = Blind-Modus: Ziel und letzte Wiederholungen bleiben verborgen. Erst beim Abhaken trägst du ein, wie viele du geschafft hast, und siehst den Vergleich.')}
  ${swH('prev', 'Werte vom letzten Mal', 'Zeigt die Spalte „Vorher“. Antippen übernimmt die Werte.')}
  ${swH('propKg', 'Gewicht auf folgende Sätze übernehmen', 'Änderst du das Gewicht eines Satzes, übernehmen die nächsten Sätze es automatisch.')}
  ${swH('wake', 'Display anlassen', 'Das iPhone geht während des Trainings nicht in den Ruhezustand.')}</div>
  <span class="mgrp">Nach dem Training</span>
  <div class="mnav pad">
  ${swH('stv', 'Für Strava kopieren', 'Zeigt nach dem Training und im Verlauf einen Knopf, der Übungen und Sätze für eine manuelle Aktivität in Strava kopiert.')}</div>
  <span class="mgrp">Pause</span>
  <div class="mnav pad">
  ${swH('autoRest', 'Pausentimer automatisch', 'Startet nach jedem abgehakten Arbeitssatz – bei Supersätzen erst nach der letzten Übung.')}
  ${swH('push', 'Nachricht bei Pausenende', 'Push-Nachricht, auch wenn das iPhone gesperrt ist. Auf dem iPhone nur über das Icon auf dem Home-Bildschirm.')}
  ${swH('sound', 'Ton bei Pausenende', 'Kurzer Signalton, wenn die Pause vorbei ist und die App offen ist.')}
  <div class="mn-in"><span class="lbl" style="margin-top:4px">Pausenlänge</span><div class="chips">${[60, 90, 120, 150, 180, 240].map(s => `<button class="chip${P.restLen === s ? ' sel' : ''}" data-act="restlen" data-id="${s}">${restTxt(s)}</button>`).join('')}</div></div></div>
  <span class="mgrp">Steigerung</span>
  <div class="mnav pad">
  ${swH('prog', 'Automatisch steigern', 'Schaffst du bei allen Sätzen das Wiederholungsziel, schlägt die App beim nächsten Mal mehr Gewicht vor.')}
  ${P.prog ? `<div class="mn-in"><span class="lbl" style="margin-top:4px">Steigerung pro Schritt</span><div class="seg">${[1, 2.5, 5].map(v => `<button data-act="inc" data-id="${v}" aria-pressed="${P.inc === v}">+${fmt(v)} kg</button>`).join('')}</div></div>` : ''}</div>`;
}
function shMeLook() {
  return `${meTop('Darstellung')}
  <span class="lbl">Modus</span><div class="seg">${[['dark', 'Dunkel'], ['light', 'Hell'], ['system', 'Wie iPhone']].map(([k, l]) => `<button data-act="theme" data-id="${k}" aria-pressed="${P.theme === k}">${l}</button>`).join('')}</div>
  <span class="lbl">Akzentfarbe <small class="muted">· ${esc((ACCENTS.find(a => a[0] === (P.accent || 'red')) || ACCENTS[0])[1])}</small></span><div class="acc-row">${ACCENTS.map(([k, l, c1, c2]) => `<button class="acc" style="--a1:${c1};--a2:${c2}" data-act="accent" data-id="${k}" aria-label="Akzentfarbe ${l}" aria-pressed="${(P.accent || 'red') === k}"></button>`).join('')}</div>`;
}
function shMeLeiste() {
  const vis = TABS.filter(t => tabOn(t.v));
  const tabRow = t => {
    const on = tabOn(t.v), lock = t.v === 'home' && !!W;
    const extra = t.v === 'cardio' && on && foodOn() ? `<div class="sw sub"><div><b id="sw-cfood">Cardio-Kalorien zum Tagesziel</b><small>Was du beim Cardio verbrennst, kommt am selben Tag auf dein Kalorienziel drauf – als Kohlenhydrate.</small></div><button class="tg" role="switch" aria-labelledby="sw-cfood" aria-checked="${!!cset().food}" data-act="cfood"></button></div>`
      : t.v === 'home' && !on && S.crew ? `<p class="muted small tb-note">${ic('lock')}<span>Ausgeblendet heißt hier auch privat: Die Crew sieht dein Training nicht, und du siehst Ranking, Rekorde und Trainings der anderen nicht.</span></p>`
      : t.v === 'crew' && !on && S.crew ? `<p class="muted small tb-note">${ic('info')}<span>Ausgeblendet heißt nicht privat. Was deine Crew sieht, stellst du unter „Crew &amp; Privatsphäre“ ein.</span></p>` : '';
    return `<div class="tb-row${on ? '' : ' off'}"><div class="sw"><span class="mnav-i" style="--c:${t.c}">${ic(t.i)}</span><div><b id="tb-${t.v}">${t.n}</b><small>${lock ? 'Gerade läuft ein Training – deshalb bleibt es sichtbar.' : t.d}</small></div><button class="tg" role="switch" aria-labelledby="tb-${t.v}" aria-checked="${on}" data-act="tabtg" data-id="${t.v}"${lock ? ' disabled' : ''}></button></div>${extra}</div>`;
  };
  const xRow = (k, icon, c, n, d) => { const on = areaOn(k); return `<div class="tb-row${on ? '' : ' off'}"><div class="sw"><span class="mnav-i" style="--c:${c}">${ic(icon)}</span><div><b id="ar-${k}">${n}</b><small>${d}</small></div><button class="tg" role="switch" aria-labelledby="ar-${k}" aria-checked="${on}" data-act="area" data-id="${k}"></button></div>${k === 'steps' && on ? `<button class="btn sec wide sm tb-btn" data-act="stepsetup">${ic('steps')}${myStepDays().length ? 'Neu einrichten &amp; Link anzeigen' : 'Schritte einrichten'}</button>` : ''}</div>` };
  return `${meTop('Leiste &amp; Bereiche', 'Bau dir GODVYM so, wie du es brauchst. Was du ausblendest, verschwindet – deine Daten bleiben gespeichert.')}
  <div class="tb-prev" aria-hidden="true">${vis.map(t => `<span${t.v === S.view ? ' class="cur"' : ''}>${ic(t.i)}<small>${t.n}</small></span>`).join('')}</div>
  <span class="mgrp">Unten in der Leiste</span>
  <div class="mnav pad">${TABS.map(tabRow).join('')}</div>
  <span class="mgrp">Weitere Bereiche</span>
  <div class="mnav pad">
    ${xRow('steps', 'steps', '#14b8a6', 'Schritte', 'Schritte aus Apple Health oder Health Connect – auf „Training“, „Fortschritt“ und in der Crew.')}
    ${xRow('bw', 'scale', '#ec4899', 'Körpergewicht', 'Gewicht eintragen und den Verlauf unter „Fortschritt“ sehen.')}</div>
  <p class="muted small center">Ein Tab bleibt immer sichtbar.</p>`;
}
function shMePriv() {
  if (!S.crew) return `${meTop('Crew &amp; Privatsphäre')}<div class="card empty">${ic('crew', 'big-i')}<h3>Noch keine Crew</h3><p class="muted">Sobald du in einer Crew bist, entscheidest du hier für jeden Bereich, was die anderen sehen.</p><div class="row"><button class="btn pri" data-act="crewsetup">Crew gründen oder beitreten</button></div></div>`;
  const pr = a => {
    const on = areaOn(a.k), cr = on && shares(a.k, S.profile);
    return `<div class="pv-row${cr ? ' on' : ''}${on ? '' : ' off'}"><div class="sw"><span class="mnav-i" style="--c:${cr ? '#22c55e' : '#8f8f98'}">${ic(a.i)}</span><div><b id="pv-${a.k}">${a.n}<em>${cr ? 'In der Crew' : 'Privat'}</em></b><small>${!on ? 'Ausgeblendet – deshalb privat, in beide Richtungen. Einblenden unter „Leiste &amp; Bereiche“.' : cr ? a.c : 'Die Crew sieht nichts davon – und du bekommst die Daten der anderen hier auch nicht.'}</small></div>${on ? `<button class="tg" role="switch" aria-labelledby="pv-${a.k}" aria-checked="${cr}" data-act="areacrew" data-id="${a.k}"></button>` : ''}</div>
    ${a.k === 'train' && cr ? `<div class="sw sub"><div><b id="sw-live">Training live teilen</b><small>Deine Crew sieht dein laufendes Training in Echtzeit.</small></div><button class="tg" role="switch" aria-labelledby="sw-live" aria-checked="${!!P.live}" data-act="pref" data-id="live"></button></div>` : ''}</div>`;
  };
  return `${meTop('Crew &amp; Privatsphäre', 'Du entscheidest pro Bereich: in der Crew teilen oder privat. Privat gilt in beide Richtungen.')}
  <div class="code"><div><small>${esc(S.crew.name)}</small><b>${esc(S.crew.code)}</b></div><button class="btn pri sm" data-act="share">${ic('share')}Einladen</button></div>
  <span class="mgrp">${myCrews().length > 1 ? 'Was deine Crews sehen' : 'Was deine Crew sieht'}</span>
  <div class="mnav pad">${AREAS.map(pr).join('')}</div>
  <div class="mnav">
    ${mRow('member', S.me, 'eye', '#8b5cf6', 'Mein Profil ansehen', 'So sehen dich die anderen')}
    ${mRow('merge', '', 'link', '#0a84ff', 'Übungen zusammenführen', 'Gleiche Übung, verschiedene Namen')}</div>
  ${(() => { const cs = myCrews(); return `<span class="mgrp">Deine Crews · ${cs.length} von ${MAX_CREWS}</span>
  <div class="mnav">${cs.map(c => mRow('crewsw', c.id, 'crew', c.id === S.crew.id ? '#22c55e' : '#8f8f98', esc(c.name), (c.id === S.crew.id ? 'Wird gerade angezeigt' : 'Antippen zum Wechseln') + (c.created_by === S.me ? ' · Gründer' : ''))).join('')}${cs.length < MAX_CREWS ? mRow('crewadd', '', 'plus', '#0a84ff', 'Weitere Crew', 'Mit Code beitreten oder neu gründen') : ''}</div>
  ${cs.length > 1 ? '<p class="muted small">Was du oben einstellst, gilt für alle deine Crews.</p>' : ''}` })()}
  <button class="btn wide ${S.arm === 'leave' ? 'danger' : 'ghost'}" data-act="leavecrew">${S.arm === 'leave' ? 'Wirklich verlassen? Nochmal tippen' : myCrews().length > 1 ? `„${esc(S.crew.name)}“ verlassen` : 'Crew verlassen'}</button>`;
}
function exUse() { const u = {}; for (const w of mine()) for (const e of arr(w.exercises)) { const k = xk(e.n); u[k] = (u[k] || 0) + 1 } return u }
function ownNames() { const m = new Map(), add = n => { if (!n || exInfo(n)) return; const k = NORM(n); if (k && !m.has(k)) m.set(k, String(n).trim()) }; for (const w of mine()) for (const e of arr(w.exercises)) add(e.n); for (const p of S.plans) for (const d of arr(p.days)) for (const x of arr(d.ex)) if (x) add(x.n); return [...m.values()] }
function allEx() {
  const m = new Map();
  for (const e of EXL) m.set(NORM(e.n), { n: e.n, e });
  for (const c of arr(S.cex)) { const k = NORM(c.name); if (!m.has(k)) m.set(k, { n: c.name, e: exInfo(c.name), crew: true }) }
  for (const n of ownNames()) m.set(NORM(n), { n, e: null, own: true });
  return [...m.values()];
}
const gOf = x => x.e && x.e.g !== 'Sonstige' ? x.e.g : groupOf(x.n);
function pitem(x) {
  const l = lastSets(x.n), w = l && work(l)[0], e = x.e;
  const sub = [gOf(x), e && e.eq && e.eq !== 'so' ? EQN[e.eq] : '', x.crew ? 'Crew-Übung' : x.own ? 'eigene' : ''].filter(Boolean).join(' · ');
  const last = w ? (P.reps ? ` · zuletzt ${num(w.kg) ? fmt(w.kg) + ' kg × ' : ''}${fmt(w.r, 0)}` : (num(w.kg) ? ` · zuletzt ${fmt(w.kg)} kg` : '')) : '';
  return `<div class="pw"><button class="pitem" data-act="pickex" data-id="${esc(x.n)}"><span class="gdot">${esc(gOf(x).slice(0, 2))}</span><span><b>${esc(x.n)}</b><small>${esc(sub)}${last}</small></span></button><button class="pinfo" data-act="exinfo" data-id="${esc(x.n)}" aria-label="Infos zu ${esc(x.n)}">${ic('info')}</button></div>`;
}
function plist() {
  const q = S.pq.trim(), u = exUse(), gok = x => S.pg === 'Alle' || gOf(x) === S.pg;
  if (q) {
    const own = ownNames().map(n => ({ n, keys: [NORM(n)], e: null, own: true }));
    const k = NORM(q), r = exSearch(q).concat(own.filter(o => o.keys[0].includes(k)).map(o => ({ ...o, sc: o.keys[0] === k ? 0 : 2 }))).filter(gok);
    const exact = r.some(x => x.sc === 0), good = r.filter(x => x.sc <= 2).sort((a, b) => a.sc - b.sc || (u[NORM(b.n)] || 0) - (u[NORM(a.n)] || 0)), near = r.filter(x => x.sc > 2).slice(0, 6);
    let h = good.slice(0, 80).map(pitem).join('');
    if (near.length) h += `<p class="plabel">${good.length ? 'Ähnlich geschrieben' : 'Meintest du …?'}</p>` + near.map(pitem).join('');
    if (!exact) h += `<button class="pitem own" data-act="newex" data-id="${esc(q)}"><span class="gdot">${ic('plus')}</span><span><b>„${esc(q)}“</b><small>Als neue Übung ${S.crew ? 'für die ganze Crew' : ''} anlegen</small></span></button>`;
    return h;
  }
  const all = allEx().filter(gok), used = all.filter(x => u[NORM(x.n)]).sort((a, b) => u[NORM(b.n)] - u[NORM(a.n)]).slice(0, 8);
  const rest = all.slice().sort((a, b) => a.n.localeCompare(b.n, 'de'));
  return (used.length ? `<p class="plabel">Häufig bei dir</p>${used.map(pitem).join('')}` : '') + `<p class="plabel">${S.pg === 'Alle' ? 'Alle Übungen' : esc(S.pg)} · ${rest.length}</p>` + rest.map(pitem).join('');
}
function shPick() {
  return `<div class="grab"></div><h2 id="shT">Übung wählen</h2>
  <div class="search">${ic('search')}<input id="pq" type="search" placeholder="Übung suchen – Tippfehler sind okay" value="${esc(S.pq)}" autocomplete="off" enterkeyhint="done"></div>
  <div class="chips" style="margin-top:12px">${['Alle', ...GROUPS].map(g => `<button class="chip${S.pg === g ? ' sel' : ''}" data-act="pg" data-id="${g}">${g}</button>`).join('')}</div>
  <div class="plist" id="plist">${plist()}</div>`;
}
const PL = [[25, '#d42a2a', 120, 22], [20, '#1f5fbf', 120, 19], [15, '#f2b705', 106, 17], [10, '#2f9e44', 92, 15], [5, '#f4f4f1', 66, 11], [2.5, '#2b2d31', 52, 9], [1.25, '#b9bcc2', 44, 7]];
function drawBar(kg) {
  const svg = $('#bar'), tx = $('#barTxt'); if (!svg) return;
  let g = '<rect x="10" y="64" width="580" height="12" rx="6" fill="#8d9097"/><rect x="186" y="54" width="12" height="32" rx="2" fill="#5f6269"/><rect x="402" y="54" width="12" height="32" rx="2" fill="#5f6269"/>';
  let r = (kg - 20) / 2; const out = []; if (r > 0) for (const p of PL) while (r >= p[0] - 1e-9) { out.push(p); r -= p[0] }
  let xr = 414, xl = 186;
  for (const [, c, h, t] of out) { const y = 70 - h / 2; for (const x of [xr, xl - t]) g += `<rect x="${x}" y="${y}" width="${t}" height="${h}" rx="3" fill="${c}" stroke="rgba(0,0,0,.35)"/><rect x="${x + 2}" y="${y + 4}" width="2" height="${h - 8}" fill="#fff" opacity=".3"/>`; xr += t + 1; xl -= t + 1 }
  svg.innerHTML = g;
  tx.textContent = !kg ? 'Gewicht eingeben' : kg < 20 ? `${fmt(kg)} kg – leichter als die Stange` : `Je Seite: ${out.length ? out.map(p => fmt(p[0])).join(' + ') + ' kg' : 'keine Scheiben'}${r > .01 ? ` (Rest ${fmt(r * 2)} kg passt nicht)` : ''}`;
}
function shPlates() {
  const e = W && W.ex[S.sheet.i]; if (!e) return '';
  const s = e.sets.find(x => !x.done && num(x.kg) > 0) || [...e.sets].reverse().find(x => num(x.kg) > 0);
  return `<div class="grab"></div><h2 id="shT">Scheibenrechner</h2><p class="muted">${esc(e.n)} · Langhantelstange 20 kg</p>
  <div class="barfig"><svg id="bar" viewBox="0 0 600 140" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Beladung der Langhantel"></svg></div><p id="barTxt" class="bartxt"></p>
  <label for="pcKg">Gesamtgewicht in kg</label><input id="pcKg" type="number" inputmode="decimal" step="0.5" min="0" value="${s ? num(s.kg) : ''}">
  <button class="btn pri wide" style="margin-top:16px" data-act="closesheet">Schließen</button>`;
}
function shReps() {
  const { i, j, edit } = S.sheet, e = W && W.ex[i], s = e && e.sets[j]; if (!s) return '';
  const pv = (lastSets(e.n) || [])[j], pr = pv ? num(pv.r) : 0, n = e.sets.slice(0, j + 1).filter(x => !x.w).length, cur = edit ? num(s.r) : 0;
  return `<div class="grab"></div><h2 id="shT">Wie viele hast du geschafft?</h2>
  <p class="muted">${esc(e.n)} · Satz ${n}${num(s.kg) ? ' · ' + fmt(s.kg) + ' kg' : ''}</p>
  ${pr ? `<div class="reveal">${ic('timer')}<span>Letztes Mal: <b>${fmt(pr, 0)} Wdh.</b>${num(pv.kg) ? ' mit ' + fmt(pv.kg) + ' kg' : ''}</span></div>` : ''}
  ${e.tr ? `<p class="muted small" style="margin-top:6px">Ziel laut Plan: ${esc(e.tr)} Wdh.</p>` : ''}
  <div class="rgrid">${Array.from({ length: 24 }, (_, k) => k + 1).map(v => `<button class="rnum${v === cur ? ' sel' : ''}${v === pr ? ' last' : ''}" data-act="setreps" data-id="${v}" aria-label="${v} Wiederholungen${v === pr ? ' (letztes Mal)' : ''}">${v}</button>`).join('')}</div>
  <form id="repsForm" class="row" style="margin-top:12px;flex-wrap:nowrap"><input name="r" type="number" inputmode="numeric" min="0" max="300" placeholder="Andere Zahl" aria-label="Andere Anzahl Wiederholungen"><button class="btn sec">OK</button></form>
  <button class="btn ghost wide" style="margin-top:8px" data-act="closesheet">Abbrechen</button>`;
}
function shExOpt() {
  const i = S.sheet.i, e = W && W.ex[i]; if (!e) return '';
  const nx = W.ex[i + 1], note = S.notes[low(e.n)], ar = S.arm === 'x' + i;
  const o = (act, icn, t, sub, dis, cls) => `<button class="opt${cls ? ' ' + cls : ''}" data-act="${act}" data-i="${i}"${dis ? ' disabled' : ''}>${ic(icn)}<span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
  return `<div class="grab"></div><h2 id="shT">${esc(e.n)}</h2><div class="optlist">
  ${e.sets.some(x => !x.done && !x.sk) ? o('skipall', 'skip', 'Restliche Sätze überspringen', 'Zählen nicht zu Sätzen und Volumen') : ''}
  ${o('swapex', 'swap', 'Übung austauschen', 'Satzanzahl bleibt, Gewicht wird neu vorgeschlagen')}
  ${o('exup', 'chevup', 'Nach oben verschieben', '', !i)}
  ${o('exdown', 'chev', 'Nach unten verschieben', '', !nx)}
  ${o('sstoggle', 'link', e.ss ? 'Supersatz auflösen' : 'Supersatz mit nächster Übung', nx ? esc(nx.n) : 'Keine nächste Übung', !nx)}
  ${o('exnote', 'note', note ? 'Notiz bearbeiten' : 'Notiz hinzufügen', note ? esc(note) : 'z. B. Sitzhöhe oder Griff – wird jedes Mal angezeigt')}
  ${o('exinfo2', 'info', 'Übungsinfo', 'Animation und trainierte Muskeln')}
  ${o('plates', 'plate', 'Scheibenrechner', '')}
  ${o('rmex', 'trash', ar ? 'Wirklich entfernen? Nochmal tippen' : 'Übung entfernen', '', false, ar ? 'armed-o' : 'red-o')}
  </div>`;
}
function shNote() {
  const n = S.sheet.n, cur = S.notes[low(n)] || '';
  return `<div class="grab"></div><h2 id="shT">Notiz</h2><p class="muted">${esc(n)} · nur für dich sichtbar</p>
  <form id="noteForm"><textarea name="note" rows="3" maxlength="300" placeholder="z. B. Sitzhöhe 4, Griff schulterbreit, Rücken gerade" style="margin-top:12px">${esc(cur)}</textarea>
  <button class="btn pri wide" style="margin-top:12px">Speichern</button>${cur ? '<button type="button" class="btn ghost wide" data-act="delnote">Notiz löschen</button>' : ''}</form>`;
}
function shCrewName() {
  return `<div class="grab"></div><h2 id="shT">Crew umbenennen</h2><p class="muted">Der neue Name ist sofort für alle in der Crew sichtbar.</p>
  <form id="crewNameForm"><label for="cnm">Name der Crew</label><input id="cnm" name="name" minlength="2" maxlength="40" required value="${esc(S.crew.name)}" autocomplete="off"><p class="err" id="cnErr"></p>
  <button class="btn pri wide" style="margin-top:16px">Speichern</button></form>`;
}
function shMember() {
  const id = S.sheet.id, p = id === S.me ? S.profile : prof(id);
  if (!p) return `<div class="grab"></div><h2 id="shT">Profil</h2><p class="muted">Diese Person ist nicht mehr in deiner Crew.</p>`;
  const me = id === S.me, tShow = me ? !S.crew || inCrew('train') : crewSees(id, 'train'), ws = tShow ? WK().filter(w => w.owner === id).sort((a, b) => ts(b) - ts(a)) : [], ids = S.crew ? crewIdsNow().filter(x => crewSees(x, 'train')) : [S.me];
  const all = mStats(ws), now = Date.now(), month = mStats(ws.filter(w => mKey(ts(w)) === mKey(now)));
  const cm = crownMap(ids), st = badgeState(id, cm), bs = earned(st), lv = tShow ? arr(S.live).find(l => l.owner === id && !me && now - Date.parse(l.updated_at) < LIVE_MAX) : null;
  const avgDur = all.n ? Math.round(all.dur / all.n) : 0, since = p.created_at ? new Date(p.created_at).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }) : '';
  // Bestleistungen (schwerster Satz je Übung)
  const best = {}; for (const w of ws) for (const e of arr(w.exercises)) for (const x of work(e.sets)) { const kg = num(x.kg), r = num(x.r); if (kg <= 0 || r <= 0) continue; const k = xk(e.n), c = best[k]; if (!c || kg > c.kg || (kg === c.kg && r > c.r)) best[k] = { n: canon(e.n), kg, r, t: ts(w) } }
  const board = S.crew ? crewBoard(ids, 'kg') : [], held = new Set(board.filter(b => b.rank[0].id === id).map(b => xk(b.n)));
  const top = Object.values(best).sort((a, b) => b.kg - a.kg).slice(0, 6);
  // Muskelgruppen (30 Tage)
  // Körpergewicht
  const bw = (me ? S.bw : arr(S.bwCrew).filter(e => e.owner === id)).slice().sort((a, b) => a.day < b.day ? -1 : 1), bwl = bw[bw.length - 1];
  const bw30 = bwl ? bw.filter(e => Date.parse(e.day) >= Date.parse(bwl.day) - 30 * DAY)[0] : null, bwd = bwl && bw30 && bw30 !== bwl ? num(bwl.kg) - num(bw30.kg) : null;
  const showBw = bw.length && (me ? !S.crew || inCrew('bw') : crewSees(id, 'bw'));
  return `<div class="grab"></div>
  <div class="mp-head">${av(id, 84)}<h2 id="shT">${esc(p.name || nameOf(id))}${me ? ' <small>(du)</small>' : ''}</h2>
    <small class="muted">${S.crew && id === S.crew.created_by ? 'Gründer' : 'Mitglied'}${S.crew ? ' · ' + esc(S.crew.name) : ''}${since ? ' · dabei seit ' + esc(since) : ''}</small>
    ${lv ? `<button class="livepill" data-act="partner" data-id="${esc(id)}"><span class="livedot"></span>Trainiert gerade · ${esc(lv.data && lv.data.title || 'Training')}</button>` : ''}
    ${me ? `<p class="mp-note">So sehen dich die anderen in der Crew.</p>` : ''}</div>
  ${tShow ? `  <div class="rv-grid mp-grid">
    <div><b>${all.n}</b><span>Trainings</span></div>
    <div><b>${streak(ws)}</b><span>${streak(ws) === 1 ? 'Woche' : 'Wochen'} Serie</span></div>
    <div><b>${fmt(all.vol / 1000, all.vol >= 100000 ? 0 : 1)}</b><span>Tonnen bewegt</span></div>
    <div><b>${month.n}</b><span>diesen Monat</span></div>
    <div><b>${avgDur}</b><span>Ø Minuten</span></div>
    <div><b>${bs.length}</b><span>Abzeichen</span></div></div>
  ${all.fav ? `<div class="mp-fav">${ic('flame')}<p>Lieblingsübung: <b>${esc(all.fav)}</b> · ${all.favSets} Sätze${held.size ? ` · hält <b>${held.size}</b> ${held.size === 1 ? 'Crew-Rekord' : 'Crew-Rekorde'}` : ''}</p></div>` : ''}
  ${top.length ? `<h3 class="sh-h">Bestleistungen</h3><div class="mp-list">${top.map(b => `<div class="mp-row">${held.has(xk(b.n)) ? `<span class="ti crown">${ic('crown')}</span>` : `<span class="ti">${ic('trophy')}</span>`}<div><b>${esc(b.n)}</b><small>${esc(dayFmt(b.t))}</small></div><span class="mp-v">${fmt(b.kg)} kg<small>× ${fmt(b.r, 0)}</small></span></div>`).join('')}</div>` : ''}
  ${(() => { const R = S.mpR || 'w', from = R === 'w' ? weekStart(now) : R === 'm' ? now - 30 * DAY : 0, L = mLoad(ws.filter(w => ts(w) >= from).flatMap(w => arr(w.exercises))), when = R === 'w' ? 'diese Woche' : R === 'm' ? 'in 30 Tagen' : 'insgesamt';
    return `<div class="sh-h mp-mh"><h3>Trainierte Muskeln</h3><div class="seg mini">${[['w', 'Woche'], ['m', '30 Tage'], ['a', 'Gesamt']].map(([k, l]) => `<button data-act="mpr" data-id="${k}" aria-pressed="${R === k}">${l}</button>`).join('')}</div></div>
    <div class="mp-map">${Object.keys(L).length ? bodyMap(L, { cap: R === 'w' ? 12 : 0, when, sex: sexOf(id) }) + `<p class="muted small center">${esc(topMus(L, 4).join(' · '))}</p>` : `<p class="muted center" style="padding:24px 0">${ws.some(w => ts(w) >= from) ? 'Für diese Trainings sind keine Muskeln hinterlegt.' : R === 'w' ? 'Diese Woche noch kein Training.' : 'Noch keine Trainings.'}</p>`}</div>` })()}` : `<div class="mp-fav muted-n">${ic('lock')}<p>${me ? 'Dein Krafttraining ist privat: Die Crew sieht keine Trainings, Rekorde, Abzeichen und Pläne von dir.' : !inCrew('train') ? 'Du teilst dein Krafttraining nicht mit der Crew – deshalb siehst du hier auch keine Trainings der anderen.' : `${esc(first(p.name || nameOf(id)))} teilt das Krafttraining nicht mit der Crew.`}${me || !inCrew('train') ? ' <a class="lnk" data-act="menuareas">Ändern</a>' : ''}</p></div>`}
  ${showBw ? `<h3 class="sh-h">Körpergewicht</h3><div class="mp-bw"><div><b>${fmt(num(bwl.kg))} kg</b><small>${bwd === null ? esc(dayFmt(Date.parse(bwl.day))) : `${bwd > 0 ? '+' : bwd < 0 ? '−' : '±'}${fmt(Math.abs(bwd))} kg in 30 Tagen`}</small></div><svg id="mpbw" class="mp-spark" aria-hidden="true"></svg></div>`
      : me && S.crew && areaOn('bw') ? `<div class="mp-fav muted-n">${ic('lock')}<p>Dein Körpergewicht ist privat. <a class="lnk" data-act="menuareas">Für die Crew freigeben</a></p></div>` : ''}
  ${memberSteps(id, me)}
  ${memberCardio(id, me)}
  ${tShow ? `  ${bs.length ? `<h3 class="sh-h">Abzeichen <small class="muted">· ${bs.length} von ${BADGES.length}</small></h3><div class="mp-badges">${bs.map(b => `<span title="${esc(b.n)}">${bHex(b, 'on sm')}<small>${esc(b.n)}</small></span>`).join('')}</div>` : ''}
  ${ws.length ? `<h3 class="sh-h">Letzte Trainings</h3><div class="mp-list">${ws.slice(0, 5).map(w => `<div class="mp-row"><span class="ti">${ic('timer')}</span><div><b>${esc(wTitle(w))}</b><small>${esc(dayFmt(ts(w)))} · ${w.duration_min || 0} min</small></div><span class="mp-v">${setsCount(w.exercises)} Sätze<small>${fmt((+w.volume || 0) / 1000, 1)} t</small></span></div>`).join('')}</div>` : `<p class="muted center" style="margin:18px 0">Noch keine Trainings.</p>`}` : ''}
  ${me ? `<button class="btn sec wide" style="margin-top:18px" data-act="menu">${ic('edit')}Profil &amp; Einstellungen</button>` : ''}
  ${!me && S.crew && S.crew.created_by === S.me ? `<button class="btn wide ${S.arm === 'k' + id ? 'danger' : 'ghost'}" style="margin-top:18px" data-act="kick" data-id="${esc(id)}">${S.arm === 'k' + id ? 'Wirklich entfernen? Nochmal tippen' : 'Aus der Crew entfernen'}</button>` : ''}`;
}
/* ===== Neuigkeiten ===== */
const vNum = v => String(v || '0').split('.').map(n => +n || 0).reduce((a, n) => a * 1000 + n, 0);
const DEMO_NEWS = [{ v: VERSION, d: todayStr(), demo: true, items: [{ i: 'plus', t: 'Beispiel: Neue Funktion', d: 'So sieht es aus, wenn nach einem Update etwas Neues dazukommt.' }, { i: 'bolt', t: 'Beispiel: Verbesserung', d: 'Kleine Verbesserungen und behobene Fehler stehen auch hier.' }] }];
function newsSince(v) { return CHANGES.filter(c => vNum(c.v) > vNum(v)) }
function checkNews() {
  if (!S.me || !S.loaded || needsCrew() || S.sheet || W || S.edit || (api && api.demo)) return;
  const seen = ls.get('gv-seen-v', null);
  if (seen && vNum(seen) >= vNum(VERSION)) return;
  // Jeder sieht das Fenster genau einmal pro Version – auch beim allerersten Öffnen.
  const list = seen ? newsSince(seen) : CHANGES.slice(0, 1); ls.set('gv-seen-v', VERSION);
  if (list.length) setTimeout(() => { if (!S.sheet) openSheet({ k: 'news', list, fresh: true }) }, 700);
}
const newsDate = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
function shNews() {
  const fresh = !!S.sheet.fresh, list = S.sheet.list || (CHANGES.length ? CHANGES : (api && api.demo ? DEMO_NEWS : []));
  const rel = c => `<section class="nw-rel"><div class="nw-v"><b>Version ${esc(c.v)}</b>${c.d ? `<small>${esc(newsDate(c.d))}</small>` : ''}${c.demo ? '<span class="tpl-tag">Beispiel</span>' : ''}</div>
    ${arr(c.items).map((x, k) => `<div class="nw-it" style="--k:${k}"><span class="nw-i">${ic(x.i || 'bolt')}</span><div><b>${esc(x.t)}</b>${x.d ? `<p>${esc(x.d)}</p>` : ''}</div></div>`).join('')}</section>`;
  return `<div class="grab"></div>
  <div class="nw-head"><div class="sum-badge nw-badge">${LOGO('', true)}</div><h2 id="shT">${fresh ? 'Neu in GODVYM ' + esc(list[0] ? list[0].v : VERSION) : 'Neuigkeiten'}</h2>
  <p class="muted">${fresh ? 'Das hat sich seit deinem letzten Besuch geändert.' : 'Alle Änderungen der letzten Updates.'}</p></div>
  ${list.length ? list.map(rel).join('') : `<div class="note">${ic('info')}<p>Ab dem nächsten Update steht hier, was neu ist. Nach jedem Update zeigt dir GODVYM die Neuigkeiten automatisch einmal an.</p></div>`}
  <button class="btn pri big" style="margin-top:18px" data-act="closesheet">${fresh ? 'Los geht’s' : 'Schließen'}</button>
  <p class="muted small center" style="margin-top:12px">Du nutzt GODVYM ${VERSION}</p>`;
}
/* ===== Übungsinfo, neue Übung, Muskelkarte ===== */
const CUES = {
  squat: 'Füße schulterbreit, Knie in Richtung Zehen, Rücken gerade – so tief, wie du sauber bleibst.',
  hinge: 'Hüfte nach hinten schieben, Rücken neutral, Stange nah am Körper führen.',
  bench: 'Schulterblätter zusammen, Füße fest am Boden, Gewicht kontrolliert zur Brust.',
  incline: 'Bank auf 30–45°, Ellenbogen leicht unter der Stange, oben nicht ganz durchstrecken.',
  fly: 'Arme leicht gebeugt lassen, Dehnung in der Brust spüren, kontrolliert zurück.',
  pullover: 'Arme fast gestreckt, Gewicht hinter den Kopf sinken lassen, Rippen unten halten.',
  pushup: 'Körper bildet eine Linie, Ellenbogen ca. 45° vom Körper, Brust fast zum Boden.',
  dip: 'Schultern unten lassen, bis Oberarme etwa parallel sind, dann kraftvoll hoch.',
  ohp: 'Bauch und Gesäß fest, Stange senkrecht über den Kopf, Kopf am Ende leicht nach vorn.',
  pullup: 'Aus dem Hängen Schulterblätter runterziehen, Brust zur Stange, langsam ablassen.',
  pulldown: 'Brust raus, Stange zur oberen Brust ziehen, Ellenbogen nach unten führen.',
  sapd: 'Arme fast gestreckt, Bewegung kommt aus den Schultern, Lat bewusst anspannen.',
  row: 'Oberkörper stabil vorgebeugt, Gewicht zum Bauch ziehen, Schulterblätter zusammen.',
  cablerow: 'Aufrecht sitzen, zum Bauch ziehen, Schulterblätter zusammen, nicht mit dem Oberkörper schwingen.',
  hyper: 'Aus der Hüfte bewegen, oben nicht überstrecken, langsam ablassen.',
  shrug: 'Schultern gerade nach oben ziehen, kurz halten, nicht kreisen.',
  carry: 'Aufrecht gehen, Schultern unten, Bauch fest – kurze, kontrollierte Schritte.',
  latraise: 'Leicht gebeugte Arme, bis Schulterhöhe heben, Daumen nicht höher als der kleine Finger.',
  revfly: 'Oberkörper vorgebeugt, Arme seitlich nach hinten öffnen, Schulterblätter zusammen.',
  frontraise: 'Arm bis Augenhöhe heben, ohne Schwung, kontrolliert absenken.',
  facepull: 'Seil zum Gesicht ziehen, Ellenbogen hoch und außen, Hände am Ende auseinander.',
  upright: 'Ellenbogen führen die Bewegung, nur bis etwa Brusthöhe ziehen.',
  curl: 'Ellenbogen am Körper lassen, ohne Schwung hochcurlen, langsam ablassen.',
  pushdown: 'Ellenbogen fest an der Seite, nur die Unterarme bewegen, unten voll strecken.',
  overhead: 'Ellenbogen zeigen nach oben und bleiben eng, volle Dehnung hinter dem Kopf.',
  skull: 'Oberarme bleiben still, Gewicht Richtung Stirn oder hinter den Kopf senken.',
  trikick: 'Oberarm parallel zum Boden halten, nur den Unterarm nach hinten strecken.',
  legpress: 'Rücken bleibt an der Lehne, Knie nicht nach innen, unten nicht abrollen.',
  legext: 'Rücken an der Lehne, oben kurz anspannen, langsam ablassen.',
  legcurl: 'Hüfte bleibt auf dem Polster, Fersen zum Gesäß ziehen, kontrolliert zurück.',
  lunge: 'Großer Schritt, vorderes Knie über dem Fuß, hinteres Knie Richtung Boden.',
  hipthrust: 'Kinn zur Brust, oben Gesäß fest anspannen, Rippen unten lassen.',
  kickback: 'Bein gestreckt nach hinten führen, kein Hohlkreuz, oben kurz halten.',
  abduct: 'Bewegung aus der Hüfte, kontrolliert öffnen und schließen.',
  calf: 'Volle Dehnung unten, oben kurz auf den Zehen halten.',
  plank: 'Körper gerade, Bauch und Gesäß fest, ruhig weiteratmen.',
  crunch: 'Rippen Richtung Becken rollen, Nacken locker, langsam zurück.',
  legraise: 'Ohne Schwung die Beine heben, Becken leicht einrollen.',
  twist: 'Rücken gerade, Drehung kommt aus dem Oberkörper, Bauch fest.'
};
function mLoad(exs) { const o = {}; for (const e of exs) { const n = work(e.sets).filter(s => s.done !== false).length || 0; if (!n) continue; const i = exInfo(e.n); if (!i) continue; for (const k of i.p) o[k] = (o[k] || 0) + n; for (const k of i.s) o[k] = (o[k] || 0) + n * .5 } return o }
function mPlan(list) { const o = {}; for (const x of list) { const i = exInfo(x.n); if (!i) continue; const n = num(x.s) || 3; for (const k of i.p) o[k] = (o[k] || 0) + n; for (const k of i.s) o[k] = (o[k] || 0) + n * .5 } return o }
function mNorm(o, cap) { const mx = cap || Math.max(0, ...Object.values(o)); const v = {}; if (!mx) return v; for (const [k, x] of Object.entries(o)) v[k] = Math.max(.18, Math.min(1, x / mx)); return v }
const mySex = () => (S.profile && S.profile.figure === 'w') ? 'w' : 'm';
const sexOf = id => { const p = id === S.me ? S.profile : prof(id); return p && p.figure === 'w' ? 'w' : 'm' };
const MCTX = {}; let mctxN = 0;
function bodyMap(load, opts = {}) { const id = opts.id || 'm' + (++mctxN), v = mNorm(load, opts.cap); if (opts.plan) for (const k of Object.keys(opts.plan)) if (!v[k]) v[k] = .07; MCTX[id] = { load, unit: opts.unit || 'Sätze', when: opts.when || '' }; return `<div class="bwrap ${opts.wcls || ''}" data-mctx="${id}">${GVB.map(v, { act: opts.act === false ? '' : 'mus', labels: opts.labels !== false, cls: opts.cls || '', sex: opts.sex || mySex() })}</div>` }
function topMus(load, n = 4) { return Object.entries(load).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k]) => MUSN(k)) }
function shExInfo() {
  const n = S.sheet.n, e = exInfo(n) || { n, p: [], s: [], eq: '', pat: '', g: groupOf(n) }, vals = {};
  for (const k of e.s) vals[k] = .42; for (const k of e.p) vals[k] = 1;
  const mb = bestIn(e.n, mine()), cb = S.crew ? crewBoard(crewIdsNow(), 'kg').find(b => xk(b.n) === xk(e.n)) : null, top = cb && cb.rank[0];
  return `<div class="grab"></div>${S.sheet.back ? `<button class="btn ghost sm xi-back" data-act="xiback">${ic('chev', 'back')}Zurück zur Auswahl</button>` : ''}
  <div class="xi-head"><span class="tpl-tag">${esc(e.g)}</span><h2 id="shT">${esc(e.n)}</h2><p class="muted">${[e.eq && EQN[e.eq], e.custom ? 'Crew-Übung' : ''].filter(Boolean).join(' · ') || '&nbsp;'}</p></div>
  <div class="xi-vis">${e.pat ? `<div class="xi-anim">${GVB.animSvg(e.pat)}</div>` : ''}<div class="xi-map">${GVB.map(vals, { labels: true, sex: mySex() })}</div></div>
  ${(e.p.length || e.s.length) ? `<div class="xi-mus">${e.p.map(k => `<span class="mtag on">${esc(MUSN(k))}</span>`).join('')}${e.s.map(k => `<span class="mtag">${esc(MUSN(k))}</span>`).join('')}</div>` : '<p class="muted small center">Für diese Übung sind noch keine Muskeln hinterlegt.</p>'}
  ${e.pat && CUES[e.pat] ? `<div class="mp-fav">${ic('info')}<p>${esc(CUES[e.pat])}</p></div>` : ''}
  <div class="rv-grid xi-st"><div><b>${mb ? fmt(mb) + ' kg' : '–'}</b><span>dein bestes 1RM</span></div><div><b>${top ? fmt(top.kg) + ' kg' : '–'}</b><span>${top ? 'Crew-Rekord · ' + esc(first(nameOf(top.id))) : 'Crew-Rekord'}</span></div></div>
  ${e.al && e.al.length ? `<p class="muted small" style="margin-top:12px">Auch bekannt als: ${esc(e.al.slice(0, 4).join(', '))}</p>` : ''}`;
}
function shNewEx() {
  const nm = S.sheet.n || '', sim = exSearch(nm).filter(x => x.sc > 0).slice(0, 4), m = S.sheet.m || [], eq = S.sheet.eq || 'so';
  return `<div class="grab"></div><button class="btn ghost sm xi-back" data-act="nxback">${ic('chev', 'back')}Zurück zur Suche</button><h2 id="shT">Neue Übung</h2>
  <p class="muted">${S.crew ? 'Die Übung steht danach der ganzen Crew zur Verfügung – so meint ihr alle dieselbe und die Rekorde zählen zusammen.' : 'Die Übung steht danach in deiner Liste.'}</p>
  ${sim.length ? `<div class="note warn nx-sim">${ic('info')}<div><p><b>Meintest du vielleicht eine dieser Übungen?</b></p><div class="simrow">${sim.map(x => `<button class="chip" data-act="pickex" data-id="${esc(x.n)}">${esc(x.n)}</button>`).join('')}</div></div></div>` : ''}
  <form id="newExForm"><label for="nxn">Name</label><input id="nxn" name="name" value="${esc(nm)}" maxlength="60" required autocomplete="off">
  <span class="lbl">Muskeln <small class="muted">· zuerst der Hauptmuskel</small></span><div class="mchips">${Object.keys(GVB.MUS).map(k => `<button type="button" class="chip${m.includes(k) ? ' sel' : ''}" data-act="nxm" data-id="${k}">${m[0] === k ? '★ ' : ''}${esc(MUSN(k))}</button>`).join('')}</div>
  <span class="lbl">Gerät</span><div class="mchips">${Object.entries(EQN).map(([k, l]) => `<button type="button" class="chip${eq === k ? ' sel' : ''}" data-act="nxe" data-id="${k}">${l}</button>`).join('')}</div>
  ${m.length ? `<div class="xi-map sm">${GVB.map(Object.fromEntries(m.map((k, x) => [k, x ? .45 : 1])), { labels: false, sex: mySex() })}</div>` : ''}
  <p class="err" id="nxErr"></p><button class="btn pri wide" style="margin-top:12px">Anlegen und auswählen</button></form>`;
}
function shMerge() {
  const owner = S.crew && S.crew.created_by === S.me, u = {};
  for (const w of WK()) for (const e of arr(w.exercises)) { const n = String(e.n || '').trim(); if (!n || EXK.has(NORM(n)) || arr(S.cex).some(c => NORM(c.name) === NORM(n))) continue; u[n] = (u[n] || 0) + 1 }
  const al = arr(S.aliasList), open = Object.keys(u).filter(n => !(S.aliases || {})[NORM(n)]).sort((a, b) => u[b] - u[a]);
  return `<div class="grab"></div><h2 id="shT">Übungen zusammenführen</h2>
  <p class="muted">Hier stehen Übungsnamen aus euren Trainings, die nicht in der Übungsliste sind – oft Tippfehler. Ordnest du sie einer richtigen Übung zu, zählen Rekorde und Verläufe zusammen. Die Trainings selbst bleiben unverändert.</p>
  ${open.length ? `<div class="mp-list" style="margin-top:12px">${open.map(n => { const g = exSearch(n)[0]; return `<div class="mp-row"><div><b>${esc(n)}</b><small>${u[n]}× benutzt${g ? ' · Vorschlag: ' + esc(g.n) : ''}</small></div>${owner ? `<button class="btn sm sec" data-act="mergepick" data-id="${esc(n)}">Zuordnen</button>` : ''}</div>` }).join('')}</div>` : `<div class="note">${ic('check')}<p>Alles sauber – keine unbekannten Übungsnamen.</p></div>`}
  ${al.length ? `<h3 class="sh-h">Zugeordnet</h3><div class="mp-list">${al.map(a => `<div class="mp-row"><div><b>${esc(a.alias)}</b><small>→ ${esc(a.target)}</small></div>${owner ? `<button class="btn sm ghost" data-act="unmerge" data-id="${esc(a.alias)}">Lösen</button>` : ''}</div>`).join('')}</div>` : ''}
  ${owner ? '' : '<p class="muted small center" style="margin-top:14px">Zuordnen kann nur der Gründer der Crew.</p>'}`;
}
function shNoSets() {
  return `<div class="grab"></div><div class="abort"><span class="abort-i">${ic('close')}</span><h2 id="shT">Training abbrechen?</h2>
  <p class="muted">Du hast noch keinen Satz abgehakt. Wenn du abbrichst, wird nichts gespeichert – weder bei dir noch im Crew-Feed.</p>
  <button class="btn danger big" data-act="abort">Training abbrechen</button>
  <button class="btn ghost wide" style="margin-top:8px" data-act="closesheet">Weiter trainieren</button></div>`;
}
function shNewPw() { return `<div class="grab"></div><h2 id="shT">Neues Passwort</h2><p class="muted">Leg ein neues Passwort für dein Konto fest.</p><form id="pwForm"><label for="npw">Neues Passwort</label><input id="npw" name="pw" type="password" minlength="8" autocomplete="new-password" placeholder="Mindestens 8 Zeichen" required><p class="err" id="pwErr"></p><button class="btn pri wide" style="margin-top:16px">Speichern</button></form>` }
function shSum() {
  const { w, queued } = S.sheet, crs = S.sheet.crs || [], ex = arr(w.exercises), prs = arr(w.prs), reps = ex.reduce((a, e) => a + work(e.sets).reduce((b, s) => b + num(s.r), 0), 0), nm = first(S.profile?.name);
  return `<div class="grab"></div><div class="sum"><div class="sum-badge">${LOGO('', true)}</div>
  <h2 id="shT">${crs.length ? 'Neuer Crew-Rekord' : prs.length ? 'Neuer Rekord' : 'Stark gemacht'}${nm ? ', ' + esc(nm) : ''}!</h2><p class="muted">${esc(wTitle(w))} · ${esc(dayFmt(ts(w)))}</p>
  ${(() => { const L = mLoad(ex); return Object.keys(L).length ? `<div class="sum-map">${bodyMap(L, { labels: false, when: 'in diesem Training' })}<p class="muted small">${esc(topMus(L, 5).join(' · '))}</p></div>` : '' })()}
  <div class="sum-grid"><div><b data-count="${w.duration_min}">${w.duration_min}</b><span>Minuten</span></div><div><b data-count="${setsCount(ex)}">${setsCount(ex)}</b><span>Arbeitssätze</span></div><div><b data-count="${(+w.volume || 0) / 1000}" data-dec="2">${fmt((+w.volume || 0) / 1000, 2)}</b><span>Tonnen bewegt</span></div><div><b data-count="${reps}">${reps}</b><span>Wiederholungen</span></div></div>
  <button class="lnk we-fix" data-act="wedit" data-id="${esc(w.id)}">${ic('edit')}Zu lange laufen lassen? Zeit oder Sätze korrigieren</button>
  ${crs.length ? `<div class="prbox">${crs.map(c => `<div class="rec"><span class="ti crown">${ic('crown')}</span><div><b>${esc(c.n)} · ${fmt(c.kg)} kg</b><small>${c.prev === S.me ? 'Du hast deinen eigenen Crew-Rekord verbessert.' : `Du hast ${esc(first(nameOf(c.prev)))} vom Thron gestoßen!`}</small></div></div>`).join('')}</div>` : ''}
  ${(S.sheet.nb || []).length ? `<div class="prbox bbox">${S.sheet.nb.map(id => BADGES.find(b => b.id === id)).filter(Boolean).map(b => `<div class="rec">${bHex(b, 'on sm')}<div><b>Neues Abzeichen: ${esc(b.n)}</b><small>${esc(b.d)}</small></div></div>`).join('')}</div>` : ''}
  ${prs.length ? `<div class="prbox">${prs.map(n => `<div class="rec"><span class="ti gold">${ic('trophy')}</span><div><b>${esc(n)}</b><small>Neues geschätztes 1RM: ${fmt(bestOf(ex.find(e => e.n === n)))} kg</small></div></div>`).join('')}</div>` : ''}
  ${queued ? `<div class="note warn">${ic('wifi')}<p>Du bist offline – das Training wird automatisch hochgeladen, sobald du wieder Netz hast.</p></div>` : ''}
  ${S.sheet.pu ? `<div class="note">${ic('save')}<p><b>„${esc(S.sheet.pu.day)}“ ist fürs nächste Mal angepasst:</b> ${esc(S.sheet.pu.ch.join(' · '))}</p><button class="btn sm ghost" data-act="sumundo">Rückgängig</button></div>` : ''}
  ${S.sheet.pd ? `<div class="note">${ic('save')}<p>Du hast Sätze oder Übungen geändert (${esc(S.sheet.pd.ch.join(' · '))}). Fürs nächste Mal in „${esc(S.sheet.pd.day)}“ übernehmen?</p><button class="btn sm sec" data-act="sumplan">Speichern</button></div>` : ''}
  ${P.stv ? `<button class="btn sec wide" style="margin-bottom:8px" data-act="stvcopy" data-id="${esc(w.id)}">${ic('copy')}Für Strava kopieren</button>` : ''}
  <button class="btn pri big" data-act="sumdone">Fertig</button>${cardioOn() ? `<button class="btn sec wide" style="margin-top:8px" data-act="cnewsum">${ic('run')}Cardio dazu eintragen</button>` : ''}</div>`;
}
const CSH = () => ({ fshare: shFShare, cnew: shCNew, cgoal: shCGoal, ivlist: shIvList, ivedit: shIvEdit, ivrun: shIvRun, cplannew: shPlanNew, cplanview: shPlanView, cpsess: shPSess });
function renderSheet() {
  const p = $('#panel'), k = S.sheet && (S.sheet.k || S.sheet);
  if (!k) return;
  scanStop();
  const cs = CSH()[k]; if (cs) { keepX(p, () => p.innerHTML = cs()); if (k === 'cnew') cEstUpd(); if (k === 'ivedit') ivSumUpd(); return }
  keepX(p, () => p.innerHTML = k === 'me' ? shMe() : k === 'pick' ? shPick() : k === 'plates' ? shPlates() : k === 'newpw' ? shNewPw() : k === 'reps' ? shReps() : k === 'sum' ? shSum() : k === 'crewadd' ? shCrewAdd() : k === 'stv' ? shStv() : k === 'exopt' ? shExOpt() : k === 'note' ? shNote() : k === 'partner' ? shPartner() : k === 'crewname' ? shCrewName() : k === 'nosets' ? shNoSets() : k === 'import' ? shImport() : k === 'member' ? shMember() : k === 'news' ? shNews() : k === 'exinfo' ? shExInfo() : k === 'newex' ? shNewEx() : k === 'merge' ? shMerge() : k === 'fadd' ? shFAdd() : k === 'fportion' ? shFPortion() : k === 'fscan' ? shFScan() : k === 'fnew' ? shFNew() : k === 'fquick' ? shFQuick() : k === 'fgoal' ? shFGoal() : k === 'fvoice' ? shFVoice() : k === 'steps' ? shSteps() : k === 'stepsetup' ? shStepSetup() : k === 'stepman' ? shStepMan() : k === 'wedit' ? shWEdit() : '');
  if (window.GVB) GVB.start(p);
  if (k === 'member') { const sv = $('#mpbw'); if (sv) requestAnimationFrame(() => { const id = S.sheet && S.sheet.id; const src = id === S.me ? S.bw : arr(S.bwCrew).filter(e => e.owner === id); drawLine(sv, src.slice().sort((a, b) => a.day < b.day ? -1 : 1).map(e => ({ t: Date.parse(e.day), v: num(e.kg) })), 'kg', true) }) }
  if (k === 'plates') drawBar(num($('#pcKg') && $('#pcKg').value));
  if (k === 'fscan' && (S.sheet.st || 'cam') === 'cam') requestAnimationFrame(scanStart);
  if (k === 'fgoal') fgUpdate();
  if (k === 'steps') fAnim(p);
  if (k === 'fvoice') { if (REC) $$('.vmic').forEach(x => x.classList.add('on')); vGrow() }
}
function openSheet(x) { S.sheet = x; renderSheet(); const sh = $('#sheet'); $('#panel').scrollTop = 0; requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('open'))) }
function closeSheet() { scanStop(); micStop(); $('#sheet').classList.remove('open'); const was = S.sheet; S.sheet = null; S.tmpColor = null; setTimeout(() => { if (!S.sheet) $('#panel').innerHTML = '' }, 460); return was }

/* ===== Ernährung ===== */
const FCAT = {
  obst: ['Obst', '#fb7185'], gemuese: ['Gemüse', '#4ade80'], brot: ['Brot & Getreide', '#e3a86b'], beilage: ['Nudeln, Reis & Kartoffeln', '#fbbf24'],
  fleisch: ['Fleisch & Wurst', '#f87171'], fisch: ['Fisch', '#60a5fa'], milch: ['Milch, Joghurt & Eier', '#a5b4fc'], kaese: ['Käse', '#facc15'],
  nuss: ['Nüsse & Hülsenfrüchte', '#d4a373'], fett: ['Öle & Fette', '#eab308'], sauce: ['Soßen & Extras', '#fb923c'], suess: ['Süßes & Snacks', '#f472b6'],
  getraenk: ['Getränke', '#22d3ee'], gericht: ['Gerichte & Fast Food', '#f97316'], sport: ['Fitness & Protein', '#a78bfa'],
  eigen: ['Eigene Lebensmittel', '#2dd4bf'], off: ['Produkt', '#94a3b8'], quick: ['Schnelleintrag', '#94a3b8']
};
const FIC = {
  obst: '<path d="M12 7.5c-1.6-1.4-5.2-1.6-6.6 1.2-1.6 3.1-.4 8 2 10.2 1.4 1.3 2.8 1.3 4.6.5 1.8.8 3.2.8 4.6-.5 2.4-2.2 3.6-7.1 2-10.2-1.4-2.8-5-2.6-6.6-1.2z"/><path d="M12 7.5c0-2.2.8-3.6 2.6-4.5"/>',
  gemuese: '<path d="M14.6 9.4c-1.8-1.8-4.4-1.6-5.9-.1L3.5 20.5l11.2-5.2c1.5-1.5 1.7-4.1-.1-5.9z"/><path d="M15.5 8.5c.5-2 2.2-3.5 4.5-3.5M15.5 8.5c2 .5 3.5 0 5-1.5M14.6 9.4L18 6M8.5 14.5l1.5 1.5M11 12l1 1"/>',
  brot: '<path d="M5.5 11.5A3.5 3.5 0 0 1 7 4.6C8.4 4.2 10.1 4 12 4s3.6.2 5 .6a3.5 3.5 0 0 1 1.5 6.9V19a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z"/><path d="M9.5 9l-1 2M13 9l-1 2M16.5 9l-1 2"/>',
  beilage: '<path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z"/><path d="M7 12c.4-2.6 2.4-4.5 5-4.5s4.6 1.9 5 4.5M15 3.5l-2 4.5M19 4.5l-4 4"/>',
  fleisch: '<path d="M14.5 3.5a5.5 5.5 0 0 1 3.9 9.4l-2.6 2.6c-1.4 1.4-3.9 1.4-5.3 0l-2-2c-1.4-1.4-1.4-3.9 0-5.3L11.1 5a5.4 5.4 0 0 1 3.4-1.5z"/><path d="M8.6 15.4l-3 3M4 17.5a1.6 1.6 0 1 0 2.5 2.5 1.6 1.6 0 1 0-2.5-2.5z"/>',
  fisch: '<path d="M2.5 12c2.6-3.6 6-5.5 9.5-5.5 3.2 0 5.6 1.9 7 5.5-1.4 3.6-3.8 5.5-7 5.5-3.5 0-6.9-1.9-9.5-5.5z"/><path d="M19 12l2.5-3v6zM7.5 11.5h.01M12 9.5c.8.7 1.2 1.5 1.2 2.5s-.4 1.8-1.2 2.5"/>',
  milch: '<path d="M8.5 3h7v3l2 3.5V20a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9.5l2-3.5z"/><path d="M6.5 12.5h11M8.5 6h7"/>',
  kaese: '<path d="M3 16.5L13 6l8 4.5v6z"/><path d="M3 16.5V20h18v-3.5"/><circle cx="9.5" cy="14" r="1"/><circle cx="15" cy="13" r=".9"/><circle cx="12.5" cy="17.6" r=".8"/>',
  nuss: '<path d="M12 3c2.9 0 4.4 2.3 3.9 4.8-.3 1.6-1.4 2.6-1.4 4.2s1.1 2.6 1.4 4.2c.5 2.5-1 4.8-3.9 4.8s-4.4-2.3-3.9-4.8c.3-1.6 1.4-2.6 1.4-4.2S8.4 9.4 8.1 7.8C7.6 5.3 9.1 3 12 3z"/><path d="M10.5 7.5h.01M13.5 9h.01M10.5 15.5h.01M13.5 17h.01"/>',
  fett: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
  sauce: '<path d="M10 3h4v3l1.5 2.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V8.5L10 6z"/><path d="M8.5 12.5h7M10 6h4"/>',
  suess: '<path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 4 3.6 3 3 0 0 0 5 5.4z"/><path d="M8.5 9.5h.01M8 14h.01M12 12.5h.01M15.5 15.5h.01M11.5 17h.01"/>',
  getraenk: '<path d="M6 8h12l-1.4 12.2a1 1 0 0 1-1 .8H8.4a1 1 0 0 1-1-.8z"/><path d="M12.5 8l2-5h3M6.5 12.5h11"/>',
  gericht: '<path d="M4 11a8 5.5 0 0 1 16 0z"/><path d="M3 14.5h18M4.5 17h15a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z"/>',
  sport: '<path d="M7.5 8h9l-1.2 12.2a1 1 0 0 1-1 .8H9.7a1 1 0 0 1-1-.8z"/><path d="M8 8V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V8M8 12.5h8"/>',
  eigen: '<path d="M7 18h10M7.5 14.5V21h9v-6.5M7.5 14.5A3.5 3.5 0 0 1 6 8a4 4 0 0 1 6-3.5A4 4 0 0 1 18 8a3.5 3.5 0 0 1-1.5 6.5"/>',
  off: '<path d="M4 7V5h3M17 5h3v2M20 17v2h-3M7 19H4v-2M7.5 9v6M10.5 9v6M13 9v6M16.5 9v6"/>',
  quick: '<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>'
};
const fic = cat => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${FIC[cat] || FIC.off}</svg>`;
const okImg = u => /^https:\/\/images\.openfoodfacts\.(org|net)\//.test(String(u || ''));
const fdot = (cat, cls = '', img = '') => okImg(img) ? `<span class="fdot im${cls ? ' ' + cls : ''}" style="--c:${FCAT.off[1]}">${fic('off')}<img src="${esc(img)}" alt="" loading="lazy" referrerpolicy="no-referrer" data-fimg></span>` : `<span class="fdot${cls ? ' ' + cls : ''}" style="--c:${(FCAT[cat] || FCAT.off)[1]}">${fic(FCAT[cat] ? cat : 'off')}</span>`;
const FLIB = String(window.GV_FOOD_RAW || '').trim().split('\n').filter(Boolean).map(l => { const [n, al, cat, u, kc, p, c, f, por] = l.split('|'); return { ref: 'lib:' + n, n, al: al ? al.split(';') : [], cat, u, kcal: +kc, p: +p, c: +c, f: +f, por: String(por || '').split(';').filter(Boolean).map(x => { const [a, b] = x.split(':'); return [a, +b] }) } });
const FLK = new Map(FLIB.map(x => [x.ref, x]));
const MEALS = [['Frühstück', 'sunrise', 'Früh'], ['Mittagessen', 'sun', 'Mittag'], ['Abendessen', 'moon', 'Abend'], ['Snacks', 'cookie', 'Snacks']];
const mealNow = () => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60; return h >= 4 && h < 10.5 ? 0 : h >= 10.5 && h < 15 ? 1 : h >= 17.5 && h < 22 ? 2 : 3 };
const r1 = v => Math.round((+v || 0) * 10) / 10;
const dstr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dparse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1) };
const dadd = (s, n) => { const d = dparse(s); d.setDate(d.getDate() + n); return dstr(d) };
const fday = () => S.fday && S.fday <= todayStr() ? S.fday : todayStr();
function dayTitle(s) { const t = todayStr(); if (s === t) return 'Heute'; if (s === dadd(t, -1)) return 'Gestern'; return dparse(s).toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }) }
function isoWeek(d) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), dn = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - dn); const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y0) / DAY + 1) / 7) }
const cfObj = x => ({ ref: 'cf:' + x.id, id: x.id, n: x.name, brand: x.brand || '', bc: x.barcode || '', cat: x.source === 'off' ? 'off' : (FCAT[x.cat] ? x.cat : 'eigen'), u: x.unit === 'ml' ? 'ml' : 'g', kcal: num(x.kcal), p: num(x.p), c: num(x.c), f: num(x.f), por: arr(x.por).filter(p => p && p[0] && num(p[1]) > 0), src: x.source || 'own', by: x.created_by, img: x.img || '' });
const OFFC = new Map();
function foodOf(ref) {
  ref = String(ref || '');
  if (ref.startsWith('lib:')) return FLK.get(ref) || null;
  if (ref.startsWith('cf:')) { const c = arr(S.cfood).find(x => 'cf:' + x.id === ref); return c ? cfObj(c) : null }
  if (ref.startsWith('bc:') || ref.startsWith('off:')) { const code = ref.split(':')[1], c = arr(S.cfood).find(x => x.barcode === code); return c ? { ...cfObj(c), ref: 'bc:' + code } : (OFFC.get(code) || null) }
  return null;
}
function foodFromEntry(e) {
  const f = foodOf(e.ref); if (f) return f;
  const b = e.base || {}; return { ref: e.ref || 'x:' + e.id, n: e.name, brand: e.brand || '', cat: b.cat || 'off', u: b.u || 'g', kcal: num(b.kcal), p: num(b.p), c: num(b.c), f: num(b.f), por: arr(b.por), img: b.img || '' };
}
const gramsOf = (fd, amt, unit) => { if (unit === 'g' || unit === 'ml') return amt; const p = arr(fd.por).find(x => x[0] === unit); return p ? amt * p[1] : amt };
function mkEntry(fd, amt, unit, meal, day) {
  const g = gramsOf(fd, amt, unit), k = g / 100;
  return { id: uuid(), owner: S.me, day, meal, name: fd.n, brand: fd.brand || null, ref: fd.ref, amount: r1(amt), unit, grams: r1(g), kcal: r1(fd.kcal * k), p: r1(fd.p * k), c: r1(fd.c * k), f: r1(fd.f * k), base: { kcal: fd.kcal, p: fd.p, c: fd.c, f: fd.f, u: fd.u, cat: fd.cat, por: fd.por, img: fd.img || undefined }, created_at: new Date().toISOString() };
}
const dayEntries = d => arr(S.food).filter(e => e.day === d).sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
function tot(list) { const o = { kcal: 0, p: 0, c: 0, f: 0 }; for (const e of list) { o.kcal += num(e.kcal); o.p += num(e.p); o.c += num(e.c); o.f += num(e.f) } return o }
const lastBw = () => { const b = arr(S.bw).slice().sort((a, b) => a.day < b.day ? -1 : 1).pop(); return b ? num(b.kg) : 0 };
function goals() {
  const g = S.nset && S.nset.goals;
  if (g && num(g.kcal) > 0) { const kcal = num(g.kcal), p = num(g.p), f = num(g.f); return { kcal, p, f, c: Math.max(0, Math.round((kcal - p * 4 - f * 9) / 4)) } }
  const bw = lastBw(), p = bw ? Math.round(bw * 2 / 5) * 5 : 150, f = bw ? Math.round(bw * .9 / 5) * 5 : 75, kcal = 2500;
  return { kcal, p, f, c: Math.round((kcal - p * 4 - f * 9) / 4), def: true };
}
const favs = () => arr(S.nset && S.nset.favs);
const isFav = ref => favs().some(x => x.ref === ref);
function lastUse() { const m = new Map(); for (const e of arr(S.food).slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))) if (e.ref && e.ref !== 'quick' && !m.has(e.ref)) m.set(e.ref, e); return m }
const porLabel = (fd, amt, unit) => unit === 'g' || unit === 'ml' ? `${fmt(amt, 0)} ${unit}` : `${fmt(amt)} × ${esc(unit)} · ${fmt(gramsOf(fd, amt, unit), 0)} ${esc(fd.u)}`;
function defUse(fd, lu) { const e = lu && lu.get(fd.ref); if (e && num(e.amount) > 0) return { amt: num(e.amount), unit: e.unit === 'kcal' ? fd.u : e.unit }; const p = arr(fd.por)[0]; return p ? { amt: 1, unit: p[0] } : { amt: 100, unit: fd.u } }
const amtTxt = e => e.ref === 'quick' || e.unit === 'kcal' ? 'Schnelleintrag' : e.unit === 'g' || e.unit === 'ml' ? `${fmt(e.amount, 0)} ${e.unit}` : `${fmt(e.amount)} × ${esc(e.unit)} · ${fmt(e.grams, 0)} ${esc((e.base && e.base.u) || 'g')}`;
const srcLabel = fd => fd.src === 'off' || String(fd.ref).startsWith('off:') || String(fd.ref).startsWith('bc:') ? 'Open Food Facts' + (fd.brand ? ' · ' + fd.brand : '') : String(fd.ref).startsWith('cf:') ? (fd.by && fd.by !== S.me ? 'Von ' + first(nameOf(fd.by)) + ' angelegt' : 'Eigenes Lebensmittel') + (fd.brand ? ' · ' + fd.brand : '') : (FCAT[fd.cat] || FCAT.off)[0];

/* Ring- und Balken-Animationen: von altem auf neuen Wert gleiten */
/* Ernährung ist standardmäßig aus – einschalten im Menü. Wer schon Einträge hat, behält den Tab (z. B. auf dem zweiten Gerät). */
const foodOn = () => P.food === true || (P.food === undefined && !(api && api.demo) && arr(S.food).length > 0);
const FANIM = {};
function fAnim(root) {
  const fresh = root.classList.contains('enter');
  $$('[data-fa]', root).forEach(el => {
    const id = el.dataset.fa, prop = el.dataset.prop, to = el.dataset.to, from = !fresh && FANIM[id] != null ? FANIM[id] : el.dataset.from;
    FANIM[id] = to;
    if (RM.matches || from === to) { el.style[prop] = to; return }
    el.style.transition = 'none'; el.style[prop] = from; void el.getBoundingClientRect(); el.style.transition = '';
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style[prop] = to }));
  });
}
const pct = (v, g) => g > 0 ? Math.max(0, v / g) : 0;

function vFood() {
  const d = fday(), es = dayEntries(d), t = tot(es), g = goalsDay(d), left = Math.round(g.kcal - t.kcal), q = pct(t.kcal, g.kcal);
  const ws = dstr(new Date(weekStart(dparse(d).getTime()))), today = todayStr(), wdays = Array.from({ length: 7 }, (_, i) => dadd(ws, i));
  const ring = (v, r, sw, id, cls, from) => `<circle class="${cls}${v > 0 ? '' : ' z'}" cx="100" cy="100" r="${r}" pathLength="100" stroke-width="${sw}" data-fa="${id}" data-prop="strokeDashoffset" data-from="${from}" data-to="${(100 - Math.min(1, v) * 100).toFixed(2)}" style="stroke-dashoffset:${(100 - Math.min(1, v) * 100).toFixed(2)}"/>`;
  const mac = (lbl, v, goal, k) => { const p = pct(v, goal); return `<div class="fm fm-${k}${p > 1.1 ? ' over' : ''}"><span class="fm-l"><i></i>${lbl}</span><b><span data-count="${Math.round(v)}">${fmt(v, 0)}</span><small> / ${fmt(goal, 0)} g</small></b><div class="fm-bar"><i data-fa="m${k}" data-prop="width" data-from="0%" data-to="${Math.min(100, p * 100).toFixed(1)}%" style="width:${Math.min(100, p * 100).toFixed(1)}%"></i></div></div>` };
  const wk = wdays.map(x => ({ d: x, t: tot(dayEntries(x)) })), logged = wk.filter(x => x.t.kcal > 0 && x.d <= today);
  const avgK = logged.length ? logged.reduce((a, x) => a + x.t.kcal, 0) / logged.length : 0, avgP = logged.length ? logged.reduce((a, x) => a + x.t.p, 0) / logged.length : 0;
  const onT = logged.filter(x => Math.abs(x.t.kcal - g.kcal) <= g.kcal * .1).length;
  let run = 0; { let x = today; if (!dayEntries(x).length) x = dadd(x, -1); while (dayEntries(x).length) { run++; x = dadd(x, -1) } }
  const mx = Math.max(g.kcal * 1.25, ...wk.map(x => x.t.kcal)), y = dadd(d, -1);
  return `${banners()}
  <div class="fd-head"><div><p class="muted">Ernährung</p><h1>${esc(dayTitle(d))}</h1></div><button class="btn icon sec" data-act="fgoal" aria-label="Tagesziel festlegen">${ic('target')}</button></div>
  <div class="card fweek"><div class="fweek-h"><button class="btn icon sm ghost" data-act="fwk" data-id="-7" aria-label="Woche zurück">${ic('chevl')}</button><span>KW ${isoWeek(dparse(ws))} · ${dparse(ws).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })} – ${dparse(wdays[6]).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' })}</span><button class="btn icon sm ghost" data-act="fwk" data-id="7" aria-label="Woche vor"${wdays.includes(today) || wdays[0] > today ? ' disabled' : ''}>${ic('chevr')}</button></div>
    <div class="fweek-d">${wk.map((x, i) => { const p = pct(x.t.kcal, g.kcal), fut = x.d > today; return `<button class="fwd${x.d === d ? ' sel' : ''}${x.d === today ? ' td' : ''}${fut ? ' fut' : ''}${p > 1.1 ? ' over' : ''}" data-act="fday" data-id="${x.d}"${fut ? ' disabled' : ''}><span>${WDN[i]}</span><i class="fwr"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="t" cx="18" cy="18" r="15"/><circle class="p${p > 0 ? '' : ' z'}" cx="18" cy="18" r="15" pathLength="100" style="stroke-dashoffset:${(100 - Math.min(1, p) * 100).toFixed(1)}"/></svg><b>${dparse(x.d).getDate()}</b></i></button>` }).join('')}</div></div>
  ${g.def ? `<div class="note fgoal-note">${ic('target')}<p><b>Leg dein Tagesziel fest.</b> Gib Größe, Alter und Training an – GODVYM rechnet dir Kalorien und Eiweiß aus.</p><button class="btn sm pri" data-act="fgoal">Festlegen</button></div>` : ''}
  <article class="card fhero">
    <div class="fh-ring">
      <div class="fh-side"><span>${ic('flame')}Gegessen</span><b data-count="${Math.round(t.kcal)}">${fmt(t.kcal, 0)}</b><small>kcal</small></div>
      <div class="fring${left < 0 ? ' over' : ''}"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="fgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--red2)"/><stop offset="1" style="stop-color:var(--red)"/></linearGradient></defs>
        <g transform="rotate(-90 100 100)"><circle class="ft" cx="100" cy="100" r="84" stroke-width="15"/>${ring(q, 84, 15, 'kc', 'fp', 100)}${q > 1 ? ring(q - 1, 84, 15, 'ko', 'fo', 100) : ''}</g></svg>
        <div class="fring-c"><b data-count="${Math.abs(left)}">${fmt(Math.abs(left), 0)}</b><small>${left >= 0 ? 'kcal übrig' : 'kcal über Ziel'}</small></div></div>
      <div class="fh-side"><span>${ic('target')}Ziel</span><b>${fmt(g.kcal, 0)}</b><small>${g.cx ? `inkl. ${fmt(g.cx, 0)} Cardio` : 'kcal'}</small></div>
    </div>
    <div class="fmacros">${mac('Eiweiß', t.p, g.p, 'p')}${mac('Kohlenhydrate', t.c, g.c, 'c')}${mac('Fett', t.f, g.f, 'f')}</div>
    <div class="fh-act"><button class="btn pri" data-act="fadd">${ic('plus')}Essen eintragen</button><button class="btn icon sec" data-act="fvoice" aria-label="Diktieren">${ic('mic')}</button><button class="btn icon sec" data-act="fscan" aria-label="Barcode scannen">${ic('barcode')}</button></div>
  </article>
  ${MEALS.map(([mn, mi], i) => { const me = es.filter(e => +e.meal === i), mt = tot(me), ye = dayEntries(y).filter(e => +e.meal === i);
    return `<section class="card fmeal"><div class="fmeal-h"><span class="fmi m${i}">${ic(mi)}</span><div><h3>${mn}</h3><small>${me.length ? `<b>${fmt(mt.kcal, 0)} kcal</b> · E ${fmt(mt.p, 0)} · K ${fmt(mt.c, 0)} · F ${fmt(mt.f, 0)}` : 'Noch nichts eingetragen'}</small></div><button class="btn icon sm sec" data-act="fadd" data-id="${i}" aria-label="${mn} hinzufügen">${ic('plus')}</button></div>
    ${me.length ? `<ul class="flist">${me.map(e => `<li><button data-act="fedit" data-id="${esc(e.id)}">${fdot(e.ref === 'quick' ? 'quick' : (e.base && e.base.cat) || (foodOf(e.ref) || {}).cat || 'off', '', e.base && e.base.img)}<span class="fl-t"><b>${esc(e.name)}</b><small>${e.brand ? esc(e.brand) + ' · ' : ''}${amtTxt(e)}</small></span><span class="fl-k">${fmt(e.kcal, 0)}<small>kcal</small></span></button></li>`).join('')}</ul>`
      : ye.length ? `<button class="fcopy" data-act="fcopy" data-id="${i}">${ic('copy')}<span>Wie gestern<small>${esc(ye.slice(0, 3).map(e => e.name).join(', '))}${ye.length > 3 ? ' …' : ''} · ${fmt(tot(ye).kcal, 0)} kcal</small></span></button>` : ''}</section>` }).join('')}
  <div class="card fwkst"><div class="card-h"><h3>Diese Woche</h3><small>${logged.length ? `Ø ${fmt(avgK, 0)} kcal` : 'Noch keine Einträge'}</small></div>
    <div class="fbars">${wk.map((x, i) => { const h = mx ? Math.min(100, x.t.kcal / mx * 100) : 0; return `<div class="fbar${x.d === d ? ' sel' : ''}${x.d > today ? ' fut' : ''}${x.t.kcal > g.kcal * 1.1 ? ' over' : ''}"><div class="fbar-c"><i data-fa="b${i}" data-prop="height" data-from="0%" data-to="${h.toFixed(1)}%" style="height:${h.toFixed(1)}%">${x.t.kcal ? `<em>${fmt(x.t.kcal / 1000, 1)}k</em>` : ''}</i></div><span>${WDN[i]}</span></div>` }).join('')}<span class="fgoal-l" style="bottom:calc(22px + ${(g.kcal / mx * 100 * .01).toFixed(4)} * (100% - 22px))"><b>Ziel</b></span></div>
    <div class="fst-row"><div><b>${logged.length ? fmt(avgP, 0) + ' g' : '–'}</b><span>Ø Eiweiß</span></div><div><b>${logged.length ? `${onT}/${logged.length}` : '–'}</b><span>Tage im Ziel</span></div><div><b>${run}</b><span>${run === 1 ? 'Tag' : 'Tage'} in Folge</span></div></div></div>
  <p class="fsrc">Was du isst, sieht nur du. Nährwerte sind Richtwerte – verpackte Produkte kommen von <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (ODbL).</p>`;
}

/* ---------- Hinzufügen ---------- */
let FL = [];
function fScore(fd, k, toks) {
  const keys = [fd.n, ...arr(fd.al), fd.brand].filter(Boolean).map(NORM); let sc = 99;
  for (const x of keys) {
    if (x === k) { sc = 0; break }
    if (x.startsWith(k)) sc = Math.min(sc, 1); else if (x.includes(k)) sc = Math.min(sc, 2);
    else if (sc > 2 && k.length >= 4) { const tol = k.length < 9 ? 1 : 2, dd = Math.min(lev(k, x, tol), lev(k, x.slice(0, k.length), tol)); if (dd <= tol) sc = Math.min(sc, 3 + dd) }
  }
  if (sc > 2 && toks.length > 1 && keys.some(x => toks.every(t => x.includes(t)))) sc = 2.5;
  return sc;
}
function fSearch(q) {
  const k = NORM(q), toks = String(q).split(/\s+/).map(NORM).filter(Boolean); if (!k) return [];
  const seen = new Set(), out = [];
  for (const fd of [...arr(S.cfood).map(cfObj), ...FLIB]) { const sc = fScore(fd, k, toks); if (sc < 99 && !seen.has(fd.ref)) { seen.add(fd.ref); out.push({ fd, sc }) } }
  return out.sort((a, b) => a.sc - b.sc || a.fd.n.length - b.fd.n.length).slice(0, 40).map(x => x.fd);
}
function fRow(fd, use) {
  const i = FL.push({ fd, ...use }) - 1, g = gramsOf(fd, use.amt, use.unit);
  return `<div class="fr"><button class="fr-m" data-act="fpick" data-id="${i}">${fdot(fd.cat, '', fd.img)}<span class="fr-t"><b>${esc(fd.n)}</b><small>${fd.brand ? esc(fd.brand) + ' · ' : ''}${porLabel(fd, use.amt, use.unit)} · ${fmt(fd.kcal * g / 100, 0)} kcal</small></span></button><button class="fr-add" data-act="fqadd" data-id="${i}" aria-label="${esc(fd.n)} direkt hinzufügen">${ic('plus')}</button></div>`;
}
function fList() {
  FL = []; const q = String(S.fq || '').trim(), lu = lastUse();
  if (q) {
    const res = fSearch(q), o = S.foff && S.foff.q === q ? S.foff : null;
    let h = res.length ? res.map(fd => fRow(fd, defUse(fd, lu))).join('') : `<p class="fl-empty">Nichts in der Liste gefunden.</p>`;
    h += `<div class="fl-sec">${ic('globe')}Open Food Facts<small>verpackte Produkte</small></div>`;
    if (!o) h += q.length >= 3 ? `<button class="btn sec wide fr-off" data-act="foffsearch">${ic('search')}„${esc(q)}“ online suchen</button>` : `<p class="fl-empty">Mindestens 3 Buchstaben für die Online-Suche.</p>`;
    else if (o.st === 'load') h += `<div class="fl-load"><i></i><i></i><i></i></div>`;
    else if (o.st === 'err') h += `<p class="fl-empty">${esc(o.msg || 'Open Food Facts ist gerade nicht erreichbar.')}</p><button class="btn sec wide" data-act="foffsearch">Nochmal versuchen</button>`;
    else h += o.items.length ? o.items.map(fd => fRow(fd, defUse(fd, lu))).join('') : `<p class="fl-empty">Kein Produkt gefunden. Probier es mit Marke und Produkt, z. B. „ja skyr“.</p>`;
    h += `<button class="btn ghost wide fr-new" data-act="fnew">${ic('plus')}„${esc(q)}“ selbst anlegen</button>`;
    return h;
  }
  const tab = S.ftab || 'recent';
  if (tab === 'recent') { const r = [...lu.values()].slice(0, 30); return r.length ? r.map(e => { const fd = foodFromEntry(e); return fRow(fd, { amt: num(e.amount), unit: e.unit }) }).join('') : `<div class="fl-none">${ic('timer')}<b>Noch nichts eingetragen</b><p>Hier erscheint, was du zuletzt gegessen hast – mit deiner üblichen Menge.</p></div>` }
  if (tab === 'fav') { const f = favs(); return f.length ? f.map(x => { const fd = foodOf(x.ref) || x; return fRow(fd, defUse(fd, lu)) }).join('') : `<div class="fl-none">${ic('star')}<b>Noch keine Favoriten</b><p>Tipp beim Lebensmittel auf den Stern, dann landet es hier.</p></div>` }
  if (tab === 'own') { const o = arr(S.cfood).filter(x => x.source !== 'off').map(cfObj); return (o.length ? o.sort((a, b) => a.n.localeCompare(b.n, 'de')).map(fd => fRow(fd, defUse(fd, lu))).join('') : `<div class="fl-none">${fic('eigen')}<b>Noch keine eigenen Lebensmittel</b><p>Leg Rezepte oder Produkte an, die es nicht gibt${S.crew ? ' – deine Crew kann sie dann auch nutzen' : ''}.</p></div>`) + `<button class="btn sec wide fr-new" data-act="fnew">${ic('plus')}Eigenes Lebensmittel anlegen</button>` }
  let h = '', last = '';
  for (const fd of FLIB) { if (fd.cat !== last) { last = fd.cat; h += `<div class="fl-sec">${fdot(fd.cat, 'sm')}${esc(FCAT[fd.cat][0])}</div>` } h += fRow(fd, defUse(fd, lu)) }
  return h;
}
function shFAdd() {
  const sh = S.sheet, q = String(S.fq || '');
  return `<div class="grab"></div><div class="fa-h"><h2 id="shT">Eintragen</h2>${sh.added ? `<span class="fa-sum">${ic('check')}${sh.added} · ${fmt(sh.addk, 0)} kcal</span>` : `<span class="muted fa-day">${esc(dayTitle(sh.day))}</span>`}</div>
  <div class="seg mini fa-meal">${MEALS.map((m, i) => `<button data-act="fmeal" data-id="${i}" aria-pressed="${sh.meal === i}">${m[2]}</button>`).join('')}</div>
  <div class="fa-s"><div class="search">${ic('search')}<input id="fq" type="search" placeholder="Suchen, z. B. Skyr" value="${esc(q)}" autocomplete="off" enterkeyhint="search"></div><button class="btn icon sec" data-act="fvoice" aria-label="Diktieren">${ic('mic')}</button><button class="btn icon pri" data-act="fscan" aria-label="Barcode scannen">${ic('barcode')}</button></div>
  <div class="chips fa-tabs${q.trim() ? ' hide' : ''}">${[['recent', 'Zuletzt', 'timer'], ['fav', 'Favoriten', 'star'], ['own', 'Eigene', ''], ['all', 'Alle', 'layers']].map(([k, l, i]) => `<button class="chip${(S.ftab || 'recent') === k ? ' sel' : ''}" data-act="ftab" data-id="${k}">${i ? ic(i) : fic('eigen')}${l}</button>`).join('')}</div>
  <div class="flist2" id="flist">${fList()}</div>
  <div class="fa-foot"><button class="btn sec" data-act="fquick">${ic('bolt')}Nur Kalorien</button><button class="btn sec" data-act="fnew">${fic('eigen')}Neu anlegen</button></div>`;
}

/* ---------- Menge wählen ---------- */
function fpUnits(fd) { return [[fd.u, 0], ...arr(fd.por)] }
function shFPortion() {
  const sh = S.sheet, fd = sh.food, g = gramsOf(fd, sh.amt, sh.unit), k = g / 100, fav = isFav(fd.ref), cf = String(fd.ref).startsWith('cf:') && fd.by === S.me && fd.src !== 'off';
  const ek = fd.kcal || 1, sp = Math.round(fd.p * 4 / ek * 100), sc = Math.round(fd.c * 4 / ek * 100), sf = Math.max(0, 100 - sp - sc);
  return `<div class="grab"></div>
  <div class="fp-h">${fdot(fd.cat, 'lg', fd.img)}<div><h2 id="shT">${esc(fd.n)}</h2><small class="muted">${esc(srcLabel(fd))}</small></div><button class="fav${fav ? ' on' : ''}" data-act="ffav" aria-pressed="${fav}" aria-label="Favorit">${ic('star')}</button></div>
  <div class="fp-k"><b id="fpK">${fmt(fd.kcal * k, 0)}</b><span>kcal</span></div>
  <div class="fp-mac">${[['Eiweiß', 'p'], ['Kohlenhydrate', 'c'], ['Fett', 'f']].map(([l, m]) => `<div class="fm-${m}"><b id="fp-${m}">${fmt(fd[m] * k, 1)} g</b><span><i></i>${l}</span></div>`).join('')}</div>
  ${fd.kcal > 0 ? `<div class="fp-split" title="Anteil an den Kalorien"><i class="fm-p" style="flex:${sp}"></i><i class="fm-c" style="flex:${sc}"></i><i class="fm-f" style="flex:${sf}"></i></div>` : ''}
  <label for="fpa">Menge</label>
  <div class="fp-amt"><button class="btn icon sec" data-act="fstep" data-id="-1" aria-label="Weniger">${ic('minus')}</button><div class="fp-in"><input id="fpa" type="text" inputmode="decimal" value="${String(r1(sh.amt)).replace('.', ',')}" autocomplete="off"><span>${esc(sh.unit === 'g' || sh.unit === 'ml' ? sh.unit : '× ' + sh.unit)}</span></div><button class="btn icon sec" data-act="fstep" data-id="1" aria-label="Mehr">${ic('plus')}</button></div>
  <div class="chips fp-u">${fpUnits(fd).map(([l, gr]) => `<button class="chip${sh.unit === l ? ' sel' : ''}" data-act="funit" data-id="${esc(l)}">${esc(l)}${gr ? `<small>${fmt(gr)} ${fd.u}</small>` : ''}</button>`).join('')}</div>
  ${sh.vidx != null ? '' : `<span class="lbl">Mahlzeit</span><div class="seg mini">${MEALS.map((m, i) => `<button data-act="fpmeal" data-id="${i}" aria-pressed="${sh.meal === i}">${m[2]}</button>`).join('')}</div>`}
  <button class="btn pri big fp-go" data-act="fsave">${sh.vidx != null ? 'Übernehmen' : sh.edit ? 'Speichern' : 'Hinzufügen'} · <span id="fpK2">${fmt(fd.kcal * k, 0)}</span> kcal</button>
  ${sh.edit ? `<button class="btn wide ${S.arm === 'fdel' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="fdel">${ic('trash')}${S.arm === 'fdel' ? 'Wirklich löschen? Nochmal tippen' : 'Eintrag löschen'}</button>` : ''}
  <p class="fp-per">Pro 100 ${fd.u}: ${fmt(fd.kcal, 0)} kcal · E ${fmt(fd.p)} g · K ${fmt(fd.c)} g · F ${fmt(fd.f)} g</p>
  ${cf ? `<button class="btn ghost wide sm" data-act="fcfedit" data-id="${esc(fd.id)}">${ic('edit')}Lebensmittel bearbeiten</button>` : ''}`;
}
function fpUpdate() {
  const sh = S.sheet; if (!sh || sh.k !== 'fportion') return; const fd = sh.food, k = gramsOf(fd, sh.amt, sh.unit) / 100;
  const set = (id, v) => { const el = $('#' + id); if (el) el.textContent = v };
  set('fpK', fmt(fd.kcal * k, 0)); set('fpK2', fmt(fd.kcal * k, 0)); for (const m of ['p', 'c', 'f']) set('fp-' + m, fmt(fd[m] * k, 1) + ' g');
}
function openPortion(fd, amt, unit, extra = {}) {
  const sh = S.sheet || {}, back = sh.k === 'fadd' ? { ...sh } : sh.back || null;
  S.arm = null; openSheet({ k: 'fportion', food: fd, amt, unit, meal: sh.meal != null ? sh.meal : mealNow(), day: sh.day || fday(), back, ...extra });
}
async function fAddEntry(e, back) {
  S.food = [e, ...arr(S.food)]; if (S.view === 'essen') render();
  if (back) { S.sheet = { ...back, added: (back.added || 0) + 1, addk: (back.addk || 0) + num(e.kcal) }; renderSheet() }
  try { await api.addFood(e) } catch (err) { S.food = arr(S.food).filter(x => x.id !== e.id); if (S.view === 'essen') render(); fail(err) }
}
async function cacheOff(fd) {
  if (!fd || !fd.bc || arr(S.cfood).some(x => x.barcode === fd.bc)) return;
  const o = { name: fd.n.slice(0, 80), brand: (fd.brand || '').slice(0, 60) || null, barcode: fd.bc, cat: 'off', unit: fd.u, kcal: r1(fd.kcal), p: r1(fd.p), c: r1(fd.c), f: r1(fd.f), por: fd.por, source: 'off', img: fd.img || null };
  try { if (S.crew) { const c = await api.addCfood(o); S.cfood = [...arr(S.cfood), c] } else { const loc = ls.get('gv-mycfood', []); const c = { id: uuid(), created_by: S.me, ...o }; loc.push(c); ls.set('gv-mycfood', loc); S.cfood = [...arr(S.cfood), c] } } catch (e) { }
}

/* ---------- Open Food Facts ---------- */
const OFF = 'https://world.openfoodfacts.org', OFF_F = 'code,product_name,product_name_de,generic_name_de,brands,quantity,product_quantity,product_quantity_unit,serving_size,serving_quantity,nutriments,image_front_small_url';
function offObj(p, code) {
  const n = p && p.nutriments || {}; code = String(p.code || code || '');
  let kc = n['energy-kcal_100g']; if (kc == null && n['energy_100g'] != null) kc = num(n['energy_100g']) / 4.184;
  const name = String(p.product_name_de || p.product_name || p.generic_name_de || '').trim().replace(/\s+/g, ' ');
  if (!name || kc == null || !isFinite(+kc)) return null;
  const u = p.product_quantity_unit === 'ml' || /\d\s*(ml|cl|l)\b/i.test(String(p.quantity || '')) ? 'ml' : 'g', por = [];
  const sq = num(p.serving_quantity); if (sq > 0 && sq < 2000) por.push(['Portion', Math.round(sq * 10) / 10]);
  const pq = num(p.product_quantity); if (pq > 0 && pq <= 3000 && Math.round(pq) !== Math.round(sq)) por.push(['Packung', Math.round(pq)]);
  const fd = { ref: 'off:' + code, bc: code, n: name.slice(0, 80), brand: String(p.brands || '').split(',')[0].trim().slice(0, 60), cat: 'off', u, kcal: r1(kc), p: r1(n.proteins_100g), c: r1(n.carbohydrates_100g), f: r1(n.fat_100g), por, src: 'off', img: p.image_front_small_url || '' };
  OFFC.set(code, fd); return fd;
}
async function offGet(code) {
  const r = await fetch(`${OFF}/api/v2/product/${encodeURIComponent(code)}.json?fields=${OFF_F}`);
  if (r.status === 404) return null; if (!r.ok) throw new Error('Open Food Facts ist gerade nicht erreichbar.');
  const j = await r.json(); return j && j.product && j.status !== 0 ? offObj(j.product, code) : null;
}
async function offSearch(q) {
  const r = await fetch(`${OFF}/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=24&sort_by=unique_scans_n&lc=de&fields=${OFF_F}`);
  if (!r.ok) throw new Error(r.status === 429 ? 'Zu viele Suchen hintereinander – warte kurz.' : 'Open Food Facts ist gerade nicht erreichbar.');
  const j = await r.json(); return arr(j.products).map(p => offObj(p)).filter(Boolean);
}
async function runOffSearch() {
  const q = String(S.fq || '').trim(); if (q.length < 3) return;
  S.foff = { q, st: 'load' }; const l = $('#flist'); if (l) l.innerHTML = fList();
  try { const items = await offSearch(q); if (S.foff && S.foff.q === q) S.foff = { q, st: 'ok', items } }
  catch (e) { if (S.foff && S.foff.q === q) S.foff = { q, st: 'err', msg: isNet(e) || /fetch|load/i.test(String(e.message)) ? 'Open Food Facts ist gerade nicht erreichbar. Prüfe dein Internet.' : String(e.message || e) } }
  const l2 = $('#flist'); if (l2 && S.sheet && S.sheet.k === 'fadd') l2.innerHTML = fList();
}

/* ---------- Scanner ---------- */
let SCN = null;
function scanStop() { if (SCN) { try { SCN.stop() } catch (e) { } SCN = null } }
function shFScan() {
  const sh = S.sheet, st = sh.st || 'cam';
  return `<div class="grab"></div><h2 id="shT">Barcode scannen</h2>
  <div class="scanbox st-${st}">
    ${st === 'cam' ? `<video id="scanv" playsinline muted autoplay></video><div class="scan-f"><i></i><i></i><i></i><i></i><b></b></div><p class="scan-hint">Barcode waagrecht in den Rahmen halten</p>` : ''}
    ${st === 'load' ? `<div class="scan-msg"><div class="fl-load"><i></i><i></i><i></i></div><b>Suche Produkt …</b><small>${esc(sh.code || '')}</small></div>` : ''}
    ${st === 'nf' ? `<div class="scan-msg">${ic('search', 'big-i')}<b>Produkt nicht gefunden</b><small>Barcode ${esc(sh.code || '')} ist noch nicht in Open Food Facts. Leg es einmal an – danach kennt es deine ganze Crew.</small><div class="row"><button class="btn pri" data-act="fnew" data-id="${esc(sh.code || '')}">${ic('plus')}Selbst anlegen</button><button class="btn sec" data-act="fscanagain">Nochmal scannen</button></div></div>` : ''}
    ${st === 'err' ? `<div class="scan-msg">${ic('info', 'big-i')}<b>Kamera nicht verfügbar</b><small>${esc(sh.msg || '')}</small><button class="btn sec" data-act="fscanagain">Nochmal versuchen</button></div>` : ''}
  </div>
  <form id="bcForm" class="fs-man"><input name="bc" inputmode="numeric" pattern="[0-9]*" placeholder="Oder Nummer eintippen" maxlength="14" autocomplete="off" value="${esc(st === 'nf' ? sh.code || '' : '')}"><button class="btn sec">Suchen</button></form>`;
}
function scanStart() {
  const v = $('#scanv'); if (!v || SCN) return;
  if (EMBED && api && api.demo) { S.sheet.st = 'err'; S.sheet.msg = 'In der Vorschau ist die Kamera gesperrt. In der App auf dem iPhone funktioniert der Scanner – hier kannst du die Nummer unten eintippen.'; renderSheet(); return }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.GVScan) { S.sheet.st = 'err'; S.sheet.msg = 'Dieser Browser erlaubt keinen Kamerazugriff. Gib die Nummer unten ein.'; renderSheet(); return }
  SCN = GVScan.Scanner(v, code => { SCN = null; try { navigator.vibrate && navigator.vibrate(30) } catch (e) { } lookupCode(code) }, e => {
    SCN = null; if (!S.sheet || S.sheet.k !== 'fscan') return;
    S.sheet.st = 'err'; S.sheet.msg = /NotAllowed|denied|Permission/i.test(String(e && (e.name || e.message))) ? 'GODVYM darf die Kamera nicht nutzen. Erlaube den Zugriff in den iPhone-Einstellungen (Safari → Kamera) – oder gib die Nummer unten ein.' : 'Die Kamera ließ sich nicht starten. Gib die Nummer unten ein.'; renderSheet();
  });
}
async function lookupCode(code) {
  code = String(code || '').replace(/\D/g, ''); if (!S.sheet || S.sheet.k !== 'fscan') return;
  if (!GVScan.valid(code)) { S.sheet.st = 'nf'; S.sheet.code = code; renderSheet(); toast('Diese Nummer ist kein gültiger Barcode.'); return }
  scanStop(); S.sheet.st = 'load'; S.sheet.code = code; renderSheet();
  const known = arr(S.cfood).find(x => x.barcode === code || x.barcode === code.replace(/^0/, ''));
  if (known) { const fd = { ...cfObj(known), ref: known.source === 'off' ? 'bc:' + known.barcode : 'cf:' + known.id }, u = defUse(fd, lastUse()); openPortion(fd, u.amt, u.unit, { from: 'scan' }); return }
  try {
    const fd = await offGet(code); if (!S.sheet || S.sheet.k !== 'fscan') return;
    if (!fd) { S.sheet.st = 'nf'; renderSheet(); return }
    const u = defUse(fd, lastUse()); openPortion(fd, u.amt, u.unit, { from: 'scan' });
  } catch (e) { if (S.sheet && S.sheet.k === 'fscan') { S.sheet.st = 'err'; S.sheet.msg = isNet(e) || /fetch|load/i.test(String(e.message)) ? 'Keine Verbindung zu Open Food Facts. Prüfe dein Internet.' : String(e.message || e); renderSheet() } }
}

/* ---------- Eigenes Lebensmittel, Schnelleintrag ---------- */
function shFNew() {
  const sh = S.sheet, e = sh.edit ? arr(S.cfood).find(x => x.id === sh.edit) : null, v = (k, d = '') => esc(e ? (e[k] ?? d) : d), u = sh.u || 'g', p0 = e && arr(e.por)[0], bs = sh.basis || '100';
  const porB = `<div id="fnPor"><span class="lbl">Portion <small id="fnPorH">${bs === 'por' ? '– wie viel wiegt eine? Schätzen reicht' : '(optional)'}</small></span><div class="fn-por"><input name="pn" maxlength="24" placeholder="z. B. Riegel, Teller" value="${p0 ? esc(p0[0]) : ''}"><input name="pg" inputmode="decimal" placeholder="${u === 'ml' ? 'ml' : 'Gramm'}" value="${p0 ? esc(p0[1]) : ''}"></div></div>`;
  return `<div class="grab"></div><h2 id="shT">${e ? 'Lebensmittel bearbeiten' : 'Neues Lebensmittel'}</h2><p class="muted">${S.crew ? 'Deine Crew kann es danach auch verwenden.' : 'Wird auf diesem Gerät gespeichert.'} Die Werte stehen auf der Packung.</p>
  <form id="fnewForm" autocomplete="off">
  <label for="fnN">Name</label><input id="fnN" name="name" required maxlength="60" value="${e ? v('name') : esc(sh.name || '')}" placeholder="z. B. Mamas Lasagne">
  <label for="fnB">Marke <small>(optional)</small></label><input id="fnB" name="brand" maxlength="40" value="${v('brand')}">
  <span class="lbl">Nährwerte angeben</span><div class="seg fn-b">${[['100', 'Pro 100 <span class="fnU2">' + u + '</span>'], ['por', 'Pro Portion']].map(([x, l]) => `<button type="button" data-act="fnbasis" data-id="${x}" aria-pressed="${bs === x}">${l}</button>`).join('')}</div>
  ${bs === 'por' ? porB : ''}
  <div class="fn-uh" id="fnHdr"><span class="lbl">Nährwerte <span id="fnU">${bs === 'por' ? 'pro Portion' : 'pro 100 ' + u}</span></span><div class="seg mini fn-u">${['g', 'ml'].map(x => `<button type="button" data-act="fnunit" data-id="${x}" aria-pressed="${u === x}">${x}</button>`).join('')}</div></div>
  <div class="fn-grid" id="fnGrid"><label>Kalorien<input name="kcal" inputmode="decimal" placeholder="kcal" value="${v('kcal')}"></label><label class="fm-p">Eiweiß<input name="p" inputmode="decimal" placeholder="g" value="${v('p')}"></label><label class="fm-c">Kohlenhydrate<input name="c" inputmode="decimal" placeholder="g" value="${v('c')}"></label><label class="fm-f">Fett<input name="f" inputmode="decimal" placeholder="g" value="${v('f')}"></label></div>
  ${bs === 'por' ? '' : porB}
  <input type="hidden" name="bc" value="${esc(e ? e.barcode || '' : sh.bc || '')}">
  ${sh.bc && !e ? `<p class="muted small" style="margin-top:10px">${ic('barcode')} Barcode ${esc(sh.bc)} wird gespeichert – beim nächsten Scan erkennt GODVYM das Produkt sofort.</p>` : ''}
  <p class="err" id="fnErr"></p>
  <button class="btn pri big" style="margin-top:14px">${e ? 'Speichern' : 'Speichern & eintragen'}</button></form>
  ${e ? `<button class="btn wide ${S.arm === 'fcf' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="fcfdel" data-id="${esc(e.id)}">${ic('trash')}${S.arm === 'fcf' ? 'Wirklich löschen? Nochmal tippen' : 'Lebensmittel löschen'}</button>` : ''}`;
}
function fnLabels() {
  const sh = S.sheet || {}, u = sh.u || 'g', por = sh.basis === 'por';
  const a = $('#fnU'); if (a) a.textContent = por ? 'pro Portion' : 'pro 100 ' + u;
  $$('.fnU2').forEach(x => x.textContent = u);
  const h = $('#fnPorH'); if (h) h.textContent = por ? '– wie viel wiegt eine? Schätzen reicht' : '(optional)';
}
function shFQuick() {
  const sh = S.sheet, e = sh.edit ? arr(S.food).find(x => x.id === sh.edit) : null, v = k => e && num(e[k]) ? esc(String(e[k]).replace('.', ',')) : '';
  return `<div class="grab"></div><h2 id="shT">${e ? 'Schnelleintrag' : 'Nur Kalorien'}</h2><p class="muted">Für unterwegs: einfach die Kalorien eintragen, Makros sind optional.</p>
  <form id="fquickForm" autocomplete="off">
  <div class="fq-big"><input id="fqK" name="kcal" inputmode="numeric" placeholder="0" required value="${e ? Math.round(num(e.kcal)) : ''}"><span>kcal</span></div>
  <label for="fqN">Bezeichnung <small>(optional)</small></label><input id="fqN" name="name" maxlength="50" placeholder="z. B. Kantine, Restaurant" value="${e && e.name !== 'Schnelleintrag' ? esc(e.name) : ''}">
  <div class="fn-grid three"><label class="fm-p">Eiweiß<input name="p" inputmode="decimal" placeholder="g" value="${v('p')}"></label><label class="fm-c">Kohlenhydr.<input name="c" inputmode="decimal" placeholder="g" value="${v('c')}"></label><label class="fm-f">Fett<input name="f" inputmode="decimal" placeholder="g" value="${v('f')}"></label></div>
  <span class="lbl">Mahlzeit</span><div class="seg mini">${MEALS.map((m, i) => `<button type="button" data-act="fqmeal" data-id="${i}" aria-pressed="${sh.meal === i}">${m[2]}</button>`).join('')}</div>
  <p class="err" id="fqErr"></p><button class="btn pri big" style="margin-top:16px">${e ? 'Speichern' : 'Eintragen'}</button></form>${shFQuickEditBtn()}`;
}

/* ---------- Ziel ---------- */
function shFGoal() {
  const g = goals(), c = S.sheet.calc || {}, bw = lastBw();
  return `<div class="grab"></div><h2 id="shT">Dein Tagesziel</h2><p class="muted">Kalorien und Makros pro Tag – du kannst sie jederzeit ändern.</p>
  <form id="fgoalForm" autocomplete="off">
  <div class="fg-k"><button type="button" class="btn icon sec" data-act="fgstep" data-id="-50" aria-label="50 kcal weniger">${ic('minus')}</button><div><input id="fgK" name="kcal" inputmode="numeric" value="${Math.round(g.kcal)}"><span>kcal pro Tag</span></div><button type="button" class="btn icon sec" data-act="fgstep" data-id="50" aria-label="50 kcal mehr">${ic('plus')}</button></div>
  <div class="fg-m"><label class="fm-p"><span><i></i>Eiweiß</span><input id="fgP" name="p" inputmode="numeric" value="${Math.round(g.p)}"><small id="fgPh">${bw ? fmt(g.p / bw, 1) + ' g pro kg' : 'Gramm'}</small></label>
  <label class="fm-f"><span><i></i>Fett</span><input id="fgF" name="f" inputmode="numeric" value="${Math.round(g.f)}"><small>Gramm</small></label>
  <div class="fg-c fm-c"><span><i></i>Kohlenhydrate</span><b id="fgC">${Math.round(g.c)}</b><small>Rest der Kalorien</small></div></div>
  <div class="fp-split" id="fgSplit"></div><p class="fg-pc" id="fgPc"></p>
  <details class="fg-calc"${g.def ? ' open' : ''}><summary>${ic('bolt')}Ziel ausrechnen lassen</summary>
    <div class="fn-grid three"><label>Größe<input name="h" inputmode="numeric" placeholder="cm" value="${esc(c.h || '')}"></label><label>Alter<input name="age" inputmode="numeric" placeholder="Jahre" value="${esc(c.age || '')}"></label><label>Gewicht<input name="kg" inputmode="decimal" placeholder="kg" value="${esc(c.kg || (bw ? String(bw).replace('.', ',') : ''))}"></label></div>
    ${[['sex', 'Körper', [['m', 'Männlich'], ['w', 'Weiblich']]], ['act', 'Training pro Woche', [['1', '1–2×'], ['2', '3–4×'], ['3', '5× und mehr']]], ['aim', 'Ziel', [['cut', 'Abnehmen'], ['keep', 'Halten'], ['bulk', 'Aufbauen']]]].map(([k, l, o]) => `<span class="lbl">${l}</span><div class="seg mini" data-g="${k}">${o.map(([v, t]) => `<button type="button" data-act="fgseg" data-g="${k}" data-id="${v}" aria-pressed="${String(c[k]) === v}">${t}</button>`).join('')}</div>`).join('')}
    <button type="button" class="btn sec wide" style="margin-top:14px" data-act="fgcalc">${ic('bolt')}Ausrechnen</button>
    <p class="muted small" style="margin-top:8px">Schätzung nach der Mifflin-St-Jeor-Formel: Grundumsatz × Aktivität, Eiweiß 2 g pro kg, Fett 0,9 g pro kg. Ein Startwert – beobachte dein Gewicht 2–3 Wochen und pass an.</p></details>
  <p class="err" id="fgErr"></p><button class="btn pri big" style="margin-top:14px">Ziel speichern</button></form>`;
}
function fgUpdate() {
  const K = num(($('#fgK') || {}).value), P = num(($('#fgP') || {}).value), F = num(($('#fgF') || {}).value), C = Math.round((K - P * 4 - F * 9) / 4), bw = num((document.querySelector('#fgoalForm [name=kg]') || {}).value) || lastBw();
  const c = $('#fgC'); if (c) { c.textContent = C >= 0 ? C : '–'; c.parentElement.classList.toggle('neg', C < 0) }
  const ph = $('#fgPh'); if (ph) ph.textContent = bw ? fmt(P / bw, 1) + ' g pro kg' : 'Gramm';
  const sp = $('#fgSplit'), pc = $('#fgPc'); if (!sp || !(K > 0)) return;
  const a = Math.round(P * 4 / K * 100), f = Math.round(F * 9 / K * 100), b = Math.max(0, 100 - a - f);
  sp.innerHTML = `<i class="fm-p" style="flex:${a}"></i><i class="fm-c" style="flex:${b}"></i><i class="fm-f" style="flex:${f}"></i>`;
  pc.innerHTML = C < 0 ? 'Eiweiß und Fett ergeben schon mehr Kalorien als dein Ziel.' : `<span class="fm-p"><i></i>${a} %</span><span class="fm-c"><i></i>${b} %</span><span class="fm-f"><i></i>${f} %</span>`;
}
function fgCalc() {
  const fm = $('#fgoalForm'); if (!fm) return; const fd = Object.fromEntries(new FormData(fm)), c = S.sheet.calc || {}, err = $('#fgErr');
  const h = num(fd.h), age = num(fd.age), kg = num(fd.kg);
  if (!(h >= 120 && h <= 230) || !(age >= 14 && age <= 99) || !(kg >= 35 && kg <= 250)) { err.textContent = 'Bitte Größe (cm), Alter und Gewicht (kg) eingeben.'; return }
  if (!c.sex || !c.act || !c.aim) { err.textContent = 'Wähl noch Körper, Training und Ziel.'; return }
  err.textContent = '';
  const bmr = 10 * kg + 6.25 * h - 5 * age + (c.sex === 'w' ? -161 : 5), tdee = bmr * ({ 1: 1.4, 2: 1.55, 3: 1.725 }[c.act] || 1.55);
  let K = c.aim === 'cut' ? tdee - 400 : c.aim === 'bulk' ? tdee + 250 : tdee; K = Math.max(K, bmr, c.sex === 'w' ? 1300 : 1500); K = Math.round(K / 50) * 50;
  const P = Math.round(kg * 2 / 5) * 5, F = Math.round(kg * .9 / 5) * 5;
  $('#fgK').value = K; $('#fgP').value = P; $('#fgF').value = F; Object.assign(c, { h, age, kg }); S.sheet.calc = c; fgUpdate();
  const box = $('.fg-k'); if (box) { box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop') }
  toast(`Etwa ${fmt(Math.round(tdee / 10) * 10, 0)} kcal verbrauchst du am Tag – dein Ziel: ${fmt(K, 0)} kcal.`);
}
async function saveCset(o) { S.cset = { ...cset(), ...o }; try { await api.saveCset(S.cset) } catch (e) { fail(e) } }
async function saveNset(o) { S.nset = { ...(S.nset || {}), ...o }; try { await api.saveNset({ goals: S.nset.goals || null, favs: arr(S.nset.favs) }) } catch (e) { fail(e) } }
function mkFood() { const loc = ls.get('gv-mycfood', []); if (!S.crew && loc.length) S.cfood = [...arr(S.cfood).filter(c => !loc.some(l => l.id === c.id)), ...loc]; if (!S.nset) S.nset = { goals: null, favs: [] } }
function shFQuickEditBtn() { const sh = S.sheet; return sh && sh.edit ? `<button class="btn wide ${S.arm === 'fdel' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="fdel">${ic('trash')}${S.arm === 'fdel' ? 'Wirklich löschen? Nochmal tippen' : 'Eintrag löschen'}</button>` : '' }
function seedFood(me) {
  const t = todayStr(), food = [], F = n => FLK.get('lib:' + n);
  const add = (day, meal, n, amt, unit, k = 0) => { const fd = F(n); if (!fd) return; const e = mkEntry(fd, amt, unit || (arr(fd.por)[0] ? arr(fd.por)[0][0] : fd.u), meal, day); e.owner = me; e.created_at = new Date(dparse(day).getTime() + (7 + meal * 4 + k * .1) * 3600e3).toISOString(); food.push(e) };
  const A = d => { add(d, 0, 'Haferflocken', 80, 'g'); add(d, 0, 'Milch 1,5 %', 250, 'ml', 1); add(d, 0, 'Banane', 1, '', 2); add(d, 1, 'Reis (gekocht)', 250, 'g'); add(d, 1, 'Hähnchenbrust (gebraten)', 150, 'g', 1); add(d, 1, 'Brokkoli', 200, 'g', 2); add(d, 3, 'Skyr', 1, 'Becher'); add(d, 3, 'Heidelbeeren', 1, 'Handvoll', 1); add(d, 2, 'Vollkornbrot', 2, 'Scheibe'); add(d, 2, 'Kochschinken', 3, 'Scheibe', 1); add(d, 2, 'Gouda', 2, 'Scheibe', 2); add(d, 2, 'Tomate', 1, 'Stück', 3) };
  const B = d => { add(d, 0, 'Brötchen', 2, 'Stück'); add(d, 0, 'Butter', 1, 'Portion', 1); add(d, 0, 'Ei', 2, 'Stück', 2); add(d, 0, 'Cappuccino', 1, 'Tasse', 3); add(d, 1, 'Spaghetti Bolognese', 1, 'Teller'); add(d, 3, 'Apfel', 1, 'Stück'); add(d, 3, 'Proteinriegel', 1, 'Riegel', 1); add(d, 2, 'Lachs', 1, 'Stück'); add(d, 2, 'Kartoffeln', 250, 'g', 1); add(d, 2, 'Gurke', .5, 'Stück', 2) };
  const C = d => { add(d, 0, 'Skyr', 250, 'g'); add(d, 0, 'Haferflocken', 40, 'g', 1); add(d, 0, 'Banane', 1, 'Stück', 2); add(d, 1, 'Döner', 1, 'Stück'); add(d, 3, 'Proteinshake mit Milch', 1, 'Shaker'); add(d, 2, 'Nudeln (roh)', 125, 'g'); add(d, 2, 'Tomatensoße', 1, 'Portion', 1); add(d, 2, 'Parmesan', 2, 'EL', 2) };
  [A, B, C, A, B, C].forEach((fn, i) => fn(dadd(t, -(6 - i))));
  add(t, 0, 'Haferflocken', 80, 'g'); add(t, 0, 'Milch 1,5 %', 250, 'ml', 1); add(t, 0, 'Banane', 1, 'Stück', 2); add(t, 1, 'Reis (gekocht)', 250, 'g'); add(t, 1, 'Hähnchenbrust (gebraten)', 150, 'g', 1); add(t, 1, 'Brokkoli', 200, 'g', 2); add(t, 3, 'Proteinshake mit Wasser', 1, 'Shaker');
  const fav = n => { const fd = F(n); return { ref: fd.ref, n: fd.n, brand: '', cat: fd.cat, u: fd.u, kcal: fd.kcal, p: fd.p, c: fd.c, f: fd.f, por: fd.por } };
  const now = new Date().toISOString();
  return {
    food, nset: { goals: { kcal: 2600, p: 165, f: 80, calc: { h: 182, age: 27, kg: 82, sex: 'm', act: '2', aim: 'bulk' } }, favs: [fav('Skyr'), fav('Haferflocken'), fav('Hähnchenbrust (gebraten)')] },
    cfood: [{ id: uuid(), crew_id: 'demo-crew', created_by: 'demo-lena', created_at: now, name: 'Overnight Oats', brand: null, barcode: null, cat: 'eigen', unit: 'g', kcal: 165, p: 8, c: 22, f: 4.5, por: [['Glas', 300]], source: 'own' },
      { id: uuid(), crew_id: 'demo-crew', created_by: 'demo-jonas', created_at: now, name: 'Meal Prep Hähnchen-Reis', brand: null, barcode: null, cat: 'eigen', unit: 'g', kcal: 150, p: 14, c: 18, f: 2.5, por: [['Box', 450]], source: 'own' },
      { id: uuid(), crew_id: 'demo-crew', created_by: me, created_at: now, name: 'Mamas Lasagne', brand: null, barcode: null, cat: 'eigen', unit: 'g', kcal: 165, p: 9, c: 14, f: 8, por: [['Stück', 350]], source: 'own' }]
  };
}

/* ---------- Diktieren: „zwei Eier und ein Brötchen mit Butter“ ---------- */
const NUMW = { ein: 1, eine: 1, einen: 1, einem: 1, einer: 1, eins: 1, zwei: 2, drei: 3, vier: 4, 'fünf': 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, 'zwölf': 12, zwanzig: 20, 'dreißig': 30, vierzig: 40, 'fünfzig': 50, hundert: 100, einhundert: 100, zweihundert: 200, dreihundert: 300, vierhundert: 400, 'fünfhundert': 500, halb: .5, halbe: .5, halben: .5, halber: .5, halbes: .5, anderthalb: 1.5, eineinhalb: 1.5, zweieinhalb: 2.5, paar: 2 };
const UNW = { g: 'g', gr: 'g', gramm: 'g', kg: 'kg', kilo: 'kg', kilogramm: 'kg', ml: 'ml', milliliter: 'ml', l: 'l', liter: 'l', cl: 'cl', 'stück': 'Stück', 'stücke': 'Stück', stk: 'Stück', scheibe: 'Scheibe', scheiben: 'Scheibe', glas: 'Glas', 'gläser': 'Glas', tasse: 'Tasse', tassen: 'Tasse', becher: 'Becher', portion: 'Portion', portionen: 'Portion', handvoll: 'Handvoll', 'esslöffel': 'EL', el: 'EL', 'teelöffel': 'TL', tl: 'TL', dose: 'Dose', dosen: 'Dose', flasche: 'Flasche', flaschen: 'Flasche', riegel: 'Riegel', kugel: 'Kugel', kugeln: 'Kugel', 'messlöffel': 'Messlöffel', scoop: 'Messlöffel', scoops: 'Messlöffel', shaker: 'Shaker', teller: 'Teller', 'schüssel': 'Schüssel', schale: 'Schale', schalen: 'Schale', packung: 'Packung', packungen: 'Packung', 'päckchen': 'Packung', tafel: 'Tafel', rippe: 'Rippe', rippen: 'Rippe', zehe: 'Zehe', zehen: 'Zehe', stange: 'Stange', stangen: 'Stange', 'hälfte': 'Hälfte', box: 'Box', schuss: 'Schuss', 'spieß': 'Spieß', 'spieße': 'Spieß', stamperl: 'Stamperl', shot: 'Shot', shots: 'Shot', beutel: 'Beutel', nest: 'Nest', nester: 'Nest', viertel: 'Viertel', filet: 'Filet', filets: 'Filet', becherl: 'Becher', semmel: 'Stück', semmeln: 'Stück', 'brötchen': 'Stück' };
const UNG = { Glas: 250, Tasse: 200, Becher: 150, Teller: 350, 'Schüssel': 300, Schale: 250, EL: 15, TL: 5, Handvoll: 30, Scheibe: 30, Portion: 150, Dose: 150, Flasche: 500, Riegel: 50, Kugel: 60, 'Messlöffel': 30, Shaker: 330, Packung: 250, Box: 400, Schuss: 30, Rippe: 12, Tafel: 100 };
const STOPW = new Set('ich hab habe hatte hatten haben gegessen getrunken gefrühstückt heute zum zu zur als am an beim bei im in auf vom von etwas bisschen bissl bisserl dann danach noch so ca circa etwa ungefähr rund ganz ganze ganzen großen große großer großes kleine kleinen kleiner kleines frisch frische frischen lecker leckere leckeren mal mir mein meine meinen meiner gerade eben vorhin frühstück mittag mittagessen abend abendessen snack snacks zwischendurch nachmittag nachmittags morgens mittags abends der die das dem den des davon dazu wir es also halt nur einfach'.split(' '));
const SMALLU = ['Schuss', 'TL', 'EL', 'Portion'];
const COOKED = { 'lib:Reis (roh)': 'lib:Reis (gekocht)', 'lib:Nudeln (roh)': 'lib:Nudeln (gekocht)', 'lib:Linsen (roh)': 'lib:Linsen (gekocht)', 'lib:Vollkornreis (roh)': 'lib:Reis (gekocht)', 'lib:Vollkornnudeln (roh)': 'lib:Nudeln (gekocht)' };
function fBest(q, lu) {
  const k = NORM(q), toks = String(q).split(/\s+/).map(NORM).filter(Boolean); if (!k) return null;
  let best = null;
  for (const fd of [...arr(S.cfood).map(cfObj), ...FLIB]) {
    const sc = fScore(fd, k, toks); if (sc >= 99) continue;
    const hb = best && lu.has(best.fd.ref), hf = lu.has(fd.ref);
    if (!best || sc < best.sc || (sc === best.sc && ((hf && !hb) || (hf === hb && fd.n.length < best.fd.n.length)))) best = { fd, sc };
  }
  return best;
}
function fSugg(text) {
  const out = fSearch(text).slice(0, 3); if (out.length) return out;
  const seen = new Set(), hits = [];
  for (const w of String(text).split(/\s+/)) { const k = NORM(w); if (k.length < 5) continue;
    for (const fd of [...arr(S.cfood).map(cfObj), ...FLIB]) for (const key of [fd.n, ...arr(fd.al)].map(NORM)) if (key.length >= 4 && key.length < k.length && k.endsWith(key) && !seen.has(fd.ref)) { seen.add(fd.ref); hits.push({ fd, l: key.length }) } }
  return hits.sort((a, b) => b.l - a.l).slice(0, 3).map(x => x.fd);
}
const sing = w => [w, w.replace(/(en|n|e|s|er)$/, ''), w.replace(/n$/, '')].filter((x, i, a) => x.length > 1 && a.indexOf(x) === i);
function fMatch(words, lu) {
  const q = words.join(' ');
  let b = fBest(q, lu); if (b && b.sc <= 3) return b;
  let wb = null;
  for (let i = words.length - 1; i >= 0; i--) for (const w of sing(words[i])) { const r = fBest(w, lu); if (r && r.sc <= 2 && (!wb || r.sc < wb.sc)) wb = r }
  if (wb) return wb;
  return b && b.sc <= 4 ? b : null;
}
function fParse(text) {
  const prep = t => t.replace(/½/g, ' 0.5 ').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)([a-zäöüß]+)/g, '$1 $2').replace(/\.(?!\d)/g, ' ').replace(/[!?:"„“”()]/g, ' ');
  const raw = prep(String(text || '').toLowerCase()), orig = prep(String(text || '')).replace(/(\d)([A-ZÄÖÜ][a-zäöüß]*)/g, '$1 $2');
  let meal = null;
  if (/frühstück|morgens|zum kaffee am morgen/.test(raw)) meal = 0; else if (/mittag/.test(raw)) meal = 1; else if (/abend/.test(raw)) meal = 2; else if (/snack|zwischendurch|nachmittag/.test(raw)) meal = 3;
  const SEP = /\s*(,|;|\+|\bund\b|\bsowie\b|\bmit\b|\bdazu\b|\bplus\b|\bnoch\b|\bdanach\b|\bdann\b)\s*/i, parts = raw.split(SEP), oparts = orig.split(SEP), same = oparts.length === parts.length;
  const items = [], miss = [], lu = lastUse(); let sep = '', prev = null;
  for (let i = 0; i < parts.length; i++) {
    if (i % 2) { sep = parts[i]; continue }
    const chunk = parts[i].trim(); if (!chunk) continue; const ochunk = same ? oparts[i].trim() : chunk;
    let ws = chunk.split(/\s+/).filter(Boolean), n = null, u = null, few = false; const rest = [];
    for (let j = 0; j < ws.length; j++) {
      const w = ws[j], d = w.match(/^(\d+(?:[.,]\d+)?)$/);
      if (d && n == null) { n = num(d[1]); continue }
      if (NUMW[w] != null && n == null && !(w === 'ein' && ws[j + 1] === 'paar')) { n = NUMW[w]; if (/^halb/.test(ws[j + 1] || '')) { n = n === 1 ? .5 : n + .5; j++ } continue }
      if ((w === 'ein' || w === 'einige' || w === 'paar') && (w !== 'ein' || ws[j + 1] === 'paar')) { few = true; if (w === 'ein') j++; continue }
      if (UNW[w] && u == null) { u = UNW[w]; continue }
      if (STOPW.has(w)) continue;
      rest.push(w);
    }
    if (!rest.length) continue;
    /* „Proteinshake mit Milch“: ganzer Name schlägt die Aufteilung */
    if (sep === 'mit' && prev && !prev.n && !prev.u && n == null && !u) { const cb = fBest(prev.rest.concat('mit', rest).join(' '), lu); if (cb && cb.sc === 0) { const ix = items.indexOf(prev.item); if (ix >= 0) { const d = defUse(cb.fd, lu); items[ix] = { fd: cb.fd, amt: d.amt, unit: d.unit, said: prev.said + ' mit ' + ochunk } } prev = null; continue } }
    const full = rest.length > 1 ? fBest(rest.join(' '), lu) : null; let m, said = ochunk;
    /* „Currywurst Pommes“: mehrere Lebensmittel ohne „und“ */
    if (rest.length > 1 && (!full || full.sc > 1)) { const each = rest.map(w => { for (const v of sing(w)) { const r = fBest(v, lu); if (r && r.sc <= 1) return r } return null }); if (each.filter(Boolean).length >= 2 && each.every(Boolean)) { each.forEach((r, k2) => { const d = defUse(r.fd, lu); items.push({ fd: r.fd, amt: d.amt, unit: d.unit, said: rest[k2] }) }); prev = null; continue } }
    m = fMatch(rest, lu);
    if (!m) { miss.push({ text: rest.join(' '), said }); prev = null; continue }
    let fd = m.fd; if (COOKED[fd.ref] && !/\b(roh|trocken|ungekocht)\b/.test(chunk)) fd = FLK.get(COOKED[fd.ref]) || fd;
    const por = arr(fd.por), pf = x => por.find(p => NORM(p[0]) === NORM(x));
    let amt, unit;
    if (u === 'g' || u === 'ml' || u === 'kg' || u === 'l' || u === 'cl') { const f = { g: 1, ml: 1, kg: 1000, l: 1000, cl: 10 }[u]; amt = Math.round((n || 1) * f); unit = fd.u }
    else if (u === 'Hälfte') { const p = por[0]; if (p) { amt = .5 * (n || 1); unit = p[0] } else { amt = 50; unit = fd.u } }
    else if (u) { const p = pf(u); if (p) { amt = n || 1; unit = p[0] } else if (UNG[u]) { amt = Math.round((n || 1) * UNG[u]); unit = fd.u } else { const p0 = por[0]; amt = n || 1; unit = p0 ? p0[0] : fd.u; if (!p0) amt = Math.round(amt * 100) } }
    else if (few && n == null) { const p0 = por[0]; if (p0) { amt = .5; unit = p0[0] } else { amt = 50; unit = fd.u } }
    else if (n != null) { const p0 = por[0]; if (p0 && n < 20) { amt = n; unit = p0[0] } else if (n >= 20) { amt = n; unit = fd.u } else { amt = Math.round(n * 100); unit = fd.u } }
    else if (sep === 'mit' || sep === 'und' && items.length && items[items.length - 1].small) { const p = por.find(x => SMALLU.includes(x[0])) || por[0]; if (p) { amt = 1; unit = p[0] } else { amt = 15; unit = fd.u } }
    else { const d = defUse(fd, lu); amt = d.amt; unit = d.unit }
    const it = { fd, amt: r1(amt), unit, said, small: sep === 'mit' && n == null && !u }; items.push(it); prev = { item: it, rest, n, u, said: ochunk };
  }
  return { items, miss, meal };
}
let REC = null;
function vGrow() { const t = $('#vtxt'); if (!t) return; t.style.height = 'auto'; t.style.height = Math.min(220, Math.max(88, t.scrollHeight)) + 'px' }
function micStop() { if (REC) { try { REC.stop() } catch (e) { } REC = null } $$('.vmic').forEach(b => b.classList.remove('on')) }
function micStart() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, ta = $('#vtxt');
  if (!SR || ls.get('gv-nosr', false)) { if (ta) ta.focus(); toast('Tipp auf das Mikrofon unten auf deiner Tastatur und sprich los.'); return }
  micStop();
  const r = new SR(), base = ta ? ta.value.trim() : ''; let fin = '', got = false;
  r.lang = 'de-DE'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  r.onresult = ev => { let im = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { const t = ev.results[i][0].transcript; if (ev.results[i].isFinal) fin += t + ' '; else im += t } got = true; const t = $('#vtxt'); if (t) { t.value = (base ? base + ', ' : '') + (fin + im).trim(); if (S.sheet) S.sheet.txt = t.value; vGrow() } };
  r.onerror = e => { const er = e && e.error; if (er === 'not-allowed' || er === 'service-not-allowed') { ls.set('gv-nosr', true); const t = $('#vtxt'); if (t) t.focus(); toast('Hier geht nur das Tastatur-Mikrofon: Tipp ins Feld und dann unten auf das Mikrofon.'); if (S.sheet && S.sheet.k === 'fvoice') renderSheet() } else if (er === 'no-speech') toast('Nichts gehört – versuch es nochmal.') };
  r.onend = () => { REC = null; $$('.vmic').forEach(b => b.classList.remove('on')); if (got && S.sheet && S.sheet.k === 'fvoice') { S.sheet.res = fParse(S.sheet.txt); if (S.sheet.res.meal != null) S.sheet.meal = S.sheet.res.meal; renderSheet() } };
  try { r.start(); REC = r; $$('.vmic').forEach(b => b.classList.add('on')) } catch (e) { ls.set('gv-nosr', true); if (ta) ta.focus(); toast('Tipp ins Feld und nutz das Mikrofon deiner Tastatur.') }
}
function shFVoice() {
  const sh = S.sheet, res = sh.res, sr = (window.SpeechRecognition || window.webkitSpeechRecognition) && !ls.get('gv-nosr', false);
  const items = res ? res.items : [], tk = items.reduce((a, x) => a + x.fd.kcal * gramsOf(x.fd, x.amt, x.unit) / 100, 0);
  return `<div class="grab"></div><div class="fa-h"><h2 id="shT">Diktieren</h2><span class="muted fa-day">${esc(dayTitle(sh.day))}</span></div>
  <div class="vbox${sr ? '' : ' kb'}">
    ${sr ? `<button class="vmic" data-act="vmic" aria-label="Sprechen">${ic('mic')}<i></i><i></i></button>` : ''}
    <textarea id="vtxt" rows="3" placeholder="${sr ? 'Tipp aufs Mikrofon und sag, was du gegessen hast …' : 'Tipp hier rein und dann unten auf der Tastatur aufs Mikrofon …'}" enterkeyhint="done">${esc(sh.txt || '')}</textarea>
  </div>
  ${!res ? `<div class="vex"><span class="lbl">Zum Beispiel</span>${['2 Eier und ein Brötchen mit Butter', '200 g Reis mit Hähnchenbrust und Brokkoli', 'ein Skyr mit Heidelbeeren, ein Glas Milch'].map(t => `<button class="chip" data-act="vex" data-id="${esc(t)}">„${esc(t)}“</button>`).join('')}</div>
    <button class="btn pri big" data-act="vparse" style="margin-top:16px">${ic('bolt')}Erkennen</button>`
  : `<div class="vres">${items.length ? `<div class="fl-sec">${ic('check')}Erkannt<small>Tippen zum Ändern</small></div>` : ''}
    ${items.map((x, i) => { const g = gramsOf(x.fd, x.amt, x.unit); return `<div class="fr"><button class="fr-m" data-act="vpick" data-id="${i}">${fdot(x.fd.cat, '', x.fd.img)}<span class="fr-t"><b>${esc(x.fd.n)}</b><small>${porLabel(x.fd, x.amt, x.unit)} · ${fmt(x.fd.kcal * g / 100, 0)} kcal</small><em>„${esc(x.said)}“</em></span></button><button class="fr-add rm" data-act="vrm" data-id="${i}" aria-label="Entfernen">${ic('close')}</button></div>` }).join('')}
    ${res.miss.map((m, i) => { const sug = fSugg(m.text); return `<div class="vmiss"><b>„${esc(m.said)}“ nicht gefunden</b>${sug.length ? `<div class="chips">${sug.map(fd => `<button class="chip" data-act="vsug" data-id="${i}" data-k="${esc(fd.ref)}">${esc(fd.n)}</button>`).join('')}</div>` : '<small>Leg es unter „Neu anlegen“ an oder sag es anders.</small>'}<button class="vx" data-act="vmissrm" data-id="${i}" aria-label="Ignorieren">${ic('close')}</button></div>` }).join('')}
    ${!items.length && !res.miss.length ? '<p class="fl-empty">Kein Lebensmittel erkannt – sag z. B. „zwei Eier und eine Banane“.</p>' : ''}
    <button class="btn ghost wide sm" data-act="vparse">${ic('swap')}Text neu erkennen</button></div>
    <span class="lbl">Mahlzeit</span><div class="seg mini">${MEALS.map((m, i) => `<button data-act="vmeal" data-id="${i}" aria-pressed="${sh.meal === i}">${m[2]}</button>`).join('')}</div>
    <button class="btn pri big" data-act="vsave" style="margin-top:16px"${items.length ? '' : ' disabled'}>${items.length} ${items.length === 1 ? 'Eintrag' : 'Einträge'} speichern · ${fmt(tk, 0)} kcal</button>`}`;
}

/* ===== Schritte (Apple Health über Kurzbefehl) ===== */
const STEPS_FN = String(CFG.supabaseUrl || 'https://dein-projekt.supabase.co') + '/functions/v1/steps';
const SC_NAME = 'GYVORA Schritte'; // Name des installierten Kurzbefehls – bleibt gleich, sonst bricht er bei allen
const SC_LINK = 'https://www.icloud.com/shortcuts/cb0fd8714c364a8f8e2e7e5d753f08f3';
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const HCW_PLAY = 'https://play.google.com/store/apps/details?id=com.hcwebhook.app'; /* iCloud-Link zum fertigen Kurzbefehl – sobald er geteilt ist, bekommt jeder den Knopf „Kurzbefehl öffnen“ */
const stepsOn = () => P.steps !== false;
const stepGoal = () => num(P.stepGoal) || 10000;
const stepsOf = (id, day) => arr(S.steps).find(s => s.owner === id && s.day === day);
const myStepDays = () => arr(S.steps).filter(s => s.owner === S.me).sort((a, b) => a.day < b.day ? -1 : 1);
const stepUrl = () => S.stepKey ? `${STEPS_FN}?k=${S.stepKey}` : '';
const kFmt = v => v >= 1000 ? fmt(v / 1000, v % 1000 ? 1 : 0) + 'k' : fmt(v, 0);
function newStepKey() { const ch = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', a = new Uint8Array(22); crypto.getRandomValues(a); return Array.from(a, b => ch[b % ch.length]).join('') }
async function ensureStepKey() { if (S.stepKey) return S.stepKey; const k = newStepKey(); try { await api.setStepKey(k); S.stepKey = k } catch (e) { fail(e) } return S.stepKey }
function runShortcut() {
  if (api && api.demo) { toast('In der Vorschau kann GODVYM keinen Kurzbefehl starten – in der App öffnet sich jetzt die Kurzbefehle-App.'); return }
  location.href = 'shortcuts://run-shortcut?name=' + encodeURIComponent(SC_NAME);
}
function stepBars(days, g, cls = '') {
  const t = todayStr(), vals = days.map(d => num((stepsOf(S.me, d) || {}).steps)), mx = Math.max(g * 1.15, ...vals);
  return `<div class="stp-chart ${cls}">${days.map((d, i) => { const v = vals[i], h = mx ? v / mx * 100 : 0; return `<div class="${d === t ? 'td' : ''}${v >= g ? ' ok' : ''}"><div class="c"><i data-fa="sb${cls}${i}" data-prop="height" data-from="0%" data-to="${h.toFixed(1)}%" style="height:${h.toFixed(1)}%">${v ? `<em>${kFmt(v)}</em>` : ''}</i></div><span>${WDN[(dparse(d).getDay() + 6) % 7].slice(0, 2)}</span></div>` }).join('')}<span class="stp-goal" style="bottom:calc(22px + ${(g / mx).toFixed(4)} * (100% - 40px))"><b>${kFmt(g)}</b></span></div>`;
}
function stepRing(v, g, size) {
  const p = Math.min(1, g ? v / g : 0);
  return `<div class="stp-ring" style="--sz:${size}px"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="sgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:#5eead4"/><stop offset="1" style="stop-color:#22c55e"/></linearGradient></defs><g transform="rotate(-90 50 50)"><circle class="t" cx="50" cy="50" r="42"/><circle class="p${p > 0 ? '' : ' z'}" cx="50" cy="50" r="42" pathLength="100" data-fa="sr${size}" data-prop="strokeDashoffset" data-from="100" data-to="${(100 - p * 100).toFixed(1)}" style="stroke-dashoffset:${(100 - p * 100).toFixed(1)}"/></g></svg>${ic('steps')}</div>`;
}
function seedSteps(ids, me) {
  const out = [], t = todayStr(), now = Date.now();
  ids.forEach((id, k) => { const base = [9800, 7400, 11800, 6200, 8600][k % 5]; for (let i = 20; i >= 0; i--) { const d = dadd(t, -i); if (id !== me && (i * 7 + k * 3) % 11 === 0) continue; const f = i === 0 ? (new Date().getHours() + 1) / 24 : 1, st = Math.round((base * (.62 + ((i * 37 + k * 13) % 70) / 100)) * Math.min(1, f + .15)); out.push({ owner: id, day: d, steps: st, kcal: Math.round(st * .045 + 180 * Math.min(1, f + .1)), updated_at: new Date(i === 0 ? now - (14 + k * 9) * 60000 : dparse(d).getTime() + 22.5 * 3600e3).toISOString() }) } });
  return out;
}
function stepsHome() {
  if (!stepsOn()) return '';
  const t = todayStr(), mine = myStepDays(), td = stepsOf(S.me, t);
  if (!mine.length) {
    if (P.stepsHint === false) return '';
    return `<article class="card stp-hint"><span class="stp-ic">${ic('steps')}</span><div><h3>Schritte aus Apple Health</h3><p class="muted">Einmal einrichten – dann zählt GODVYM deine Schritte und aktiven Kalorien automatisch mit${S.crew ? ' und ihr habt ein Schritte-Ranking in der Crew' : ''}.</p><div class="row"><button class="btn pri sm" data-act="stepsetup">Einrichten</button><button class="btn ghost sm" data-act="stepshide">Später</button></div></div></article>`;
  }
  const g = stepGoal(), v = td ? num(td.steps) : 0, days = Array.from({ length: 7 }, (_, i) => dadd(t, i - 6));
  return `<div class="sec-h"><h3>Schritte</h3><span class="stp-lnks"><button class="lnk" data-act="stepsetup" aria-label="Schritte einrichten">${ic('link')}<span class="lbt">Einrichten</span></button>${IS_ANDROID ? `<button class="lnk" data-act="stepman" aria-label="Schritte eintragen">${ic('edit')}<span class="lbt">Eintragen</span></button>` : `<button class="lnk" data-act="steprun" aria-label="Schritte aktualisieren">${ic('refresh')}<span class="lbt">Aktualisieren</span></button>`}</span></div>
  <article class="card stp" data-act="steps" role="button" tabindex="0" aria-label="Schritte im Detail">
    ${stepRing(v, g, 74)}
    <div class="stp-m"><b data-count="${v}">${fmt(v, 0)}</b><span>${v >= g ? `<em>${ic('check')}Ziel geschafft</em>` : `noch ${fmt(g - v, 0)} bis ${kFmt(g)}`}</span><small>${td && num(td.kcal) ? `${ic('flame')}${fmt(td.kcal, 0)} kcal aktiv · ` : ''}${td ? esc(ago(Date.parse(td.updated_at))) : 'heute noch nicht gesendet'}</small></div>
    <div class="stp-mini">${days.map(d => { const s = num((stepsOf(S.me, d) || {}).steps), mx = Math.max(g, ...days.map(x => num((stepsOf(S.me, x) || {}).steps))); return `<i class="${d === t ? 'td' : ''}${s >= g ? ' ok' : ''}" style="height:${Math.max(6, s / mx * 100).toFixed(0)}%"></i>` }).join('')}</div>
  </article>`;
}
function shSteps() {
  const t = todayStr(), g = stepGoal(), td = stepsOf(S.me, t), v = td ? num(td.steps) : 0, d14 = Array.from({ length: 14 }, (_, i) => dadd(t, i - 13));
  const lg = d14.map(d => stepsOf(S.me, d)).filter(Boolean), avg = lg.length ? lg.reduce((a, x) => a + num(x.steps), 0) / lg.length : 0, hit = lg.filter(x => num(x.steps) >= g).length, lk = lg.filter(x => x.kcal != null && num(x.kcal) > 0), kc = lk.length ? lk.reduce((a, x) => a + num(x.kcal), 0) / lk.length : 0, best = lg.reduce((a, x) => Math.max(a, num(x.steps)), 0);
  let run = 0; { let d = num((td || {}).steps) >= g ? t : dadd(t, -1); while (num((stepsOf(S.me, d) || {}).steps) >= g) { run++; d = dadd(d, -1) } }
  return `<div class="grab"></div><div class="stp-sh-h"><h2 id="shT">Schritte</h2><button class="btn sec sm" data-act="stepsetup">${ic('link')}Neu einrichten</button></div>
  <div class="stp-big">${stepRing(v, g, 168)}<div><b>${fmt(v, 0)}</b><span>von ${fmt(g, 0)} Schritten</span>${td && num(td.kcal) ? `<small>${ic('flame')}${fmt(td.kcal, 0)} kcal aktiv verbrannt</small>` : ''}</div></div>
  <div class="stp-kpi"><div><b>${fmt(avg, 0)}</b><span>Ø Schritte</span></div><div><b>${hit}/${lg.length || 0}</b><span>Tage im Ziel</span></div><div><b>${run}</b><span>${run === 1 ? 'Tag' : 'Tage'} in Folge</span></div>${lk.length ? `<div><b>${fmt(kc, 0)}</b><span>Ø kcal aktiv</span></div>` : `<div><b>${fmt(best, 0)}</b><span>Bester Tag</span></div>`}</div>
  <h3 class="sh-h">Letzte 14 Tage</h3>${stepBars(d14, g, 'sh')}
  <span class="lbl">Tagesziel</span><div class="seg mini">${[6000, 8000, 10000, 12000, 15000].map(x => `<button data-act="stepgoal" data-id="${x}" aria-pressed="${g === x}">${kFmt(x)}</button>`).join('')}</div>
  ${IS_ANDROID ? `<button class="btn pri big" style="margin-top:16px" data-act="stepman">${ic('edit')}Von Hand eintragen</button>` : `<button class="btn pri big" style="margin-top:16px" data-act="steprun">${ic('refresh')}Jetzt aktualisieren</button><button class="btn sec wide" style="margin-top:8px" data-act="stepman">${ic('edit')}Von Hand eintragen</button>`}
  <button class="btn ghost wide" style="margin-top:8px" data-act="stepsetup">${ic('link')}Neu einrichten & Link anzeigen</button>
  <p class="muted small center" style="margin-top:10px">${td ? 'Zuletzt gesendet ' + esc(ago(Date.parse(td.updated_at))) + ' · ' : ''}Quelle: ${IS_ANDROID ? 'Health Connect oder von Hand' : 'Apple Health über deinen Kurzbefehl'}</p>`;
}
function shStepSetup() {
  const url = stepUrl(), mine = myStepDays(), last = mine[mine.length - 1], k = S.stepKey || '', plat = S.sheet.plat || (IS_ANDROID ? 'a' : 'i');
  const show = !!S.sheet.showUrl, urlBox = `<div class="stp-url${show ? ' full' : ''}"><code>${url ? esc(show ? url : url.replace(k, k.slice(0, 4) + '••••••' + k.slice(-3))) : 'wird erzeugt …'}</code><button class="btn pri sm" data-act="stepcopy"${url ? '' : ' disabled'}>${ic('copy')}Kopieren</button></div>${url ? `<button class="lnk stp-show" data-act="stepshow">${ic('eye')}${show ? 'Link verbergen' : 'Ganzen Link anzeigen'}</button>` : ''}`;
  const okLine = last ? `<p class="stp-ok">${ic('check')}Läuft – zuletzt ${esc(ago(Date.parse(last.updated_at)))} gesendet (${fmt(last.steps, 0)} Schritte).</p>` : '';
  const tail = `<button class="btn sec wide sm" style="margin-top:12px" data-act="stepman">${ic('edit')}Lieber von Hand eintragen</button>
  <button class="btn wide sm ${S.arm === 'stepkey' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="stepkey">${S.arm === 'stepkey' ? 'Alte Adresse hört auf zu funktionieren – nochmal tippen' : 'Neue Adresse erzeugen'}</button>`;
  const seg = `<div class="seg mini stp-plat">${[['i', 'iPhone'], ['a', 'Android']].map(([v, l]) => `<button data-act="stplat" data-id="${v}" aria-pressed="${plat === v}">${l}</button>`).join('')}</div>`;
  if (plat === 'a') return `<div class="grab"></div><h2 id="shT">Schritte einrichten</h2>${seg}
  <p class="muted">Auf Android liegen deine Schritte in Health Connect – dort sammeln Samsung Health, Google Fit und Fitbit ihre Daten. Web-Apps dürfen das nicht direkt lesen, deshalb schickt eine kleine Zusatz-App die Zahlen an GODVYM.</p>
  <ol class="stp-steps">
    <li><b>App „Health Connect Webhook“ holen</b><p>Sie liest Schritte und aktive Kalorien aus Health Connect und schickt sie an deine Adresse. Im Play Store kostet sie einmalig 14,99 $ – wer das nicht will, trägt die Schritte einfach von Hand ein (unten).</p><a class="btn sec sm" href="${HCW_PLAY}" target="_blank" rel="noopener">${ic('plus')}Im Play Store öffnen</a></li>
    <li><b>Schritte-App mit Health Connect verbinden</b><p>Deine Schritte-App muss an Health Connect weitergeben: <i>Einstellungen → Health Connect → App-Berechtigungen</i> → Samsung Health, Google Fit oder Fitbit → Schritte erlauben. Bei vielen Handys ist das schon an.</p></li>
    <li><b>Deine persönliche Adresse einfügen</b><p>In Health Connect Webhook als Webhook-Adresse (URL) einfügen. Nur damit landen die Zahlen bei dir – gib sie nicht weiter.</p>${urlBox}</li>
    <li><b>Einstellen</b><p>Die Datentypen <i>Schritte</i> und <i>Aktive Kalorien</i> einschalten und den Zugriff erlauben. Die Auflösung auf <i>täglich</i> stellen – dann kommt immer die Tagessumme. Als Intervall reicht stündlich.</p></li>
    <li><b>Testen</b><p>In der App auf „Jetzt synchronisieren“ tippen, dann zurück zu GODVYM.</p>${okLine}</li>
  </ol>${tail}`;
  return `<div class="grab"></div><h2 id="shT">Schritte einrichten</h2>${seg}
  <p class="muted">GODVYM darf Apple Health nicht direkt lesen – das erlaubt Apple nur echten App-Store-Apps. Ein Kurzbefehl auf deinem iPhone schickt die Zahlen rüber. Einmal einrichten, dann läuft es von allein.</p>
  <ol class="stp-steps">
    <li><b>Deinen Link kopieren</b><p>Das ist deine persönliche Adresse. Nur damit landen die Schritte bei dir – gib sie nicht weiter.</p>
      ${urlBox}</li>
    <li><b>Kurzbefehl holen und Link einfügen</b>${SC_LINK ? `<p>Tipp auf den Knopf → <i>Kurzbefehl einrichten</i>. Das iPhone fragt dann nach deinem Link: ins Feld tippen, gedrückt halten → <i>Einsetzen</i> → <i>Kurzbefehl hinzufügen</i>.</p><a class="btn sec sm" href="${esc(SC_LINK)}" target="_blank" rel="noopener">${ic('plus')}Kurzbefehl holen</a><p class="muted small" style="margin-top:8px">Hast du schon einen älteren Kurzbefehl „${SC_NAME}“? Lösch ihn vorher – sonst heißt der neue „${SC_NAME} 1“ und der Knopf „Jetzt senden“ findet ihn nicht.</p>` : `<p>Lass dir den iCloud-Link zum Kurzbefehl „${SC_NAME}“ aus deiner Crew schicken – oder bau ihn selbst (Anleitung unten).</p>`}</li>
    <li><b>Einmal testen</b><p>Tipp auf „Jetzt senden“. Beim ersten Mal fragt das iPhone, ob der Kurzbefehl Health lesen darf – <b>Schritte erlauben</b>. Danach zurück zu GODVYM.</p><button class="btn sec sm" data-act="steprun">${ic('play')}Jetzt senden</button>${okLine}</li>
    <li><b>Automatisch senden</b><p>Kurzbefehle-App → <i>Automation</i> → <i>+</i> → <i>Tageszeit</i>: z. B. <b>22:30, täglich</b> → <i>Sofort ausführen</i> → Kurzbefehl „${SC_NAME}“. Wer es öfter will, legt noch eine für 12:00 und 18:00 an.</p></li>
  </ol>
  <div class="note">${ic('info')}<p><b>„Keine Schritte gefunden“ oder 0?</b> Dann darf der Kurzbefehl Health nicht lesen: Health-App → oben rechts dein Profilbild → <i>Apps</i> → <i>Kurzbefehle</i> → <i>Schritte</i> einschalten.</p></div>
  <details class="stp-build"><summary>${ic('edit')}Kurzbefehl selbst bauen</summary>
    <ol>
      <li>Kurzbefehle-App → <b>+</b> → Name <b>${SC_NAME}</b>.</li>
      <li>Aktion <b>Text</b> → nur deinen Link von oben einfügen.</li>
      <li>Aktion <b>Health-Messungen suchen</b> (Suche „Health“) → Typ <b>Schritte</b>, <b>Startdatum ist heute</b>, <b>Gruppieren nach: Tag</b>, <b>Fehlende ausfüllen: aus</b>.</li>
      <li>Aktion <b>Statistik berechnen</b> → <b>Summe</b> von Health-Messungen.</li>
      <li>Aktion <b>Zahl runden</b> → <b>Statistik</b> auf <b>Ganzzahl</b> runden.</li>
      <li>Nochmal Aktion <b>Text</b> → hinein: die Variable <b>Text</b> vom ersten Text-Block, direkt dahinter <code>&amp;steps=</code> und die Variable <b>Gerundete Zahl</b> – ohne Leerzeichen.</li>
      <li>Aktion <b>Inhalte von URL abrufen</b> → als URL den <b>zweiten Text</b> wählen. Sonst nichts umstellen.</li>
    </ol>
    <p class="muted small">Wichtig: nicht die Aktion „URL“ verwenden – die macht aus der Schrittzahl eine ungültige Adresse.</p>
    <p class="muted small">Teilen: Unten auf ⓘ → <i>Einrichtung</i> → <i>Importfrage hinzufügen</i> → das Feld im ersten Text-Block wählen. Dort deinen Link durch „Hier deinen Link einfügen“ ersetzen, dann <i>Teilen</i> → <i>iCloud-Link kopieren</i>. Danach bei dir wieder deinen Link eintragen.</p>
  </details>${tail}`;
}
function shStepMan() {
  const sh = S.sheet, d = sh.day || todayStr(), cur = stepsOf(S.me, d);
  return `<div class="grab"></div><h2 id="shT">Schritte eintragen</h2><p class="muted">Tipp die Zahl aus deiner Schritte-App ab. Kommt später eine automatische Übertragung, ersetzt sie diesen Wert.</p>
  <form id="stepForm" autocomplete="off">
  <div class="seg mini" style="margin-top:14px">${[[todayStr(), 'Heute'], [dadd(todayStr(), -1), 'Gestern']].map(([v, l]) => `<button type="button" data-act="stday" data-id="${v}" aria-pressed="${d === v}">${l}</button>`).join('')}</div>
  <div class="fq-big"><input id="stN" name="steps" inputmode="numeric" placeholder="0" required value="${cur ? num(cur.steps) : ''}"><span>Schritte</span></div>
  <label for="stK">Aktive Kalorien <small>(optional)</small></label><input id="stK" name="kcal" inputmode="numeric" placeholder="kcal" value="${cur && cur.kcal != null ? num(cur.kcal) : ''}">
  <p class="err" id="stErr"></p><button class="btn pri big" style="margin-top:16px">Speichern</button></form>`;
}
function crewSteps(ids) {
  if (!inCrew('steps')) return '';
  const t = todayStr(), ws = dstr(new Date(weekStart(Date.now()))), mode = S.stMode === 'w' ? 'w' : 'd';
  const vis = id => id === S.me || (prof(id) || {}).share_steps !== false;
  const rows = ids.filter(vis).map(id => { const ds = arr(S.steps).filter(s => s.owner === id); const d = num((ds.find(s => s.day === t) || {}).steps), w = ds.filter(s => s.day >= ws && s.day <= t).reduce((a, s) => a + num(s.steps), 0), wd = ds.filter(s => s.day >= ws && s.day <= t).length; return { id, v: mode === 'd' ? d : w, avg: wd ? w / wd : 0, has: ds.length > 0 } }).filter(r => r.has);
  if (!rows.length) return '';
  rows.sort((a, b) => b.v - a.v); const mx = Math.max(1, ...rows.map(r => r.v));
  return `<div class="sec-h"><h3>Schritte</h3><div class="seg mini"><button data-act="stmode" data-id="d" aria-pressed="${mode === 'd'}">Heute</button><button data-act="stmode" data-id="w" aria-pressed="${mode === 'w'}">Woche</button></div></div>
  <div class="card lbc stp-lb">${rows.map((r, k) => `<div class="lb" data-act="member" data-id="${esc(r.id)}" role="button" tabindex="0"><span class="rk">${k === 0 && r.v > 0 ? ic('trophy') : k + 1}</span>${av(r.id, 38)}<div class="nm"><b>${esc(nameOf(r.id))}${r.id === S.me ? ' <small>(du)</small>' : ''}</b><div class="tr"><i style="width:${r.v / mx * 100}%"></i></div></div><span class="v">${fmt(r.v, 0)}<small>${mode === 'd' ? 'Schritte' : `Ø ${fmt(r.avg, 0)} / Tag`}</small></span></div>`).join('')}
  ${!rows.some(r => r.id === S.me) ? `<button class="btn ghost wide sm" data-act="stepsetup">${ic('steps')}Mach mit – Schritte verbinden</button>` : ''}</div>`;
}
function memberSteps(id, me) {
  if (!crewSees(id, 'steps')) return '';
  const t = todayStr(), ds = arr(S.steps).filter(s => s.owner === id); if (!ds.length) return '';
  const d7 = Array.from({ length: 7 }, (_, i) => dadd(t, i - 6)), l7 = ds.filter(s => d7.includes(s.day)), avg = l7.length ? l7.reduce((a, s) => a + num(s.steps), 0) / l7.length : 0, td = ds.find(s => s.day === t);
  return `<h3 class="sh-h">Schritte</h3><div class="mp-bw"><div><b>${fmt(td ? td.steps : 0, 0)}</b><small>heute</small></div><div><b>${fmt(avg, 0)}</b><small>Ø letzte 7 Tage</small></div></div>`;
}
function progSteps() {
  if (!stepsOn() || !myStepDays().length) return '';
  const t = todayStr(), d14 = Array.from({ length: 14 }, (_, i) => dadd(t, i - 13)), lg = d14.map(d => stepsOf(S.me, d)).filter(Boolean), avg = lg.length ? lg.reduce((a, x) => a + num(x.steps), 0) / lg.length : 0;
  return `<div class="card" data-act="steps" role="button" tabindex="0"><div class="card-h"><h3>Schritte</h3><small>Ø ${fmt(avg, 0)} · letzte 14 Tage</small></div>${stepBars(d14, stepGoal(), 'pg')}</div>`;
}

/* ===== Cardio (optional, wie Ernährung) ===== */
/* Art: [id, Name, MET (mittlere Intensität), Distanz sinnvoll, Icon, Tempo als min/km] */
const CTYPES = [
  ['laufen', 'Laufen', 9.8, 1, 'run', 1], ['laufband', 'Laufband', 9, 1, 'run', 1], ['gehen', 'Gehen / Spazieren', 3.5, 1, 'steps', 1], ['wandern', 'Wandern', 6, 1, 'mountain', 1],
  ['rad', 'Radfahren', 7.5, 1, 'bike', 0], ['ergometer', 'Ergometer / Spinning', 7, 0, 'bike', 0], ['crosstrainer', 'Crosstrainer', 5, 0, 'run', 0], ['stepper', 'Stepper / Treppen', 9, 0, 'stairs', 0],
  ['rudern', 'Rudergerät', 7, 1, 'row', 0], ['schwimmen', 'Schwimmen', 6, 1, 'swim', 0], ['seil', 'Seilspringen', 11, 0, 'bolt', 0], ['hiit', 'HIIT / Zirkel', 8, 0, 'bolt', 0],
  ['ski', 'Skifahren', 5.5, 1, 'ski', 0], ['snowboard', 'Snowboarden', 5.3, 1, 'ski', 0], ['langlauf', 'Langlaufen', 9, 1, 'ski', 0], ['skitour', 'Skitour', 10, 1, 'mountain', 0],
  ['eislauf', 'Eislaufen', 7, 0, 'ski', 0], ['inline', 'Inlineskaten', 7.5, 1, 'run', 0], ['ballsport', 'Fußball / Ballsport', 7, 0, 'ball', 0], ['racket', 'Tennis / Padel', 7, 0, 'ball', 0],
  ['klettern', 'Klettern / Bouldern', 7.5, 0, 'mountain', 0], ['boxen', 'Boxen / Kampfsport', 8, 0, 'bolt', 0], ['tanzen', 'Tanzen', 5, 0, 'heart', 0], ['sonst', 'Sonstiges', 6, 0, 'heart', 0]];
const CTM = new Map(CTYPES.map(t => [t[0], t]));
const ctype = id => CTM.get(id) || CTM.get('sonst');
const CQUICK = ['laufen', 'laufband', 'rad', 'crosstrainer', 'stepper', 'ski', 'gehen', 'schwimmen'];
const RPE = [['l', 'Locker', .8], ['m', 'Mittel', 1], ['h', 'Hart', 1.2]];
const cardioOn = () => P.cardio === true || (P.cardio === undefined && !(api && api.demo) && myC().length > 0);
const cset = () => ({ goal: 150, food: false, programs: [], plan: null, ...(S.cset || {}) });
const myC = () => arr(S.cardio).filter(c => c.owner === S.me).sort((a, b) => cTs(b) - cTs(a));
const cTs = c => Date.parse(c.started_at || c.day + 'T12:00:00') || 0;
const cIc = id => ic(ctype(id)[4]);
function cKcal(type, min, rpe) { const t = ctype(type), f = (RPE.find(r => r[0] === rpe) || RPE[1])[2], kg = lastBw() || 75; return Math.round(t[2] * f * kg * min / 60) }
function durTxt(min) { min = Math.round(num(min)); if (min < 60) return min + ' min'; const h = Math.floor(min / 60), m = min % 60; return h + ' h' + (m ? ' ' + m + ' min' : '') }
const mss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` : `${m}:${String(x).padStart(2, '0')}` };
function paceTxt(c) { const km = num(c.km), min = num(c.min); if (!(km > 0 && min > 0)) return ''; return ctype(c.type)[5] ? mss(min * 60 / km) + ' /km' : fmt(km / (min / 60), 1) + ' km/h' }
/* "1:30" → 90 s, "2" oder "2,5" → Minuten */
function parseDur(v) { v = String(v || '').trim().replace(',', '.'); if (!v) return 0; const m = v.match(/^(\d+):(\d{1,2})$/); if (m) return +m[1] * 60 + +m[2]; const s = v.match(/^(\d+(?:\.\d+)?)\s*s$/i); if (s) return Math.round(+s[1]); const n = parseFloat(v); return isFinite(n) ? Math.round(n * 60) : 0 }
const durIn = s => s % 60 ? mss(s) : String(s / 60);
function cWeek(id, ws) { const we = dadd(ws, 6); const l = arr(S.cardio).filter(c => c.owner === id && c.day >= ws && c.day <= we); return { n: l.length, min: l.reduce((a, c) => a + num(c.min), 0), km: l.reduce((a, c) => a + num(c.km), 0), kcal: l.reduce((a, c) => a + num(c.kcal), 0) } }
const wsOf = t => dstr(new Date(weekStart(t)));
function cStreak() { const g = cset().goal; let n = 0, ws = wsOf(Date.now()); if (cWeek(S.me, ws).min < g) ws = dadd(ws, -7); while (cWeek(S.me, ws).min >= g && n < 200) { n++; ws = dadd(ws, -7) } return n }
function cBests() {
  const l = myC(), out = [];
  const longest = l.slice().sort((a, b) => num(b.min) - num(a.min))[0]; if (longest) out.push(['timer', durTxt(longest.min), 'Längste Einheit', ctype(longest.type)[1]]);
  const runs = l.filter(c => ['laufen', 'laufband'].includes(c.type) && num(c.km) > 0);
  const far = runs.slice().sort((a, b) => num(b.km) - num(a.km))[0]; if (far) out.push(['run', fmt(far.km, 1) + ' km', 'Längster Lauf', dayFmtS(far.day)]);
  const f5 = runs.filter(c => num(c.km) >= 5).map(c => ({ c, p: num(c.min) / num(c.km) })).sort((a, b) => a.p - b.p)[0]; if (f5) out.push(['bolt', mss(f5.p * 60) + ' /km', 'Schnellstes Tempo ab 5 km', fmt(f5.c.km, 1) + ' km · ' + dayFmtS(f5.c.day)]);
  const ski = l.filter(c => ['ski', 'snowboard', 'langlauf', 'skitour'].includes(c.type)); if (ski.length) { const sk = ski.reduce((a, c) => a + num(c.km), 0), sd = new Set(ski.map(c => c.day)).size; out.push(['ski', sd + (sd === 1 ? ' Tag' : ' Tage'), 'Auf Ski & Board', sk ? fmt(sk, 0) + ' km gesamt' : 'diese Saison & davor']) }
  let bw = 0, bwk = ''; { const ws = new Set(l.map(c => wsOf(dparse(c.day).getTime()))); for (const w of ws) { const m = cWeek(S.me, w).min; if (m > bw) { bw = m; bwk = w } } } if (bw) out.push(['calendar', durTxt(bw), 'Stärkste Woche', 'KW ' + isoWeek(dparse(bwk))]);
  const hm = l.filter(c => num(c.hm) > 0).sort((a, b) => num(b.hm) - num(a.hm))[0]; if (hm) out.push(['mountain', fmt(hm.hm, 0) + ' hm', 'Meiste Höhenmeter', ctype(hm.type)[1]]);
  return out;
}
const dayFmtS = d => dparse(d).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
function cRing(v, g, size) {
  const p = Math.min(1, g ? v / g : 0);
  return `<div class="stp-ring cr-ring" style="--sz:${size}px"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="cgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:#fb923c"/><stop offset="1" style="stop-color:var(--red)"/></linearGradient></defs><g transform="rotate(-90 50 50)"><circle class="t" cx="50" cy="50" r="42"/><circle class="p${p > 0 ? '' : ' z'}" cx="50" cy="50" r="42" pathLength="100" data-fa="cr${size}" data-prop="strokeDashoffset" data-from="100" data-to="${(100 - p * 100).toFixed(1)}" style="stroke-dashoffset:${(100 - p * 100).toFixed(1)}"/></g></svg>${ic('run')}</div>`;
}
function cRow(c) {
  const t = ctype(c.type), pc = paceTxt(c), bits = [durTxt(c.min), num(c.km) > 0 ? fmt(c.km, 1) + ' km' : '', pc, num(c.hm) > 0 ? fmt(c.hm, 0) + ' hm' : '', num(c.kcal) > 0 ? fmt(c.kcal, 0) + ' kcal' : ''].filter(Boolean);
  return `<button class="cr-row" data-act="cedit" data-id="${esc(c.id)}"><span class="cr-ic t-${t[4]}">${ic(t[4])}</span><span class="cr-t"><b>${esc(t[1])}${c.src === 'iv' ? ' <em>Intervalle</em>' : ''}${c.plan_ref ? ' <em>Plan</em>' : ''}</b><small>${esc(bits.join(' · '))}</small>${c.note ? `<small class="cr-n">${esc(c.note)}</small>` : ''}</span><span class="cr-d">${esc(dayTitle(c.day))}</span></button>`;
}
function cBars(weeks) {
  const g = cset().goal, vals = weeks.map(w => cWeek(S.me, w).min), mx = Math.max(g * 1.15, ...vals), cur = wsOf(Date.now());
  return `<div class="stp-chart cr-chart">${weeks.map((w, i) => { const v = vals[i], h = mx ? v / mx * 100 : 0; return `<div class="${w === cur ? 'td' : ''}${v >= g ? ' ok' : ''}"><div class="c"><i data-fa="cb${i}" data-prop="height" data-from="0%" data-to="${h.toFixed(1)}%" style="height:${h.toFixed(1)}%">${v ? `<em>${fmt(v, 0)}</em>` : ''}</i></div><span>${isoWeek(dparse(w))}</span></div>` }).join('')}<span class="stp-goal" style="bottom:calc(22px + ${(g / mx).toFixed(4)} * (100% - 40px))"><b>${g}</b></span></div>`;
}

/* ---------- Stoppuhr ---------- */
let CR = ls.get('gv-crun', null);
const crSave = () => ls.set('gv-crun', CR);
const crSec = () => CR ? Math.max(0, ((CR.pausedAt || Date.now()) - CR.start - (CR.pz || 0)) / 1000) : 0;
function crCard() {
  if (!CR) return '';
  const t = ctype(CR.type);
  return `<article class="card cr-live${CR.pausedAt ? ' paused' : ''}"><div class="cr-live-h"><span class="cr-ic t-${t[4]}">${ic(t[4])}</span><div><small>${CR.pausedAt ? 'Pausiert' : 'Läuft'}</small><b>${esc(t[1])}</b></div>${CR.target ? `<span class="cr-tg">Ziel ${esc(CR.target)}</span>` : ''}</div>
  <div class="cr-clock" id="crclock">${mss(crSec())}</div>
  <div class="row cr-btns"><button class="btn sec" data-act="crpause">${ic(CR.pausedAt ? 'play' : 'pause')}${CR.pausedAt ? 'Weiter' : 'Pause'}</button><button class="btn pri" data-act="crstop">${ic('check')}Fertig</button></div>
  <button class="btn ghost wide sm" data-act="crcancel">${S.arm === 'crc' ? 'Wirklich verwerfen? Nochmal tippen' : 'Verwerfen'}</button></article>`;
}
function crStart(type, extra = {}) { unlockAudio(); CR = { type, start: Date.now(), pz: 0, pausedAt: 0, ...extra }; crSave(); cWake(); if (S.view !== 'cardio') go('cardio'); else render() }

/* ---------- Intervall-Trainer ---------- */
const IVT = [
  { id: 't-ein1', name: 'Laufeinstieg 1', d: 'Für ganz neu: kurz laufen, länger gehen.', type: 'laufen', warm: 300, rounds: 8, work: 60, rest: 120, cool: 300, wl: 'Laufen', rl: 'Gehen' },
  { id: 't-ein2', name: 'Laufeinstieg 2', d: 'Laufen wird länger als Gehen.', type: 'laufen', warm: 300, rounds: 6, work: 180, rest: 60, cool: 300, wl: 'Laufen', rl: 'Gehen' },
  { id: 't-ein3', name: 'Laufeinstieg 3', d: 'Fast am Stück – fast geschafft.', type: 'laufen', warm: 300, rounds: 3, work: 480, rest: 120, cool: 300, wl: 'Laufen', rl: 'Gehen' },
  { id: 't-fahrt', name: 'Fahrtspiel', d: 'Abwechselnd zügig und locker.', type: 'laufen', warm: 600, rounds: 6, work: 120, rest: 120, cool: 600, wl: 'Schnell', rl: 'Locker' },
  { id: 't-1k', name: 'Lange Intervalle', d: 'Etwa 1-km-Stücke für 10 km und Halbmarathon.', type: 'laufen', warm: 900, rounds: 5, work: 240, rest: 120, cool: 600, wl: 'Schnell', rl: 'Traben' },
  { id: 't-sprint', name: 'Sprints 30/90', d: 'Kurz, hart, viel Pause.', type: 'laufen', warm: 600, rounds: 8, work: 30, rest: 90, cool: 300, wl: 'Sprint', rl: 'Gehen' },
  { id: 't-tempo', name: 'Tempolauf', d: '20 Minuten zügig, aber kontrolliert.', type: 'laufen', warm: 900, rounds: 1, work: 1200, rest: 0, cool: 600, wl: 'Tempo', rl: 'Locker' },
  { id: 't-gall', name: 'Langer Lauf mit Gehpausen', d: 'Marathon-Taktik: 9 min laufen, 1 min gehen.', type: 'laufen', warm: 0, rounds: 9, work: 540, rest: 60, cool: 0, wl: 'Laufen', rl: 'Gehen' },
  { id: 't-tabata', name: 'Tabata', d: '20 s Vollgas, 10 s Pause – 4 Minuten.', type: 'hiit', warm: 300, rounds: 8, work: 20, rest: 10, cool: 180, wl: 'Vollgas', rl: 'Pause' },
  { id: 't-band', name: 'Laufband-HIIT', d: '1 min schnell, 1 min gehen.', type: 'laufband', warm: 300, rounds: 10, work: 60, rest: 60, cool: 300, wl: 'Schnell', rl: 'Gehen' }];
const ivProgs = () => [...arr(cset().programs), ...IVT];
const ivFind = id => ivProgs().find(p => p.id === id) || (S.sheet && S.sheet.prog && S.sheet.prog.id === id ? S.sheet.prog : null);
function ivPhases(p) {
  const ph = []; if (num(p.warm) > 0) ph.push({ k: 'warm', l: 'Aufwärmen', s: num(p.warm) });
  for (let r = 1; r <= Math.max(1, num(p.rounds)); r++) { ph.push({ k: 'work', l: p.wl || 'Laufen', s: Math.max(5, num(p.work)), r }); if (num(p.rest) > 0 && r < Math.max(1, num(p.rounds))) ph.push({ k: 'rest', l: p.rl || 'Gehen', s: num(p.rest), r }) }
  if (num(p.cool) > 0) ph.push({ k: 'cool', l: 'Auslaufen', s: num(p.cool) });
  return ph;
}
const ivTotal = p => ivPhases(p).reduce((a, x) => a + x.s, 0);
const ivMin = x => x >= 60 && x % 60 === 0 ? x / 60 + ' min' : mss(x);
const ivDesc = p => `${num(p.warm) ? ivMin(num(p.warm)) + ' ein · ' : ''}${Math.max(1, num(p.rounds)) > 1 ? p.rounds + ' × ' : ''}${mss(p.work)} ${p.wl || 'Laufen'}${num(p.rest) && Math.max(1, num(p.rounds)) > 1 ? ' / ' + mss(p.rest) + ' ' + (p.rl || 'Gehen') : ''}${num(p.cool) ? ' · ' + ivMin(num(p.cool)) + ' aus' : ''}`;
let IV = ls.get('gv-ivrun', null), IVLAST = -1, IVCD = -1;
const ivSave = () => ls.set('gv-ivrun', IV);
const ivSec = () => IV ? Math.max(0, ((IV.pausedAt || Date.now()) - IV.start - (IV.pz || 0)) / 1000) : 0;
function ivPos() { const ph = IV.ph, t = ivSec(); let acc = 0; for (let i = 0; i < ph.length; i++) { if (t < acc + ph[i].s) return { i, left: acc + ph[i].s - t, into: t - acc, done: false }; acc += ph[i].s } return { i: ph.length - 1, left: 0, into: ph.length ? ph[ph.length - 1].s : 0, done: true } }
function say(t) { if (P.ivVoice === false || !('speechSynthesis' in window)) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = 1.05; speechSynthesis.speak(u) } catch (e) { } }
function tickTone(hi) { try { navigator.vibrate && navigator.vibrate(hi ? 400 : 60) } catch (e) { } if (!P.sound || !AC) return; try { const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = hi ? 1320 : 880; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.3, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + (hi ? .5 : .14)); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + (hi ? .55 : .16)) } catch (e) { } }
const phSay = x => x.k === 'warm' ? `Aufwärmen, ${durSay(x.s)}` : x.k === 'cool' ? `Auslaufen, ${durSay(x.s)}` : `${x.l}, ${durSay(x.s)}${x.k === 'work' && IV && IV.rounds > 1 ? `. Runde ${x.r} von ${IV.rounds}` : ''}`;
const durSay = s => s >= 60 ? (s % 60 ? `${Math.floor(s / 60)} Minuten ${s % 60} Sekunden` : (s / 60 === 1 ? 'eine Minute' : `${s / 60} Minuten`)) : `${s} Sekunden`;
function ivStart(p, extra = {}) {
  unlockAudio(); const ph = ivPhases(p);
  IV = { prog: { ...p }, ph, rounds: Math.max(1, num(p.rounds)), type: p.type || 'laufen', start: Date.now(), pz: 0, pausedAt: 0, ...extra }; ivSave(); IVLAST = 0; IVCD = -1;
  say('Los geht\'s. ' + phSay(ph[0])); tickTone(true); cWake(); openSheet({ k: 'ivrun' });
}
function ivTick() {
  if (!IV) return; const pos = ivPos(), ph = IV.ph[pos.i];
  if (pos.done) { if (!IV.fin) { IV.fin = Date.now(); ivSave(); tickTone(true); setTimeout(() => tickTone(true), 300); say('Geschafft! Starke Leistung.'); releaseCWake(); if (S.sheet && S.sheet.k === 'ivrun') renderSheet(); else if (S.view === 'cardio') render() } return }
  if (!IV.pausedAt) {
    if (IVLAST !== pos.i) { if (IVLAST >= 0) { tickTone(true); say(phSay(ph)) } IVLAST = pos.i; IVCD = -1; if (S.sheet && S.sheet.k === 'ivrun') renderSheet() }
    const cd = Math.ceil(pos.left); if (cd <= 3 && cd >= 1 && cd !== IVCD) { IVCD = cd; tickTone(false) }
  }
  const el = $('#ivclock'); if (el) el.textContent = mss(Math.ceil(pos.left));
  const ring = $('#ivring'); if (ring) ring.style.strokeDashoffset = (100 - Math.min(1, pos.into / ph.s) * 100).toFixed(2);
  const tl = $('#ivtot'); if (tl) tl.textContent = mss(Math.max(0, ivTotal(IV.prog) - ivSec()));
  const mini = $('#ivmini'); if (mini) mini.textContent = `${ph.l} · ${mss(Math.ceil(pos.left))}`;
}
function shIvRun() {
  if (!IV) return `<div class="grab"></div><h2 id="shT">Intervalle</h2><p class="muted">Kein Intervall-Training aktiv.</p>`;
  const pos = ivPos(), ph = IV.ph[pos.i], nx = IV.ph[pos.i + 1], wr = IV.ph.filter(x => x.k === 'work').length;
  if (pos.done) { const min = Math.max(1, Math.round(ivTotal(IV.prog) / 60)); return `<div class="grab"></div><div class="iv-done"><div class="sum-badge">${LOGO('', true)}</div><h2 id="shT">Geschafft!</h2><p class="muted">${esc(IV.prog.name || 'Intervalle')} · ${durTxt(min)}</p><p class="muted small">${esc(ivDesc(IV.prog))}</p>
    <button class="btn pri big" data-act="ivsave">${ic('save')}Speichern</button><button class="btn ghost wide" data-act="ivdiscard">${S.arm === 'ivd' ? 'Wirklich nicht speichern? Nochmal tippen' : 'Nicht speichern'}</button></div>` }
  return `<div class="grab"></div><div class="iv k-${ph.k}${IV.pausedAt ? ' paused' : ''}">
  <div class="iv-top"><span>${esc(IV.prog.name || 'Intervalle')}</span><span>Rest <b id="ivtot">${mss(Math.max(0, ivTotal(IV.prog) - ivSec()))}</b></span></div>
  <div class="iv-ring"><svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-90 50 50)"><circle class="t" cx="50" cy="50" r="45"/><circle class="p" id="ivring" cx="50" cy="50" r="45" pathLength="100" style="stroke-dashoffset:${(100 - Math.min(1, pos.into / ph.s) * 100).toFixed(2)}"/></g></svg>
    <div><small>${ph.k === 'work' || ph.k === 'rest' ? `Runde ${ph.r} von ${wr}` : ph.k === 'warm' ? 'Zum Start' : 'Zum Schluss'}</small><b class="iv-ph">${esc(ph.l)}</b><span class="iv-clock" id="ivclock">${mss(Math.ceil(pos.left))}</span>${IV.pausedAt ? '<em>Pausiert</em>' : ''}</div></div>
  <div class="iv-next">${nx ? `Danach: <b>${esc(nx.l)}</b> · ${mss(nx.s)}` : 'Danach: fertig!'}</div>
  <div class="iv-dots">${IV.ph.map((x, i) => `<i class="k-${x.k}${i < pos.i ? ' d' : i === pos.i ? ' c' : ''}" style="flex:${Math.max(1, Math.sqrt(x.s))}"></i>`).join('')}</div>
  <div class="iv-btns"><button class="btn icon sec big-i" data-act="ivback" aria-label="Zurück">${ic('chevl')}</button><button class="btn pri iv-pp" data-act="ivpause" aria-label="${IV.pausedAt ? 'Weiter' : 'Pause'}">${ic(IV.pausedAt ? 'play' : 'pause')}</button><button class="btn icon sec big-i" data-act="ivskip" aria-label="Nächster Abschnitt">${ic('chevr')}</button></div>
  <div class="row iv-opts"><button class="btn ghost sm" data-act="ivvoice">${ic('mic')}Ansage ${P.ivVoice === false ? 'aus' : 'an'}</button><button class="btn ghost sm" data-act="ivend">${S.arm === 'ive' ? 'Wirklich beenden?' : 'Beenden'}</button></div>
  <p class="muted small center">Lass das Display an – bei gesperrtem Handy hält das Handy die Ansagen an.</p></div>`;
}
function ivJump(d) {
  const pos = ivPos(); let tg = pos.i + d; if (d < 0 && pos.into > 3) tg = pos.i; tg = Math.max(0, Math.min(IV.ph.length, tg));
  let acc = 0; for (let i = 0; i < tg; i++) acc += IV.ph[i].s; const now = IV.pausedAt || Date.now(); IV.start = now - acc * 1000 - (IV.pz || 0);
  IVLAST = tg; IVCD = -1; ivSave(); if (IV.ph[tg]) { tickTone(true); say(phSay(IV.ph[tg])) } ivTick(); renderSheet();
}
function ivCard() { if (!IV) return ''; const pos = ivPos(); return `<button class="card cr-live iv-mini" data-act="ivopen"><span class="cr-ic t-run">${ic('timer')}</span><span><small>${IV.fin ? 'Fertig – noch speichern' : IV.pausedAt ? 'Intervalle pausiert' : 'Intervalle laufen'}</small><b id="ivmini">${IV.fin ? esc(IV.prog.name || 'Intervalle') : esc(IV.ph[pos.i].l) + ' · ' + mss(Math.ceil(pos.left))}</b></span>${ic('chevr')}</button>` }
function shIvList() {
  const own = arr(cset().programs);
  const item = p => `<div class="iv-it"><button class="iv-it-m" data-act="ivpick" data-id="${esc(p.id)}"><span class="cr-ic t-${ctype(p.type)[4]}">${ic(ctype(p.type)[4])}</span><span><b>${esc(p.name)}</b><small>${esc(ivDesc(p))} · ${durTxt(ivTotal(p) / 60)}</small>${p.d ? `<small class="cr-n">${esc(p.d)}</small>` : ''}</span></button><button class="btn icon sm ghost" data-act="ivedit" data-id="${esc(p.id)}" aria-label="Anpassen">${ic('edit')}</button></div>`;
  return `<div class="grab"></div><h2 id="shT">Intervall-Training</h2><p class="muted">Wähl eine Vorlage oder bau dir eigene Intervalle – GODVYM sagt dir mit Ton und Stimme, wann du laufen, gehen oder auslaufen sollst.</p>
  <button class="btn pri wide" style="margin-top:12px" data-act="ivedit" data-id="">${ic('plus')}Eigene Intervalle bauen</button>
  ${own.length ? `<h3 class="sh-h">Deine Intervalle</h3>${own.map(item).join('')}` : ''}
  <h3 class="sh-h">Vorlagen</h3>${IVT.map(item).join('')}`;
}
function shIvEdit() {
  const sh = S.sheet, p = sh.prog, own = arr(cset().programs).some(x => x.id === p.id);
  const lab = (n, opts, v) => `<div class="chips iv-lab">${opts.map(o => `<button type="button" class="chip${v === o ? ' sel' : ''}" data-act="ivlab" data-g="${n}" data-id="${o}">${o}</button>`).join('')}</div>`;
  return `<div class="grab"></div><h2 id="shT">${own ? 'Intervalle bearbeiten' : p.id ? 'Vorlage anpassen' : 'Eigene Intervalle'}</h2><p class="muted">Zeiten als Minuten („2“, „1,5“) oder Minuten:Sekunden („1:30“).</p>
  <form id="ivForm" autocomplete="off">
  <label for="ivN">Name</label><input id="ivN" name="name" maxlength="40" required value="${esc(own ? p.name : p.id ? p.name + ' (angepasst)' : '')}" placeholder="z. B. Dienstag-Intervalle">
  <label for="ivT">Sportart</label><select id="ivT" name="type">${CTYPES.map(t => `<option value="${t[0]}"${(p.type || 'laufen') === t[0] ? ' selected' : ''}>${esc(t[1])}</option>`).join('')}</select>
  <div class="fn-grid"><label>Aufwärmen<input name="warm" inputmode="decimal" placeholder="min" value="${p.warm ? durIn(p.warm) : ''}"></label><label>Auslaufen<input name="cool" inputmode="decimal" placeholder="min" value="${p.cool ? durIn(p.cool) : ''}"></label></div>
  <div class="fn-grid three"><label>Runden<input name="rounds" inputmode="numeric" value="${p.rounds || 6}"></label><label>Belastung<input name="work" inputmode="decimal" value="${durIn(p.work || 60)}"></label><label>Erholung<input name="rest" inputmode="decimal" value="${p.rest ? durIn(p.rest) : '0'}"></label></div>
  <span class="lbl">Belastung heißt</span>${lab('wl', ['Laufen', 'Schnell', 'Sprint', 'Tempo', 'Vollgas'], sh.wl || p.wl || 'Laufen')}
  <span class="lbl">Erholung heißt</span>${lab('rl', ['Gehen', 'Locker', 'Traben', 'Pause'], sh.rl || p.rl || 'Gehen')}
  <p class="iv-sum" id="ivSum"></p>
  <p class="err" id="ivErr"></p>
  <div class="row" style="margin-top:12px"><button type="submit" name="go" value="1" class="btn pri" style="flex:1">${ic('play')}Starten</button><button type="submit" name="go" value="0" class="btn sec" style="flex:1">${ic('save')}Speichern</button></div></form>
  ${own ? `<button class="btn wide ${S.arm === 'ivdel' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="ivdel" data-id="${esc(p.id)}">${ic('trash')}${S.arm === 'ivdel' ? 'Wirklich löschen? Nochmal tippen' : 'Löschen'}</button>` : ''}`;
}
function ivFormProg() { const f = $('#ivForm'); if (!f) return null; const fd = Object.fromEntries(new FormData(f)), sh = S.sheet || {}; return { id: sh.prog && arr(cset().programs).some(x => x.id === sh.prog.id) ? sh.prog.id : 'u-' + uuid().slice(0, 8), name: String(fd.name || '').trim().slice(0, 40), type: ctype(fd.type)[0], warm: parseDur(fd.warm), cool: parseDur(fd.cool), rounds: Math.max(1, Math.min(60, Math.round(num(fd.rounds)) || 1)), work: parseDur(fd.work), rest: parseDur(fd.rest), wl: sh.wl || (sh.prog && sh.prog.wl) || 'Laufen', rl: sh.rl || (sh.prog && sh.prog.rl) || 'Gehen' } }
function ivSumUpd() { const p = ivFormProg(), el = $('#ivSum'); if (!p || !el) return; el.innerHTML = p.work > 0 ? `${ic('timer')}Gesamt ${durTxt(ivTotal(p) / 60)} · ${esc(ivDesc(p))}` : '' }

/* ---------- Lauf-Plan ---------- */
const PGOAL = { '5': ['5 km', 5, 8], '10': ['10 km', 10, 10], 'hm': ['Halbmarathon', 21.1, 12], 'm': ['Marathon', 42.2, 16] };
const lerp = (a, b, f) => a + (b - a) * f;
function mkPlan(goal, lvl, runs, nW, race) {
  const G = { '5': { lo: [20, 50], ez: [20, 35], km: 0, ivw: [120, 180] }, '10': { lo: [35, 80], ez: [25, 45], km: 0, ivw: [180, 240] }, 'hm': { lo: [8, 18], ez: [30, 50], km: 1, ivw: [240, 360] }, 'm': { lo: [12, 32], ez: [35, 60], km: 1, ivw: [300, 480] } }[goal];
  const adv = lvl === 'f', peak = Math.max(2, nW - 4), weeks = [];
  for (let w = 0; w < nW; w++) {
    const last = w === nW - 1, taper = !last && w >= nW - 3, rec = !taper && !last && (w + 1) % 4 === 0;
    const f = taper ? (w === nW - 3 ? .7 : .5) : Math.min(1, w / peak), m = rec ? .8 : 1;
    const loRaw = lerp(G.lo[0] * (adv ? 1.25 : 1), G.lo[1], f) * m, lo = G.km ? Math.round(loRaw) : Math.round(loRaw / 5) * 5, ez = Math.round(lerp(G.ez[0] * (adv ? 1.2 : 1), G.ez[1], f) * m / 5) * 5;
    const S2 = [];
    if (last) { for (let k = 0; k < runs - 1; k++) S2.push({ k: 'easy', t: 'Locker laufen', min: k ? 20 : 25, sub: 'ganz ruhig, Beine locker halten' }); S2.push({ k: 'race', t: 'Wettkampf', km: PGOAL[goal][1], sub: race ? 'am ' + dparse(race).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }) : 'dein großer Tag' }) }
    else {
      const newb = goal === '5' && !adv && w < 4;
      S2.push({ k: 'easy', t: 'Locker laufen', min: ez, sub: newb ? 'ganz ruhig – Gehpausen sind erlaubt' : 'so langsam, dass du dich unterhalten kannst' });
      let iv;
      if (newb) iv = { ...[IVT[0], IVT[1], { ...IVT[1], rounds: 5, work: 240 }, IVT[2]][w] };
      else { const rounds = (goal === 'm' ? 4 : 5) + Math.min(3, Math.floor(w / 3)) - (taper ? 2 : 0) - (rec ? 1 : 0), work = Math.round(lerp(G.ivw[0], G.ivw[1], Math.min(1, f)) / 30) * 30; iv = { type: 'laufen', warm: 600, rounds, work, rest: 120, cool: 600, wl: 'Schnell', rl: 'Traben' } }
      iv = { ...iv, id: 'p-' + w + '-iv', name: 'Intervalle · Woche ' + (w + 1), d: '' };
      S2.push({ k: 'iv', t: 'Intervalle', prog: iv, sub: ivDesc(iv) });
      if (runs >= 4 && newb) S2.push({ k: 'easy', t: 'Locker laufen', min: Math.max(15, ez - 5), sub: 'ganz ruhig – Gehpausen sind erlaubt' });
      else if (runs >= 4) { const tm = Math.round(lerp(goal === 'hm' || goal === 'm' ? 15 : 10, goal === 'm' ? 40 : goal === 'hm' ? 30 : 20, f) * m / 5) * 5, tp = { id: 'p-' + w + '-tp', name: 'Tempolauf · Woche ' + (w + 1), type: 'laufen', warm: 600, rounds: 1, work: tm * 60, rest: 0, cool: 600, wl: 'Tempo', rl: 'Locker' }; S2.push({ k: 'tempo', t: 'Tempolauf', prog: tp, sub: tm + ' min zügig – angestrengt, aber gleichmäßig' }) }
      S2.push(G.km ? { k: 'long', t: 'Langer Lauf', km: lo, sub: 'ruhig – Tempo ist hier egal, nur ankommen' } : { k: 'long', t: 'Langer Lauf', min: lo, sub: 'ruhig – Tempo ist hier egal' });
    }
    weeks.push({ n: w + 1, note: last ? 'Wettkampfwoche' : taper ? 'Weniger Umfang – frisch werden' : rec ? 'Erholungswoche' : '', s: S2 });
  }
  return weeks;
}
const planWeekIdx = pl => Math.floor((dparse(wsOf(Date.now())) - dparse(pl.start)) / (7 * DAY));
const planDone = ref => myC().some(c => c.plan_ref === ref);
const psTxt = s => s.km ? fmt(s.km, 1) + ' km' : s.min ? s.min + ' min' : s.prog ? durTxt(ivTotal(s.prog) / 60) : '';
const PSI = { easy: 'run', iv: 'timer', tempo: 'bolt', long: 'mountain', race: 'trophy' };
function planCardC() {
  const pl = cset().plan;
  if (!pl) return `<article class="card cr-plan-p" data-act="cplannew" role="button" tabindex="0"><span class="cr-ic t-run">${ic('trophy')}</span><div><h3>Lauf-Plan erstellen</h3><p class="muted small">Von 5 km bis Marathon: GODVYM plant deine Wochen mit lockeren Läufen, Intervallen und langem Lauf – inklusive Aufwärmen und Auslaufen.</p></div>${ic('chevr')}</article>`;
  const wi = planWeekIdx(pl), wk = pl.weeks[Math.max(0, Math.min(pl.weeks.length - 1, wi))], over = wi >= pl.weeks.length, done = wk.s.filter((s, i) => planDone(pl.id + ':' + wk.n + ':' + i)).length;
  return `<div class="sec-h"><h3>Lauf-Plan · ${esc(PGOAL[pl.goal][0])}</h3><button class="lnk" data-act="cplanview">Ganzer Plan</button></div>
  <article class="card cr-plan">${over ? `<p class="muted">Dein Plan ist vorbei – wie lief's? Leg einen neuen an, wenn du weitermachen willst.</p><button class="btn sec wide" data-act="cplannew">${ic('plus')}Neuer Plan</button>` : `
    <div class="cr-plan-h"><b>Woche ${wk.n} von ${pl.weeks.length}</b>${wk.note ? `<span>${esc(wk.note)}</span>` : ''}<small>${done}/${wk.s.length} erledigt</small></div>
    <div class="cr-plan-bar"><i style="width:${((wk.n - 1 + done / wk.s.length) / pl.weeks.length * 100).toFixed(1)}%"></i></div>
    ${wk.s.map((s, i) => { const ref = pl.id + ':' + wk.n + ':' + i, ok = planDone(ref); return `<button class="cr-ps${ok ? ' ok' : ''}" data-act="cpsess" data-id="${esc(ref)}"><span class="cr-ps-c">${ok ? ic('check') : ic(PSI[s.k])}</span><span><b>${esc(s.t)} · ${esc(psTxt(s))}</b><small>${esc(s.sub)}</small></span>${ic('chevr')}</button>` }).join('')}`}
  </article>`;
}
function planSess(ref) { const pl = cset().plan; if (!pl) return null; const [, w, i] = String(ref).split(':'); const wk = pl.weeks.find(x => x.n === +w); return wk && wk.s[+i] ? { pl, wk, s: wk.s[+i], ref } : null }
function shPSess() {
  const x = planSess(S.sheet.ref); if (!x) return `<div class="grab"></div><p class="muted">Nicht gefunden.</p>`;
  const { s, wk, ref } = x, ok = planDone(ref);
  return `<div class="grab"></div><div class="cr-psh"><span class="cr-ic t-run">${ic(PSI[s.k])}</span><div><small class="muted">Woche ${wk.n}</small><h2 id="shT">${esc(s.t)}</h2></div></div>
  <p class="cr-pst">${esc(psTxt(s))}</p><p class="muted">${esc(s.sub)}</p>
  ${s.prog ? `<div class="note">${ic('timer')}<p>${esc(ivDesc(s.prog))}. Der Intervall-Trainer sagt dir jede Phase an.</p></div>` : ''}
  ${ok ? `<p class="stp-ok">${ic('check')}Erledigt – stark!</p>` : ''}
  ${s.prog ? `<button class="btn pri big" data-act="cpsgo" data-id="${esc(ref)}">${ic('play')}Mit Intervall-Trainer starten</button>` : `<button class="btn pri big" data-act="cpsgo" data-id="${esc(ref)}">${ic('play')}Stoppuhr starten</button>`}
  <button class="btn sec wide" style="margin-top:8px" data-act="cpslog" data-id="${esc(ref)}">${ic('edit')}${ok ? 'Noch eine Einheit eintragen' : 'Nachtragen'}</button>`;
}
function shPlanNew() {
  const sh = S.sheet, g = sh.goal || '10', lvl = sh.lvl || 'e', runs = sh.runs || 3;
  const nW = sh.race ? Math.max(6, Math.min(24, Math.ceil((dparse(sh.race) - dparse(wsOf(Date.now()))) / (7 * DAY)))) : (sh.weeks || PGOAL[g][2]);
  return `<div class="grab"></div><h2 id="shT">Lauf-Plan</h2><p class="muted">GODVYM baut dir einen Plan, der langsam steigert, jede vierte Woche etwas Erholung einbaut und vor dem Wettkampf den Umfang zurückfährt.</p>
  <span class="lbl">Ziel</span><div class="seg">${Object.entries(PGOAL).map(([k, v]) => `<button data-act="cpn" data-g="goal" data-id="${k}" aria-pressed="${g === k}">${v[0] === 'Halbmarathon' ? 'Halbm.' : v[0]}</button>`).join('')}</div>
  <span class="lbl">Erfahrung</span><div class="seg">${[['e', 'Einsteiger'], ['f', 'Fortgeschritten']].map(([k, l]) => `<button data-act="cpn" data-g="lvl" data-id="${k}" aria-pressed="${lvl === k}">${l}</button>`).join('')}</div>
  <span class="lbl">Läufe pro Woche</span><div class="seg">${[3, 4].map(k => `<button data-act="cpn" data-g="runs" data-id="${k}" aria-pressed="${runs === k}">${k}×</button>`).join('')}</div>
  <label for="cpRace">Wettkampf-Datum <small>(optional)</small></label><input id="cpRace" type="date" value="${esc(sh.race || '')}" min="${dadd(todayStr(), 35)}">
  ${sh.race ? '' : `<span class="lbl">Dauer</span><div class="seg mini">${[8, 10, 12, 16, 20].map(k => `<button data-act="cpn" data-g="weeks" data-id="${k}" aria-pressed="${nW === k}">${k} Wo.</button>`).join('')}</div>`}
  <div class="note" style="margin-top:14px">${ic('info')}<p><b>${nW} Wochen</b> · ${runs} Läufe pro Woche · Start diese Woche${g === 'm' && lvl === 'e' && nW < 16 ? '. Für den ersten Marathon sind 16 Wochen oder mehr besser.' : ''}${g === '5' && lvl === 'e' ? '. Die ersten Wochen laufen mit Gehpausen.' : ''}</p></div>
  ${cset().plan ? '<p class="muted small">Dein bisheriger Plan wird ersetzt. Eingetragene Läufe bleiben.</p>' : ''}
  <button class="btn pri big" style="margin-top:12px" data-act="cplanmake">${ic('check')}Plan erstellen</button>`;
}
function shPlanView() {
  const pl = cset().plan; if (!pl) return '';
  const wi = planWeekIdx(pl);
  return `<div class="grab"></div><h2 id="shT">${esc(PGOAL[pl.goal][0])}-Plan</h2><p class="muted">${pl.weeks.length} Wochen · ${pl.runs} Läufe pro Woche · ${pl.lvl === 'f' ? 'Fortgeschritten' : 'Einsteiger'}${pl.race ? ' · Wettkampf am ' + dparse(pl.race).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</p>
  ${pl.weeks.map(wk => `<div class="cr-pw${wk.n - 1 === wi ? ' cur' : wk.n - 1 < wi ? ' past' : ''}"><div class="cr-pw-h"><b>Woche ${wk.n}</b><small>${esc(dparse(dadd(pl.start, (wk.n - 1) * 7)).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }))}${wk.note ? ' · ' + esc(wk.note) : ''}</small></div>
    ${wk.s.map((s, i) => { const ref = pl.id + ':' + wk.n + ':' + i; return `<button class="cr-pwl${planDone(ref) ? ' ok' : ''}" data-act="cpsess" data-id="${esc(ref)}">${planDone(ref) ? ic('check') : ic(PSI[s.k])}<span>${esc(s.t)}</span><b>${esc(psTxt(s))}</b></button>` }).join('')}</div>`).join('')}
  <button class="btn wide ${S.arm === 'cplandel' ? 'danger' : 'ghost'}" style="margin-top:12px" data-act="cplandel">${S.arm === 'cplandel' ? 'Plan wirklich beenden? Nochmal tippen' : 'Plan beenden'}</button>`;
}

/* ---------- Ansicht ---------- */
function vCardio() {
  const cs = cset(), g = cs.goal, ws = wsOf(Date.now()), w = cWeek(S.me, ws), st = cStreak(), l = myC();
  const weeks = Array.from({ length: 8 }, (_, i) => dadd(ws, (i - 7) * 7)), bests = cBests(), show = S.cAll ? l.slice(0, 60) : l.slice(0, 8);
  return `${banners()}
  <div class="fd-head"><div><p class="muted">Cardio</p><h1>Diese Woche</h1></div><button class="btn icon sec" data-act="cgoal" aria-label="Wochenziel">${ic('target')}</button></div>
  ${crCard()}${ivCard()}
  <article class="card cr-week" data-act="cgoal" role="button" tabindex="0" aria-label="Wochenziel ändern">
    ${cRing(w.min, g, 108)}
    <div class="cr-week-m"><b data-count="${Math.round(w.min)}">${fmt(w.min, 0)}</b><span>von ${g} min</span><small>${w.min >= g ? `<em>${ic('check')}Wochenziel geschafft</em>` : `noch ${fmt(g - w.min, 0)} min`}</small></div>
  </article>
  <div class="stp-kpi cr-kpi"><div><b>${w.n}</b><span>${w.n === 1 ? 'Einheit' : 'Einheiten'}</span></div><div><b>${fmt(w.km, 1)}</b><span>km</span></div><div><b>${fmt(w.kcal, 0)}</b><span>kcal</span></div><div><b>${st}</b><span>${st === 1 ? 'Woche' : 'Wochen'} im Ziel</span></div></div>
  <div class="cr-acts"><button class="btn pri" data-act="cnew">${ic('plus')}Eintragen</button><button class="btn sec" data-act="crpick">${ic('timer')}Stoppuhr</button><button class="btn sec" data-act="ivlist">${ic('bolt')}Intervalle</button></div>
  ${S.cPick ? `<div class="card cr-pick"><p class="muted small">Was machst du?</p><div class="cr-types">${CTYPES.map(t => `<button class="cr-type" data-act="crgo" data-id="${t[0]}"><span class="cr-ic t-${t[4]}">${ic(t[4])}</span>${esc(t[1])}</button>`).join('')}</div></div>` : ''}
  ${planCardC()}
  <div class="sec-h"><h3>Minuten pro Woche</h3><small class="muted">letzte 8 Wochen</small></div>
  <div class="card">${cBars(weeks)}</div>
  ${bests.length ? `<div class="sec-h"><h3>Bestwerte</h3></div><div class="cr-bests">${bests.map(b => `<div class="card cr-best"><span class="cr-ic t-${b[0]}">${ic(b[0])}</span><b>${esc(b[1])}</b><span>${esc(b[2])}</span><small>${esc(b[3])}</small></div>`).join('')}</div>` : ''}
  <div class="sec-h"><h3>Verlauf</h3></div>
  ${l.length ? `<div class="card cr-list">${show.map(cRow).join('')}${l.length > 8 ? `<button class="btn ghost wide sm" data-act="call">${S.cAll ? 'Weniger anzeigen' : `Alle ${Math.min(60, l.length)} anzeigen`}</button>` : ''}</div>` : `<div class="card empty">${ic('run', 'big-i')}<h3>Noch keine Einheit</h3><p class="muted">Trag deine erste Runde ein – Laufen, Rad, Skifahren oder was du sonst machst.</p></div>`}
  ${foodOn() && !cs.food ? `<div class="note">${ic('flame')}<p>Willst du die Cardio-Kalorien auf dein Ernährungsziel draufrechnen? Das schaltest du im Menü unter „Cardio“ ein.</p></div>` : ''}`;
}

/* ---------- Eintragen ---------- */
function shCNew() {
  const sh = S.sheet, e = sh.edit ? arr(S.cardio).find(x => x.id === sh.edit) : null, v = (k, d = '') => esc(e && e[k] != null ? String(e[k]).replace('.', ',') : (sh.pre && sh.pre[k] != null ? String(sh.pre[k]).replace('.', ',') : d));
  const type = sh.type || 'laufen', t = ctype(type), rpe = sh.rpe || 'm', day = sh.day || todayStr();
  return `<div class="grab"></div><h2 id="shT">${e ? 'Einheit bearbeiten' : 'Cardio eintragen'}</h2>${sh.pre && sh.pre.plan_ref ? `<p class="muted">${esc((planSess(sh.pre.plan_ref) || { s: { t: '' } }).s.t)} aus deinem Lauf-Plan</p>` : ''}
  <form id="cForm" autocomplete="off">
  <div class="cr-types sm" data-noswipe>${(sh.allT ? CTYPES.map(x => x[0]) : [...new Set([...CQUICK, type])]).map(id => { const x = ctype(id); return `<button type="button" class="cr-type${id === type ? ' sel' : ''}" data-act="ctype" data-id="${id}"><span class="cr-ic t-${x[4]}">${ic(x[4])}</span>${esc(x[1])}</button>` }).join('')}${sh.allT ? '' : `<button type="button" class="cr-type more" data-act="ctypeall">${ic('dots')}Mehr</button>`}</div>
  <div class="seg mini" style="margin-top:14px">${[[todayStr(), 'Heute'], [dadd(todayStr(), -1), 'Gestern']].map(([d, l]) => `<button type="button" data-act="cday" data-id="${d}" aria-pressed="${day === d}">${l}</button>`).join('')}<button type="button" data-act="cday" data-id="x" aria-pressed="${day !== todayStr() && day !== dadd(todayStr(), -1)}">Datum</button></div>
  ${day !== todayStr() && day !== dadd(todayStr(), -1) || sh.pickDay ? `<input type="date" name="day" value="${esc(day)}" max="${todayStr()}" style="margin-top:8px">` : `<input type="hidden" name="day" value="${esc(day)}">`}
  <div class="fn-grid"><label>Dauer<input name="min" inputmode="decimal" placeholder="Minuten" required value="${v('min')}"></label>${t[3] ? `<label>Distanz<input name="km" inputmode="decimal" placeholder="km" value="${v('km')}"></label>` : `<label>Stufe / Steigung<input name="lvl" maxlength="20" placeholder="optional" value="${v('lvl')}"></label>`}</div>
  <span class="lbl">Wie anstrengend?</span><div class="seg mini">${RPE.map(([k, l]) => `<button type="button" data-act="crpe" data-id="${k}" aria-pressed="${rpe === k}">${l}</button>`).join('')}</div>
  <p class="cr-est" id="cEst"></p>
  <details class="cr-more"${e && (e.hr || e.hm || e.kman) ? ' open' : ''}><summary>${ic('plus')}Puls, Höhenmeter, Kalorien von der Uhr</summary>
    <div class="fn-grid three"><label>Ø Puls<input name="hr" inputmode="numeric" placeholder="bpm" value="${v('hr')}"></label><label>Höhenmeter<input name="hm" inputmode="numeric" placeholder="hm" value="${v('hm')}"></label><label>Kalorien<input name="kcal" inputmode="numeric" placeholder="auto" value="${e && e.kman ? v('kcal') : ''}"></label></div></details>
  <label for="cNote">Notiz <small>(optional)</small></label><input id="cNote" name="note" maxlength="120" placeholder="${type === 'ski' || type === 'snowboard' ? 'z. B. Schladming, Pulver' : 'z. B. Runde um den See'}" value="${v('note')}">
  <p class="err" id="cErr"></p><button class="btn pri big" style="margin-top:14px">${e ? 'Speichern' : 'Eintragen'}</button></form>
  ${e ? `<button class="btn wide ${S.arm === 'cdel' ? 'danger' : 'ghost'}" style="margin-top:8px" data-act="cdel" data-id="${esc(e.id)}">${ic('trash')}${S.arm === 'cdel' ? 'Wirklich löschen? Nochmal tippen' : 'Einheit löschen'}</button>` : ''}`;
}
function cEstUpd() {
  const f = $('#cForm'), el = $('#cEst'); if (!f || !el) return; const fd = Object.fromEntries(new FormData(f)), sh = S.sheet || {}, min = num(fd.min), km = num(fd.km);
  if (!(min > 0)) { el.innerHTML = ''; return }
  const k = num(fd.kcal) > 0 ? num(fd.kcal) : cKcal(sh.type || 'laufen', min, sh.rpe || 'm'), pc = paceTxt({ type: sh.type, min, km });
  el.innerHTML = `${ic('flame')}${num(fd.kcal) > 0 ? '' : 'ca. '}${fmt(k, 0)} kcal${pc ? ' · ' + pc : ''}${num(fd.kcal) > 0 || lastBw() ? '' : ' <small>(mit 75 kg geschätzt – trag dein Gewicht unter Fortschritt ein)</small>'}`;
}
function openCNew(o = {}) { S.arm = null; openSheet({ k: 'cnew', type: o.type || (myC()[0] || {}).type || 'laufen', rpe: 'm', day: todayStr(), ...o }); requestAnimationFrame(cEstUpd) }
function shCGoal() {
  const cs = cset();
  return `<div class="grab"></div><h2 id="shT">Wochenziel</h2><p class="muted">Die WHO empfiehlt Erwachsenen mindestens 150 Minuten Bewegung mit mittlerer Anstrengung pro Woche.</p>
  <div class="seg" style="margin-top:12px">${[60, 90, 120, 150, 200, 300].map(x => `<button data-act="cgoalset" data-id="${x}" aria-pressed="${cs.goal === x}">${x}</button>`).join('')}</div>
  <p class="muted small center" style="margin-top:6px">Minuten pro Woche</p>`;
}

/* ---------- Crew & Profil ---------- */
function crewCardio(ids) {
  if (!inCrew('cardio')) return '';
  const ws = wsOf(Date.now()), mode = S.cMode === 'km' ? 'km' : 'min', vis = id => id === S.me || (prof(id) || {}).share_cardio !== false;
  const rows = ids.filter(vis).map(id => { const w = cWeek(id, ws); return { id, v: w[mode], n: w.n, has: arr(S.cardio).some(c => c.owner === id) } }).filter(r => r.has);
  if (!rows.length) return '';
  rows.sort((a, b) => b.v - a.v); const mx = Math.max(1, ...rows.map(r => r.v));
  return `<div class="sec-h"><h3>Cardio</h3><div class="seg mini"><button data-act="cmode" data-id="min" aria-pressed="${mode === 'min'}">Minuten</button><button data-act="cmode" data-id="km" aria-pressed="${mode === 'km'}">km</button></div></div>
  <div class="card lbc cr-lb">${rows.map((r, k) => `<div class="lb" data-act="member" data-id="${esc(r.id)}" role="button" tabindex="0"><span class="rk">${k === 0 && r.v > 0 ? ic('trophy') : k + 1}</span>${av(r.id, 38)}<div class="nm"><b>${esc(nameOf(r.id))}${r.id === S.me ? ' <small>(du)</small>' : ''}</b><div class="tr"><i style="width:${r.v / mx * 100}%"></i></div></div><span class="v">${fmt(r.v, mode === 'km' ? 1 : 0)}<small>${mode === 'km' ? 'km' : 'min'} · ${r.n}×</small></span></div>`).join('')}</div>`;
}
function memberCardio(id, me) {
  if (!crewSees(id, 'cardio')) return '';
  const l = arr(S.cardio).filter(c => c.owner === id).sort((a, b) => cTs(b) - cTs(a)); if (!l.length) return '';
  const w = cWeek(id, wsOf(Date.now())), last = l[0];
  return `<h3 class="sh-h">Cardio</h3><div class="mp-bw"><div><b>${fmt(w.min, 0)} min</b><small>diese Woche</small></div><div><b>${esc(ctype(last.type)[1])}</b><small>zuletzt · ${esc(dayTitle(last.day))}</small></div></div>`;
}
/* Ernährungsziel + Cardio-Kalorien des Tages (nur wenn eingeschaltet) */
function goalsDay(d) { const g = goals(); if (!cardioOn() || !cset().food) return g; const x = Math.round(myC().filter(c => c.day === d).reduce((a, c) => a + num(c.kcal), 0)); return x ? { ...g, kcal: g.kcal + x, c: g.c + Math.round(x / 4), cx: x } : g }

/* ---------- Display an lassen ---------- */
let cwl = null;
async function cWake() { if (!(CR || (IV && !IV.fin)) || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return; try { cwl = await navigator.wakeLock.request('screen') } catch (e) { } }
function releaseCWake() { try { cwl && cwl.release() } catch (e) { } cwl = null }
function cardioTick() { if (CR) { const c = $('#crclock'); if (c) c.textContent = mss(crSec()) } if (IV) ivTick() }

function seedCardio(ids, me) {
  const out = [], t = todayStr(); let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const mk = (owner, day, type, min, km, extra = {}) => ({ id: uuid(), owner, day, started_at: new Date(dparse(day).getTime() + (7 + R() * 11) * 3600e3).toISOString(), type, min, km: km || null, hm: null, kcal: cKcal(type, min, 'm'), hr: null, rpe: 'm', note: null, src: 'manual', plan_ref: null, created_at: new Date().toISOString(), ...extra });
  for (let i = 40; i >= 1; i--) {
    const d = dadd(t, -i), wd = (dparse(d).getDay() + 6) % 7;
    if (wd === 1 || wd === 4) { const m = Math.round(28 + R() * 20); out.push(mk(me, d, 'laufen', m, Math.round(m / (5.2 + R() * .9) * 10) / 10)) }
    if (wd === 6 && i < 30) out.push(mk(me, d, i < 10 ? 'ski' : 'laufen', i < 10 ? 240 : 70, i < 10 ? 38 : 12.4, i < 10 ? { note: 'Schladming – super Pisten', hm: 4200 } : { note: 'Langer Lauf an der Donau' }));
    if (wd === 2 && R() > .4) out.push(mk(me, d, 'crosstrainer', 20, null, { note: 'nach dem Training' }));
    ids.filter(x => x !== me).forEach((id, k) => { if ((i + k * 2) % (3 + k) === 0) out.push(mk(id, d, ['rad', 'laufband', 'schwimmen'][k % 3], Math.round(25 + R() * 40), k % 3 === 1 ? null : Math.round((6 + R() * 18) * 10) / 10)) });
  }
  out.push(mk(me, t, 'laufband', 25, 4.2, { src: 'iv', note: 'Laufband-HIIT' }));
  return out;
}


/* ===== Ernährungs-Wertung in der Crew (nur mit Zustimmung) ===== */
const foodShareOn = () => !!(S.profile && S.profile.share_food === true);
function demoCrewFood(D, me) {
  if (!me || !me.share_food) return [];
  const out = [], t = todayStr(), mine = {};
  for (const e of D.food || []) mine[e.day] = (mine[e.day] || 0) + num(e.kcal);
  for (const [day, k] of Object.entries(mine)) if (day >= dadd(t, -35)) out.push({ owner: me.id, day, kcal: Math.round(k) });
  let q = 5; const R = () => (q = (q * 16807) % 2147483647) / 2147483647;
  const shared = id => D.cm ? D.cm.some(a => a.user_id === me.id && D.cm.some(b => b.user_id === id && b.crew_id === a.crew_id)) : !!(me.crew_id && (D.profiles.find(q => q.id === id) || {}).crew_id === me.crew_id);
  for (const x of D.profiles.filter(x => x.id !== me.id && x.share_food && shared(x.id))) {
    const base = x.id === 'demo-lena' ? 1900 : 2900, tr = x.id === 'demo-lena' ? .92 : .7;
    for (let i = 35; i >= 0; i--) if (R() < tr) out.push({ owner: x.id, day: dadd(t, -i), kcal: Math.round((base + (R() - .5) * 700) * (i ? 1 : .6) / 10) * 10 });
  }
  return out;
}
function cfdWeek(id, ws) {
  const we = dadd(ws, 6), l = arr(S.cfd).filter(r => r.owner === id && r.day >= ws && r.day <= we && num(r.kcal) > 0), td = arr(S.cfd).find(r => r.owner === id && r.day === todayStr());
  return { today: td ? num(td.kcal) : 0, avg: l.length ? l.reduce((a, r) => a + num(r.kcal), 0) / l.length : 0, n: l.length };
}
function crewFoodCard(ids) {
  if (!inCrew('food')) return '';
  const ws = wsOf(Date.now()), mode = S.cfMode === 'avg' ? 'avg' : 'today';
  const part = ids.filter(id => id === S.me || arr(S.cfd).some(r => r.owner === id));
  const rows = part.map(id => ({ id, ...cfdWeek(id, ws) })).sort((a, b) => b[mode] - a[mode]);
  const mx = Math.max(1, ...rows.map(r => r[mode]));
  return `<div class="sec-h"><h3>Ernährung</h3><div class="seg mini">${[['today', 'Heute'], ['avg', 'Ø Woche']].map(([k, l]) => `<button data-act="cfmode" data-id="${k}" aria-pressed="${mode === k}">${l}</button>`).join('')}</div></div>
  <div class="card lbc cf-lb">${rows.map((r, k) => `<div class="lb" data-act="member" data-id="${esc(r.id)}" role="button" tabindex="0"><span class="rk">${k + 1}</span>${av(r.id, 38)}<div class="nm"><b>${esc(nameOf(r.id))}${r.id === S.me ? ' <small>(du)</small>' : ''}</b><div class="tr"><i style="width:${r[mode] / mx * 100}%"></i></div></div><span class="v">${r[mode] ? fmt(r[mode], 0) : '–'}<small>${r[mode] ? 'kcal' : ''}${mode === 'avg' && r.n ? ` · ${r.n} ${r.n === 1 ? 'Tag' : 'Tage'}` : mode === 'today' && !r.today ? 'noch nichts' : ''}</small></span></div>`).join('')}
  ${part.length < 2 ? `<p class="muted small cf-hint">Noch macht niemand außer dir mit. Die anderen schalten es im Menü unter „Ernährung“ ein.</p>` : ''}
  <p class="muted small cf-hint">${mode === 'avg' ? 'Durchschnitt pro Tag diese Woche – nur Tage, an denen etwas eingetragen wurde.' : 'Kalorien, die heute bisher eingetragen wurden.'} Was gegessen wurde, bleibt privat.</p></div>`;
}
function shFShare() {
  return `<div class="grab"></div><h2 id="shT">Ernährungs-Wertung</h2><p class="muted">Vergleich dich mit deiner Crew – aber nur, wenn du zustimmst. Die Wertung sehen nur die, die selbst mitmachen.</p>
  <div class="cf-what"><p class="cf-y">${ic('check')}<span><b>Das sieht deine Crew</b>wie viele Kalorien du pro Tag eingetragen hast – nur die Summe</span></p>
  <p class="cf-n">${ic('close')}<span><b>Das bleibt privat</b>was du isst, deine Makros und deine Ziele</span></p></div>
  <p class="muted small">Du kannst jederzeit im Menü wieder austreten. Dann verschwindest du aus der Wertung und siehst sie auch nicht mehr.</p>
  <button class="btn pri big" data-act="sharefoodyes">${ic('check')}Zustimmen & mitmachen</button>
  <button class="btn ghost wide" style="margin-top:8px" data-act="closesheet">Nicht jetzt</button>`;
}

/* ===== Sheets per Wischen nach unten schließen ===== */
(() => {
  const pn = document.getElementById('panel'); if (!pn) return;
  let y0 = null, x0 = 0, dy = 0, drag = false, t0 = 0;
  pn.addEventListener('touchstart', e => {
    y0 = null; if (!S.sheet || e.touches.length !== 1) return;
    if (e.target.closest('input,textarea,select,.chips,.livechips,.tpls,[data-noswipe],.acc-row,.colors')) return;
    if (pn.scrollTop > 2) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; dy = 0; drag = false; t0 = Date.now();
  }, { passive: true });
  pn.addEventListener('touchmove', e => {
    if (y0 == null) return; const y = e.touches[0].clientY, x = e.touches[0].clientX; dy = y - y0;
    if (!drag) { if (Math.abs(x - x0) > Math.abs(dy) + 4 || dy < -4) { y0 = null; return } if (dy > 10 && pn.scrollTop <= 0) { drag = true; pn.classList.add('drag') } else return }
    e.preventDefault(); pn.style.transform = `translateY(${Math.max(0, dy - 10)}px)`;
  }, { passive: false });
  const end = () => {
    if (y0 == null) return; y0 = null; if (!drag) return; drag = false; pn.classList.remove('drag');
    const v = dy / Math.max(1, Date.now() - t0), h = pn.offsetHeight || 600;
    if (dy > Math.min(140, h * .28) || (v > .55 && dy > 40)) { pn.style.transform = ''; const w = closeSheet(); if (w && w.k === 'sum') go('fortschritt'); else if (w && (w.k === 'ivrun' || w.k === 'cnew')) render() }
    else pn.style.transform = '';
  };
  pn.addEventListener('touchend', end); pn.addEventListener('touchcancel', end);
})();

/* ===== Rendern ===== */
const needsCrew = () => !!(S.me && S.loaded && !S.profile?.crew_id && !S.skipCrew);
function appbarUpdate() {
  if (S.me) $('#meBtn').innerHTML = av(S.me, 34);
  const s = $('#sync'), ob = outbox().length;
  s.className = 'sync' + (api && api.demo ? ' demo' : (S.offline || ob ? ' off' : ''));
  s.lastElementChild.textContent = api && api.demo ? 'Demo' : S.offline ? 'Offline' : ob ? 'Upload ausstehend' : 'Live';
}
function keepX(root, fn) {
  const xs = [...root.querySelectorAll('.chips,.livechips,.tpls')].map(c => c.scrollLeft); fn();
  root.querySelectorAll('.chips,.livechips,.tpls').forEach((c, i) => { if (xs[i]) c.scrollLeft = xs[i] });
}
function render() {
  const bare = !!S.fatal || !S.me || !S.loaded || needsCrew();
  document.body.classList.toggle('bare', bare);
  let h;
  if (S.fatal) h = `<div class="center-msg">${LOGO()}<p>${esc(S.fatal)}</p><button class="btn pri" data-act="reload">Neu laden</button></div>`;
  else if (!S.me) h = vAuth();
  else if (!S.loaded) h = vSkeleton();
  else if (needsCrew()) h = vOnboard();
  else { if (!tabOn(S.view)) { const f = firstTab(); S.view = f; if (location.hash !== '#' + f) history.replaceState(null, '', '#' + f) } CREV = S.crew ? crewEvents(crewIdsNow().filter(id => id === S.me || crewSees(id, 'train'))) : {}; BADGEV = badgeEvents(S.crew ? crewIdsNow() : [S.me]); h = ({ home: vHome, plaene: vPlans, essen: vFood, cardio: vCardio, fortschritt: vProgress, crew: vCrew })[S.view]() }
  keepX(main, () => { main.innerHTML = h });
  if (S.animate) { main.classList.remove('enter'); void main.offsetWidth; main.classList.add('enter'); S.animate = false; countUp(main) }
  else main.classList.remove('enter');
  if (S.loaded) fAnim(main);
  $$('.tabs a').forEach(a => a.getAttribute('href') === '#' + S.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  { let n = 0; $$('.tabs a').forEach(a => { const on = tabOn(a.getAttribute('href').slice(1)); a.hidden = !on; if (on) n++ }); document.body.dataset.tabs = n; document.body.classList.toggle('tabs6', n >= 6) }
  appbarUpdate();
  buildJump(); { const wh = $('.wkhead'); if (wh && scrollY > 120) wkSize(wh, true) }
  chartRO.disconnect(); ['chart', 'bwchart'].forEach(id => { const s = $('#' + id); if (s) chartRO.observe(s) }); drawCharts();
  tickClock(); tickRest(); checkPendingPlan(); checkNews();
}

/* ===== Diagramme ===== */
function exSeries(n) { const k = xk(n); return mine().slice().reverse().map(w => { const e = arr(w.exercises).find(x => xk(x.n) === k), b = e ? bestOf(e) : 0; return b ? { t: ts(w), v: b } : null }).filter(Boolean) }
function drawLine(svg, pts, unit, small) {
  const Wd = svg.clientWidth, H = svg.clientHeight; if (!Wd || !H) return;
  if (!pts.length) { svg.innerHTML = `<text class="ax" x="${Wd / 2}" y="${H / 2}" text-anchor="middle">Noch keine Sätze mit Gewicht</text>`; return }
  const L = small ? 6 : 40, R = small ? 8 : 14, T = small ? 10 : 24, B = small ? 8 : 26, vs = pts.map(p => p.v);
  let lo = Math.min(...vs), hi = Math.max(...vs); if (hi - lo < (small ? 2 : 6)) { const m = (hi + lo) / 2, h = small ? 1 : 3; lo = m - h; hi = m + h }
  const pad = (hi - lo) * .15; lo -= pad; hi += pad; if (!small) lo = Math.max(0, lo);
  const x = i => pts.length === 1 ? L + (Wd - L - R) / 2 : L + i * (Wd - L - R) / (pts.length - 1), y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
  const gid = 'g-' + svg.id, line = pts.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join('');
  let g = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--red);stop-opacity:.35"/><stop offset="1" style="stop-color:var(--red);stop-opacity:0"/></linearGradient></defs>`;
  if (!small) for (let k = 0; k <= 3; k++) { const v = lo + (hi - lo) * k / 3; g += `<line class="gl" x1="${L}" x2="${Wd - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(Math.round(v), 0)}</text>` }
  if (pts.length > 1) g += `<path d="${line}L${x(pts.length - 1).toFixed(1)} ${H - B}L${x(0).toFixed(1)} ${H - B}Z" fill="url(#${gid})"/>`;
  g += `<path class="ln" d="${line}" pathLength="100"/>`;
  const lp = pts[pts.length - 1];
  if (!small && pts.length <= 30) g += pts.slice(0, -1).map((p, i) => `<circle class="dt" cx="${x(i)}" cy="${y(p.v)}" r="3"/>`).join('');
  g += `<circle class="dt last" cx="${x(pts.length - 1)}" cy="${y(lp.v)}" r="5.5"/>`;
  if (!small) {
    const dl = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' });
    g += `<text class="lab" x="${Math.min(x(pts.length - 1), Wd - R)}" y="${y(lp.v) - 13}" text-anchor="end">${fmt(lp.v)} ${unit}</text>`;
    g += `<text class="ax" x="${x(0)}" y="${H - 6}" text-anchor="${pts.length === 1 ? 'middle' : 'start'}">${esc(dl(pts[0].t))}</text>`;
    if (pts.length > 1) g += `<text class="ax" x="${x(pts.length - 1)}" y="${H - 6}" text-anchor="end">${esc(dl(lp.t))}</text>`;
  }
  svg.innerHTML = g;
}
function drawCharts() {
  const a = $('#chart'); if (a) drawLine(a, exSeries(S.exSel), 'kg');
  const b = $('#bwchart'); if (b) drawLine(b, S.bw.slice().sort((p, q) => p.day < q.day ? -1 : 1).map(e => ({ t: Date.parse(e.day), v: num(e.kg) })), 'kg', true);
}
const chartRO = new ResizeObserver(() => drawCharts());

/* ===== Routing ===== */
const VIEWS = ['home', 'plaene', 'essen', 'cardio', 'fortschritt', 'crew'];
function route() {
  const h = location.hash.slice(1), pv = S.view, tn = S.tabNav; S.tabNav = false; S.scr = S.scr || {}; if (pv) S.scr[pv] = scrollY;
  S.view = VIEWS.includes(h) ? h : 'home'; if (S.view === 'essen' && pv !== 'essen') S.fday = ''; S.arm = null; S.animate = true; render();
  scrollTo({ top: tn && S.view !== pv && !(S.view === 'home' && W) ? S.scr[S.view] || 0 : 0 });
}
/* Tab-Leiste: aktiver Tab nochmal antippen = nach oben; Tab-Wechsel merkt sich die Scroll-Position */
{ const tb = document.querySelector('.tabs'); if (tb) tb.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; if (a.getAttribute('href').slice(1) === S.view) { e.preventDefault(); scrollTo({ top: 0, behavior: RM.matches ? 'auto' : 'smooth' }) } else S.tabNav = true }) }
/* Schnellnavigation (Crew, Fortschritt) und kompakte Trainings-Kopfzeile */
const JUMP = { crew: '#main > .sec-h > h3', fortschritt: '#main > .card > .card-h > h3' };
function buildJump() {
  const sel = JUMP[S.view], main = $('#main'); if (!sel || !main || W && S.view === 'home') return;
  const hs = $$(sel).filter(h => h.textContent.trim()); if (hs.length < 4) return;
  const items = hs.map((h, k) => { const box = h.closest('.sec-h, .card'); if (!box.id) box.id = 'jmp-' + k; box.classList.add('jmp-t'); return [box.id, h.textContent.trim().replace(/\s+/g, ' ')] });
  const bar = document.createElement('nav'); bar.id = 'jumpbar'; bar.className = 'jumpbar'; bar.setAttribute('aria-label', 'Abschnitte');
  bar.innerHTML = items.map(([id, l]) => `<button type="button" data-act="jump" data-id="${esc(id)}">${esc(l)}</button>`).join('');
  const t = main.querySelector(':scope > h1.vt, :scope > .vh'); t ? t.after(bar) : main.prepend(bar);
  jumpSpy(true);
}
const topOff = () => { const a = $('.appbar'), j = $('#jumpbar'); return (a ? a.offsetHeight : 58) + (j ? j.offsetHeight : 0) + 10 };
function jumpSpy(force) {
  const bar = $('#jumpbar'); if (!bar) return;
  const ts = $$('#main .jmp-t'), lim = topOff() + 30; let cur = null;
  for (const t of ts) if (t.getBoundingClientRect().top <= lim) cur = t.id;
  if (scrollY < 40) cur = null;
  if (!force && bar.dataset.cur === String(cur)) return; bar.dataset.cur = String(cur);
  $$('button', bar).forEach(b => { const on = b.dataset.id === cur; b.classList.toggle('on', on); if (on) bar.scrollTo({ left: b.offsetLeft - 16, behavior: RM.matches ? 'auto' : 'smooth' }) });
}
/* Die Kopfzeile im Training wird beim Runterscrollen kleiner. Ihr Platz im Layout bleibt dabei gleich
   (Ausgleich über den Abstand darunter), sonst springt die Seite beim Umschalten. Das Springen hat beim
   schnellen Scrollen auf dem Handy die untere Leiste verrutschen lassen. */
const wkFoot = h => h.offsetHeight + (parseFloat(h.style.marginBottom) || 10);
function wkSize(h, mini) {
  const base = mini ? wkFoot(h) : +h.dataset.base || wkFoot(h);
  if (mini) h.dataset.base = base;
  h.classList.toggle('mini', mini);
  const mb = base - h.offsetHeight; h.style.marginBottom = mini || mb > 10 ? Math.max(10, mb) + 'px' : '';
}
function wkMini() { const h = $('.wkhead'); if (!h) return; const m = h.classList.contains('mini'); if (!m && scrollY > 120) wkSize(h, true); else if (m && scrollY < 40) wkSize(h, false) }
{ let tk = false; addEventListener('scroll', () => { if (tk) return; tk = true; requestAnimationFrame(() => { tk = false; jumpSpy(); wkMini() }) }, { passive: true }) }
addEventListener('hashchange', route);
function go(v) { if (location.hash === '#' + v) { S.animate = true; render(); scrollTo({ top: 0 }) } else location.hash = '#' + v }

/* ===== Training-Aktionen ===== */
const saveDraft = () => { ls.set('gv-draft', W); liveSync() };
function restAfter(i, j) {
  const e = W.ex[i], s = e.sets[j]; if (s.w) return false;
  const nx = e.sets[j + 1]; if (nx && nx.d && !nx.done) return false;
  if (e.ss && W.ex[i + 1]) return false;
  return true;
}
function ssNext(i) { const e = W.ex[i]; if (e && e.ss && W.ex[i + 1]) setTimeout(() => { const c = $(`.exc[data-ex="${i + 1}"]`); c && c.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' }) }, 350) }
/* Satzanzahl fürs nächste Mal: was im Plan stand (ps), plus im Training hinzugefügte (ad), minus entfernte (rm).
   Ein Satz, der zum Aufwärm- oder Dropsatz gemacht wird, ändert den Plan nicht. */
const pCnt = e => e.ps == null ? (e.sets.filter(s => !s.w && !s.d).length || e.sets.length) : Math.max(1, e.ps + e.sets.filter(s => s.ad && !s.w && !s.d).length - (e.rm || 0));
function planDay() {
  if (!W || !W.plan_id) return null;
  const p = S.plans.find(x => x.id === W.plan_id && x.owner === S.me); if (!p) return null;
  const ds = arr(p.days); let di = W.day_idx;
  if (!ds[di] || (W.day_name && ds[di].name !== W.day_name)) di = ds.findIndex(x => x && x.name === W.day_name);
  return di >= 0 && ds[di] ? { p, di, d: ds[di] } : null;
}
function planDiff() {
  const pdy = planDay(); if (!pdy) return null; const { p, di, d } = pdy;
  const cur = W.ex.map(e => ({ n: e.n, s: String(pCnt(e)), ss: !!e.ss }));
  const oex = arr(d.ex).filter(x => x && x.n), old = oex.map(x => ({ n: x.n, s: String(num(x.s) || 3), ss: !!x.ss }));
  if (cur.length === old.length && cur.every((c, k) => low(c.n) === low(old[k].n) && c.s === old[k].s && c.ss === old[k].ss)) return null;
  const used = new Set(), mt = cur.map(c => { const m = old.findIndex((x, q) => !used.has(q) && low(x.n) === low(c.n)); if (m >= 0) used.add(m); return m });
  const ex = cur.map((c, k) => { const o = oex[mt[k]], o2 = { ...(o || {}), n: c.n, s: o && old[mt[k]].s === c.s ? o.s : c.s, r: String((o && o.r) || W.ex[k].tr || ''), kg: String((o && o.kg) || '') }; delete o2.ss; if (c.ss && k < cur.length - 1) o2.ss = true; return o2 });
  const ch = [];
  old.forEach((o, q) => { if (!used.has(q)) ch.push(`${o.n} raus`) });
  cur.forEach((c, k) => { const o = old[mt[k]]; if (!o) ch.push(`${c.n} neu (${c.s} ${c.s === '1' ? 'Satz' : 'Sätze'})`); else if (o.s !== c.s) ch.push(`${c.n}: ${c.s} statt ${o.s} Sätze`) });
  if (!ch.length) ch.push('Reihenfolge oder Supersätze geändert');
  return { pid: p.id, di, day: d.name, ex, old: JSON.parse(JSON.stringify(arr(d.ex))), ch };
}
async function savePlanDiff(pd, back) {
  const p = JSON.parse(JSON.stringify(S.plans.find(x => x.id === pd.pid) || null)); if (!p) throw new Error('Plan nicht gefunden');
  const day = arr(p.days)[pd.di]; if (!day || day.name !== pd.day) throw new Error('Der Trainingstag wurde inzwischen umbenannt oder verschoben.');
  day.ex = back ? pd.old : pd.ex;
  await api.savePlan({ id: p.id, owner: p.owner, name: p.name, note: p.note || null, days: p.days, updated_at: new Date().toISOString() });
  const sp = S.plans.find(x => x.id === p.id); if (sp) sp.days = p.days;
}
function mkEx(n, count, tr, kg0) {
  const sg = suggest(n, tr), l = lastSets(n), wl_ = l ? work(l) : [];
  const sets = Array.from({ length: Math.max(1, Math.min(12, count)) }, (_, k) => { const p = wl_[Math.min(k, wl_.length - 1)]; return { kg: String((sg ? sg.kg : (p && num(p.kg))) || kg0 || ''), r: '', tr: String(sg ? sg.r : (range(tr)[0] || (p && num(p.r)) || '')), w: false, done: false } });
  return { n: String(n), tr: String(tr || ''), c: false, sg, sets, ps: sets.length };
}
function startFrom(p, i) {
  const d = arr(p.days)[i]; if (!d) return; unlockAudio();
  W = { id: uuid(), title: d.name, plan_id: p.id, plan_name: p.name, day_name: d.name, day_idx: i, start: Date.now(), note: '', ex: arr(d.ex).filter(x => x && x.n).map(x => { const e = mkEx(x.n, num(x.s) || 3, x.r, x.kg); e.ps = num(x.s) || 3; if (x.ss) e.ss = true; return e }) };
  saveDraft(); wake(); go('home');
}
function tick(i, j) {
  const e = W.ex[i], s = e && e.sets[j]; if (!s) return; unlockAudio();
  if (!s.done && !P.reps && !s.w) { openSheet({ k: 'reps', i, j }); return }
  if (!s.done) {
    if (!s.r) { const pv = (lastSets(e.n) || [])[j]; s.r = String(num(s.tr) || (pv && num(pv.r)) || '') }
    if (!s.kg && j > 0) s.kg = e.sets[j - 1].kg;
    if (P.autoRest && restAfter(i, j)) restStart();
    try { navigator.vibrate && navigator.vibrate(12) } catch (_) { }
    ssNext(i);
  }
  s.done = !s.done; saveDraft();
  if (!P.reps && !s.w) { render(); updTotals(); return }
  const row = $(`.sr[data-i="${i}"][data-j="${j}"]`);
  if (row) {
    row.classList.toggle('done', s.done);
    const ki = row.querySelector('[data-f="kg"]'), ri = row.querySelector('[data-f="r"]'); if (ki) ki.value = s.kg; if (ri) ri.value = s.r;
    const b = row.querySelector('.chk'); b.setAttribute('aria-pressed', s.done); b.classList.remove('pop'); void b.offsetWidth; if (s.done) b.classList.add('pop');
  }
  updEx(i); updTotals();
  if (s.done && handled(e.sets)) setTimeout(() => { if (W && W.ex[i] === e && handled(e.sets) && !isTyping()) { e.c = true; saveDraft(); render() } }, 900);
}
function updEx(i) {
  const e = W.ex[i], card = $(`.exc[data-ex="${i}"]`); if (!card) return;
  const d = e.sets.filter(s => s.done).length, t = actv(e.sets).length, sk = e.sets.length - t, fin = handled(e.sets);
  card.classList.toggle('fin', fin);
  const rp = card.querySelector('.rp'); rp.style.strokeDashoffset = String(100 - (t ? d / t * 100 : 0)); rp.style.opacity = d ? 1 : 0;
  card.querySelector('.ring b').innerHTML = fin ? ic(d ? 'check' : 'skip') : d;
  card.querySelector('.cnt').textContent = `${d} von ${t} Sätzen${sk ? ` · ${sk} übersprungen` : ''}`;
}
function wMap() { const plan = mPlan(W.ex.map(e => ({ n: e.n, s: e.sets.filter(x => !x.w).length }))), done = mLoad(W.ex.map(e => ({ n: e.n, sets: e.sets.filter(x => x.done) }))); return bodyMap(done, { plan, cap: Math.max(...Object.values(plan), 1), id: 'wm', when: 'heute' }) }
function updTotals() {
  const wm = $('#wmap'); if (wm && W) wm.innerHTML = wMap();
  const all = W.ex.flatMap(e => actv(e.sets)), dn = all.filter(s => s.done).length;
  const a = $('#wdone'); if (a) a.textContent = dn; const al = $('#wall'); if (al) al.textContent = all.length;
  const b = $('#wprog'); if (b) b.style.width = (all.length ? dn / all.length * 100 : 0) + '%';
  const v = $('#wvol'); if (v) v.textContent = fmt(liveVol() / 1000, 2);
}
function saveReps(r) {
  const { i, j, edit } = S.sheet || {}, e = W && W.ex[i], s = e && e.sets[j]; if (!s) return;
  s.r = String(Math.max(0, Math.round(r)));
  if (!edit) { if (!s.kg && j > 0) s.kg = e.sets[j - 1].kg; s.done = true; if (P.autoRest && restAfter(i, j)) restStart(); try { navigator.vibrate && navigator.vibrate(12) } catch (_) { } ssNext(i) }
  saveDraft(); closeSheet(); render();
  const b = $(`.sr[data-i="${i}"][data-j="${j}"] .chk`); if (b) b.classList.add('pop');
  repsFeedback(e, j, s);
  if (!edit && handled(e.sets)) setTimeout(() => { if (W && W.ex[i] === e && handled(e.sets) && !isTyping()) { e.c = true; saveDraft(); render() } }, 1100);
}
function repsFeedback(e, j, s) {
  const pv = (lastSets(e.n) || [])[j]; if (!pv || s.w || !num(pv.r)) return;
  const dk = Math.round((num(s.kg) - num(pv.kg)) * 100) / 100, dr = num(s.r) - num(pv.r);
  if (dk > 0) toast(`${fmt(dk)} kg mehr als letztes Mal – stark!`);
  else if (dk === 0 && dr > 0) toast(`+${dr} ${dr === 1 ? 'Wiederholung' : 'Wiederholungen'} mehr als letztes Mal – stark!`);
  else if (dk === 0 && dr === 0) toast('Genauso viele wie letztes Mal.');
  else if (dk === 0) toast(`${-dr} weniger als letztes Mal – dranbleiben.`);
}
function cancelW() { W = null; S.arm = null; ls.set('gv-draft', null); restStop(); releaseWake(); liveClear(); S.animate = true; render() }
async function finish() {
  const exs = W.ex.map(e => { const o = { n: e.n, sets: e.sets.filter(s => s.done).map(s => { const o = { kg: num(s.kg), r: num(s.r) }; if (s.w) o.w = true; if (s.d) o.d = true; return o }) }; if (e.ss) o.ss = true; return o }).filter(e => e.sets.length);
  if (!exs.length) { openSheet({ k: 'nosets' }); return }
  const prev = mine();
  const prs = exs.filter(e => { const b = bestOf(e); return b > 0 && prev.some(w => arr(w.exercises).some(x => xk(x.n) === xk(e.n))) && b > bestIn(e.n, prev) + .01 }).map(e => e.n);
  const cprev = S.crew ? WK().filter(x => crewIdsNow().includes(x.owner)) : [];
  const crs = exs.map(e => { const mx = topKg(e); if (!mx) return null; let b = 0, bo = null; for (const x of cprev) for (const y of arr(x.exercises)) if (xk(y.n) === xk(e.n)) { const t = topKg(y); if (t > b) { b = t; bo = x.owner } } return b > 0 && mx > b + 1e-9 ? { n: e.n, kg: mx, prev: bo } : null }).filter(Boolean);
  const now = Date.now(), skipped = W.ex.reduce((a, e) => a + e.sets.filter(s => s.sk && !s.done).length, 0);
  const w = { id: W.id || uuid(), owner: S.me, plan_id: W.plan_id || null, plan_name: W.plan_name || null, day_name: W.day_name || null, day_idx: W.day_idx ?? null, started_at: new Date(W.start).toISOString(), finished_at: new Date(now).toISOString(), duration_min: Math.max(1, Math.round((now - W.start) / 60000)), exercises: exs, volume: Math.round(volOf(exs)), prs, note: (W.note || '').trim() || null, skipped };
  const st0 = bStats(); prev.slice().sort((a, b) => ts(a) - ts(b)).forEach(x => bAdd(st0, x));
  const had = new Set(BADGES.filter(b => b.id !== 'king' && b.t(st0)).map(b => b.id)); bAdd(st0, w);
  const nb = BADGES.filter(b => b.id !== 'king' && !had.has(b.id) && b.t(st0)).map(b => b.id);
  let queued = false;
  try { await api.saveWorkout(w) }
  catch (e) { if (isNet(e)) { ls.set('gv-outbox', [...outbox().filter(o => o.id !== w.id), w]); queued = true } else { fail(e); return } }
  let pd = planDiff(), pu = null;
  if (pd && W.keep !== false && !queued) { try { await savePlanDiff(pd); pu = pd; pd = null } catch (e) { } }
  W = null; ls.set('gv-draft', null); restStop(); releaseWake(); liveClear();
  S.animate = true; render(); scrollTo({ top: 0 });
  openSheet({ k: 'sum', w, queued, crs, pd, pu, nb }); countUp($('#panel')); confetti(crs.length ? 280 : prs.length ? 200 : 110);
  reload();
}

/* ===== Für Strava kopieren ===== */
const de2 = n => (Math.round(n * 100) / 100).toLocaleString('de-DE');
function stvSets(sets) {
  const s = sets.map(x => ({ kg: num(x.kg), r: Math.round(num(x.r)) }));
  if (!s.length) return '';
  if (s.every(x => x.kg === s[0].kg && x.r === s[0].r)) return s[0].kg ? `${s.length}×${s[0].r} · ${de2(s[0].kg)} kg` : `${s.length}×${s[0].r}`;
  return s.map(x => x.kg ? `${de2(x.kg)}×${x.r}` : `${x.r}`).join(', ') + (s.some(x => x.kg) ? ' (kg×Wdh.)' : ' Wdh.');
}
function stvText(w) {
  let sets = 0; const lines = [];
  for (const e of arr(w.exercises)) { const all = arr(e.sets), wk = all.filter(x => !x.w), use = wk.length ? wk : all; sets += wk.length; if (use.length) lines.push(`${e.n}: ${stvSets(use)}`) }
  const head = [`${sets} Arbeitssätze`, num(w.volume) ? `${de2(num(w.volume) / 1000)} t bewegt` : ''].filter(Boolean).join(' · ');
  return [head, lines.join('\n'), arr(w.prs).length ? `Neue Rekorde: ${arr(w.prs).join(', ')}` : '', w.note ? String(w.note) : '', 'Getrackt mit GODVYM'].filter(Boolean).join('\n\n');
}
async function clip(text) {
  try { await navigator.clipboard.writeText(text); return true } catch (e) { }
  try { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length); const ok = document.execCommand('copy'); ta.remove(); return ok } catch (e) { return false }
}
function shStv() {
  const w = S.sheet.w; if (!w) return '';
  const d = new Date(w.started_at || w.finished_at), title = w.day_name || w.plan_name || 'Krafttraining';
  const when = d.toLocaleDateString('de-DE', { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  return `<div class="grab"></div><h2 id="shT">Für Strava</h2>
  <p class="muted">${S.sheet.ok ? 'Die Beschreibung ist kopiert.' : 'Kopieren hat nicht geklappt – tipp unten auf „Beschreibung kopieren“.'} So trägst du das Training in Strava ein:</p>
  <ol class="stv-steps">
    <li>In Strava unten auf <b>Du</b>, dann oben rechts auf <b>+</b> → <b>Manuelle Aktivität</b>.</li>
    <li>Sportart <b>Krafttraining</b> wählen.</li>
    <li>Start <b>${esc(when)}</b>, Dauer <b>${num(w.duration_min)} min</b>.</li>
    <li>Titel zum Beispiel <b>${esc(title)}</b>.</li>
    <li>Ins Feld <b>Beschreibung</b> lange tippen → <b>Einsetzen</b>, dann speichern.</li>
  </ol>
  <pre class="stv-pre">${esc(stvText(w))}</pre>
  <p class="muted small">Mit der Apple Watch aufgezeichnet? Dann ist das Training schon auf Strava. Dort öffnen, auf <b>Bearbeiten</b> tippen und die Beschreibung einsetzen.</p>
  <button class="btn sec wide" data-act="stvcopy" data-id="${esc(w.id)}">${ic('copy')}Beschreibung kopieren</button>
  <button class="btn pri big" style="margin-top:8px" data-act="closesheet">Fertig</button>`;
}

/* ===== Plan-Aktionen ===== */
function openEdit(p, isNew) {
  S.edit = { id: isNew ? uuid() : p.id, isNew, name: String(p.name || ''), note: String(p.note || ''),
    opts: { order: !!pOpt(p).order, wd: !!pOpt(p).wd },
    days: (arr(p.days).length ? arr(p.days) : [{ name: 'Tag A', ex: [] }]).map(d => ({ name: String(d.name || ''), wd: arr(d.wd).filter(k => k >= 0 && k < 7), ex: arr(d.ex).map(x => ({ n: String(x.n || ''), s: String(x.s || ''), r: String(x.r || ''), kg: String(x.kg || ''), ss: !!x.ss })) })) };
  go('plaene');
}
function cleanPlan(E) {
  return { id: E.id, owner: S.me, name: E.name.trim() || 'Mein Plan', note: E.note.trim() || null, updated_at: new Date().toISOString(), opts: { order: !!(E.opts && E.opts.order), wd: !!(E.opts && E.opts.wd) },
    days: E.days.map((d, i) => ({ name: d.name.trim() || 'Tag ' + (i + 1), ...(arr(d.wd).length ? { wd: arr(d.wd).slice().sort((a, b) => a - b) } : {}), ex: d.ex.filter(x => x.n.trim()).map((x, k, a) => { const o = { n: x.n.trim(), s: String(x.s || '3').trim(), r: String(x.r || '').trim(), kg: String(x.kg || '').trim() }; if (x.ss && k < a.length - 1) o.ss = true; return o }) })) };
}

/* ===== Pläne teilen & einfügen ===== */
const APP_URL = () => location.origin + location.pathname;
function sharePlanObj(p) { return { name: String(p.name || 'Plan'), note: p.note || null, days: arr(p.days).map(d => ({ name: String(d.name || ''), ex: arr(d.ex).map((x, k, a) => { const o = { n: String(x.n || ''), s: String(x.s || '3'), r: String(x.r || ''), kg: '' }; if (x.ss && k < a.length - 1) o.ss = true; return o }) })) } }
function planToText(p) {
  return arr(p.days).map(d => [d.name, ...arr(d.ex).map((x, k, a) => `${k && a[k - 1].ss ? '+ ' : ''}${x.n} ${x.s || 3}x${x.r || '8-12'}`)].join('\n')).join('\n\n');
}
const P_CORE = /(\d{1,2})\s*(?:[x×*]|sätze?\s*(?:à|a|x|zu|mit|je|von)?|sets?\s*(?:of|x|à)?)\s*(\d{1,3}(?:\s*[-–—/]\s*\d{1,3})?)\s*(?:wdh\.?|wiederholungen|reps?|sek\.?|sekunden|sec|s)?(?![a-zäöüß0-9])/i;
const P_SETS = /(\d{1,2})\s*(?:sätze|sets)(?![a-zäöüß])/i;
function parsePlanText(t) {
  const out = { name: '', note: '', days: [] }; let cur = null, title = true;
  const isLib = n => LIB.some(x => low(x[0]) === low(n));
  const clean = n => n.replace(/\(\s*\)/g, '').replace(/^[\s:–—\-|,.@]+|[\s:–—\-|,.@(]+$/g, '').replace(/\s+/g, ' ').trim().slice(0, 50);
  const newDay = n => {
    n = n.replace(/[:：]\s*$/, '').trim(); const m = n.match(/^(?:tag|day|einheit|training|workout)\s*\d+\s*[:–—\-.)]?\s*(.+)$/i); if (m) n = m[1];
    n = clean(n).slice(0, 40) || 'Tag ' + (out.days.length + 1);
    if (cur && !cur.ex.length) { if (out.days.length === 1 && !out.name && title) out.name = cur.name; cur.name = n; return }
    cur = { name: n, ex: [] }; out.days.push(cur);
  };
  for (let raw of String(t || '').replace(/\r/g, '').split('\n')) {
    let l = raw.replace(/[​ ]/g, ' ').trim(); if (!l) continue;
    if (/https?:\/\/|www\./i.test(l)) continue;
    const gm = l.match(/(?:gyvora|gordvik|godvym)[- ]?plan\s*[:：]?\s*(.*)$/i); if (gm) { out.name = clean(gm[1].replace(/[„“”"«»]/g, '').replace(/\s+von\s+.+$/i, '')); title = false; continue }
    const nm = l.match(/^(?:notiz|hinweis|info)\s*[:：]\s*(.+)$/i); if (nm) { out.note = nm[1].trim().slice(0, 80); continue }
    let ss = false; if (/^\+/.test(l)) { ss = true; l = l.replace(/^\+\s*/, '') }
    l = l.replace(/^(?:[-–•*·▪►→>✅☑️🔹🔸💪]+\s*|\d{1,2}[.)]\s+|[a-e]\d?[.)]\s+)/i, '').replace(/\*\*/g, '').trim(); if (!l) continue;
    let kg = ''; const km = l.match(/@?\s*(\d{1,3}(?:[.,]\d{1,2})?)\s*kg\b/i); if (km) { kg = km[1].replace(',', '.'); l = (l.slice(0, km.index) + ' ' + l.slice(km.index + km[0].length)).trim() }
    let m = l.match(P_CORE), sets = '', reps = '', name = '';
    if (m) { sets = m[1]; reps = m[2].replace(/\s+/g, '').replace(/[–—/]/g, '-'); name = clean(l.slice(0, m.index)) || clean(l.slice(m.index + m[0].length)) }
    else if ((m = l.match(P_SETS))) { sets = m[1]; name = clean(l.slice(0, m.index)) || clean(l.slice(m.index + m[0].length)) }
    if (name && sets) {
      if (!cur) newDay('Tag A');
      const x = { n: name, s: String(Math.min(10, Math.max(1, +sets))), r: reps, kg };
      if (ss && cur.ex.length) cur.ex[cur.ex.length - 1].ss = true;
      if (cur.ex.length < 25) cur.ex.push(x); title = false; continue;
    }
    if (cur && !/[:：]\s*$/.test(l) && (isLib(l) || ss)) { if (ss && cur.ex.length) cur.ex[cur.ex.length - 1].ss = true; cur.ex.push({ n: clean(l), s: '3', r: '', kg }); title = false; continue }
    if (out.days.length < 12) newDay(l);
  }
  out.days = out.days.filter(d => d.ex.length);
  out.days.forEach(d => { const e = d.ex[d.ex.length - 1]; if (e) delete e.ss });
  if (!out.name) out.name = out.days.length === 1 && out.days[0].name !== 'Tag A' ? out.days[0].name : 'Eingefügter Plan';
  return out;
}
const shareCode = t => { const m = String(t || '').match(/[?&]p=([A-Za-z0-9]{8})\b/) || String(t || '').trim().match(/^([A-Za-z0-9]{8})$/); return m ? m[1].toUpperCase() : '' };
async function sharePlan(p) {
  const o = sharePlanObj(p); let url = '';
  try { const c = await api.sharePlan(o); url = APP_URL() + '?p=' + c } catch (e) { console.warn(e) }
  const text = `💪 GODVYM-Plan: ${o.name}${url ? '\n' + url : ''}\n\n${planToText(o)}`;
  try { if (navigator.share) { await navigator.share({ title: 'GODVYM-Plan: ' + o.name, text }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  try { await navigator.clipboard.writeText(text); toast('Plan kopiert – schick ihn per WhatsApp & Co.') } catch (e) { toast('Teilen ging nicht – probier es nochmal.') }
}
async function importCode(c) {
  try { const p = await api.getSharedPlan(c); if (S.sheet) closeSheet(); openEdit(p, true); toast(`„${p.name || 'Plan'}“ geladen – prüf ihn kurz und tipp auf Speichern.`) }
  catch (e) { toast(/ungültig|invalid/i.test(String(e.message)) ? 'Dieser Plan-Link ist ungültig.' : 'Plan konnte nicht geladen werden: ' + String(e.message || e)) }
}
let PENDP = (() => {
  try {
    const q = new URLSearchParams(location.search), c = q.get('p');
    if (c && /^[A-Za-z0-9]{8}$/.test(c)) { sessionStorage.setItem('gv-import', c.toUpperCase()); q.delete('p'); const r = q.toString(); history.replaceState(null, '', location.pathname + (r ? '?' + r : '') + location.hash) }
    return sessionStorage.getItem('gv-import') || '';
  } catch (e) { return '' }
})();
function checkPendingPlan() {
  if (!PENDP || !api || !S.me || !S.loaded || needsCrew()) return;
  const c = PENDP; PENDP = ''; try { sessionStorage.removeItem('gv-import') } catch (e) { }
  setTimeout(() => importCode(c), 300);
}
function shImport() {
  const clip = !!(navigator.clipboard && navigator.clipboard.readText);
  return `<div class="grab"></div><h2 id="shT">Plan einfügen</h2><p class="muted">Füg einen GODVYM-Link, einen Plan-Code oder einen Plan als Text ein – z. B. aus WhatsApp, deinen Notizen oder von einer KI.</p>
  <form id="impForm"><textarea id="impT" name="t" rows="8" maxlength="6000" spellcheck="false" style="margin-top:12px" placeholder="Push&#10;Bankdrücken 4x6-8&#10;Schulterdrücken 3x8-10&#10;Seitheben 3x12-15&#10;&#10;Pull&#10;Klimmzüge 4x6-10&#10;+ Bizepscurls 3x10-12"></textarea>
  ${clip ? `<button type="button" class="btn ghost wide" data-act="impclip">${ic('paste')}Aus Zwischenablage einfügen</button>` : ''}
  <p class="err" id="impErr"></p><button class="btn pri wide" style="margin-top:8px">Weiter</button></form>
  <div class="imphelp"><b>So erkennt GODVYM deinen Plan</b><p>Name des Tages in eine eigene Zeile, darunter die Übungen mit Sätzen × Wiederholungen, z. B. <code>Bankdrücken 4x6-8</code> oder <code>Kniebeuge – 3 Sätze à 5 Wdh.</code></p><p>Ein <code>+</code> vor einer Übung macht einen Supersatz mit der Übung davor. Bevor etwas gespeichert wird, siehst du den Plan noch im Editor.</p></div>`;
}

async function shareCrew() {
  if (!S.crew) return;
  const url = location.origin + location.pathname, text = `Trainier mit mir bei GODVYM! Crew „${S.crew.name}“ – Einladungscode: ${S.crew.code}`;
  try { if (navigator.share) { await navigator.share({ title: 'GODVYM', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
  try { await navigator.clipboard.writeText(text + '\n' + url); toast('Einladung kopiert – schick sie deinen Freunden.') } catch (e) { toast('Dein Code: ' + S.crew.code) }
}
function authErr(e) {
  const m = String(e && e.message || e || '');
  if (/invalid login/i.test(m)) return 'E-Mail oder Passwort stimmt nicht.';
  if (/already registered|already been registered|already exists/i.test(m)) return 'Mit dieser E-Mail gibt es schon ein Konto.';
  if (/not confirmed/i.test(m)) return 'Bitte bestätige zuerst den Link in deiner E-Mail.';
  if (/pwned|leaked|compromised|breach/i.test(m)) return 'Dieses Passwort ist aus einem Datenleck bekannt. Nimm bitte ein anderes.';
  if (/password/i.test(m) && /character|uppercase|lowercase|digit|symbol/i.test(m)) return 'Das Passwort braucht Groß- und Kleinbuchstaben, eine Zahl und ein Sonderzeichen.';
  if (/password/i.test(m) && /\d|short|least/i.test(m)) return 'Das Passwort braucht mindestens 8 Zeichen.';
  if (/valid email|invalid email|email address/i.test(m)) return 'Bitte gib eine gültige E-Mail-Adresse ein.';
  if (/rate limit|too many/i.test(m)) return 'Zu viele Versuche – warte kurz und probier es dann nochmal.';
  if (isNet(e)) return 'Keine Verbindung. Bist du online?';
  return m || 'Unbekannter Fehler.';
}
async function afterLogin() {
  const s = await api.session(); if (!s) return;
  S.me = s.user.id; S.email = s.user.email || ''; S.loaded = false; S.authMsg = ''; S.animate = true; render();
  await reload(); if (!subscribed) { api.subscribe(debReload); subscribed = true }
  S.animate = true; render(); flushOutbox();
}

/* ===== Events ===== */
async function pickEx(id) {
      const sh = S.sheet || {}, cx = sh.ctx || sh, t = cx.t, dd = cx.d, si = cx.i, kk = cx.ek; closeSheet(); S.pq = '';
      if (t === 'pe' && S.edit && S.edit.days[dd] && S.edit.days[dd].ex[kk]) { S.edit.days[dd].ex[kk].n = id; render(); return }
      if (t === 'merge' && cx.alias) { try { await api.addAlias(cx.alias, canon(id)); await reload(); render(); openSheet({ k: 'merge' }); toast(`„${cx.alias}“ zählt jetzt als ${canon(id)}.`) } catch (e) { fail(e) } return }
      if (t === 'swap' && W && W.ex[si]) { const old = W.ex[si], fr = mkEx(id, old.sets.length, old.tr, ''); fr.sets = old.sets.map((s, k) => s.done ? s : fr.sets[k]); fr.sets.forEach(s => { delete s.ad }); fr.ps = pCnt(old); if (old.ss) fr.ss = true; W.ex[si] = fr; saveDraft(); render(); toast(`${old.n} → ${id}`); return }
      if (t === 'p' && S.edit && S.edit.days[dd]) { S.edit.days[dd].ex.push({ n: id, s: '3', r: '8-12', kg: '' }); render() }
      else if (W) { W.ex.push(mkEx(id, 3, '', '')); saveDraft(); render(); const c = $$('.exc'); c.length && c[c.length - 1].scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'center' }) }
}
document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
  const a = b.dataset.act, i = +b.dataset.i, j = +b.dataset.j, d = +b.dataset.d, k = +b.dataset.k, id = b.dataset.id;
  if (!['cancel', 'rmex', 'delplan', 'dellog', 'leavecrew', 'resetdemo', 'kick', 'newcode', 'fdel', 'fcfdel', 'stepkey', 'cdel', 'crcancel', 'ivend', 'ivdiscard', 'ivdel', 'cplandel'].includes(a) && S.arm) { S.arm = null; if (!['pref', 'color', 'restlen', 'inc', 'theme'].includes(a)) { render(); if (S.sheet) renderSheet() } }
  switch (a) {
    case 'reload': location.reload(); break;
    /* ----- Cardio ----- */
    case 'cnew': openCNew(); break;
    case 'cnewsum': closeSheet(); openCNew({ pre: { note: 'nach dem Krafttraining' } }); break;
    case 'cedit': { const c = arr(S.cardio).find(x => x.id === id); if (c) openCNew({ edit: id, type: c.type, rpe: c.rpe || 'm', day: c.day }); break }
    case 'ctype': if (S.sheet) { S.sheet.type = id; const f = $('#cForm'); if (f) S.sheet.pre = { ...(S.sheet.pre || {}), ...Object.fromEntries(new FormData(f)) }; renderSheet(); cEstUpd() } break;
    case 'ctypeall': if (S.sheet) { S.sheet.allT = true; const f = $('#cForm'); if (f) S.sheet.pre = { ...(S.sheet.pre || {}), ...Object.fromEntries(new FormData(f)) }; renderSheet(); cEstUpd() } break;
    case 'cday': if (S.sheet) { const f = $('#cForm'); if (f) S.sheet.pre = { ...(S.sheet.pre || {}), ...Object.fromEntries(new FormData(f)) }; if (id === 'x') { S.sheet.pickDay = true; if (S.sheet.day === todayStr()) S.sheet.day = dadd(todayStr(), -2) } else { S.sheet.pickDay = false; S.sheet.day = id } renderSheet(); cEstUpd() } break;
    case 'crpe': if (S.sheet) { S.sheet.rpe = id; $$('#cForm [data-act=crpe]').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)); cEstUpd() } break;
    case 'cdel': {
      if (!armed('cdel')) break;
      try { await api.delCardio(id); S.cardio = arr(S.cardio).filter(x => x.id !== id); closeSheet(); render(); toast('Einheit gelöscht.') } catch (err) { fail(err) }
      break;
    }
    case 'call': S.cAll = !S.cAll; render(); break;
    case 'cmode': S.cMode = id; render(); break;
    case 'cgoal': openSheet({ k: 'cgoal' }); break;
    case 'cgoalset': await saveCset({ goal: +id }); renderSheet(); render(); break;
    case 'crpick': S.cPick = !S.cPick; render(); break;
    case 'crgo': S.cPick = false; crStart(id); break;
    case 'crpause': if (CR) { if (CR.pausedAt) { CR.pz = (CR.pz || 0) + Date.now() - CR.pausedAt; CR.pausedAt = 0; cWake() } else { CR.pausedAt = Date.now(); releaseCWake() } crSave(); render() } break;
    case 'crstop': if (CR) { const min = Math.max(1, Math.round(crSec() / 60)), c0 = CR; CR = null; crSave(); releaseCWake(); render(); openCNew({ type: c0.type, pre: { min, plan_ref: c0.plan_ref || undefined, started_at: new Date(c0.start).toISOString(), src: 'timer' } }) } break;
    case 'crcancel': if (!armed('crc')) break; CR = null; crSave(); releaseCWake(); render(); break;
    case 'ivlist': openSheet({ k: 'ivlist' }); break;
    case 'ivpick': { const p = ivFind(id); if (p) ivStart(p); break }
    case 'ivedit': { const p = id ? ivFind(id) : null; S.arm = null; openSheet({ k: 'ivedit', prog: p ? { ...p } : { type: 'laufen', warm: 300, rounds: 6, work: 60, rest: 60, cool: 300, wl: 'Laufen', rl: 'Gehen' } }); ivSumUpd(); break }
    case 'ivlab': if (S.sheet) { S.sheet[b.dataset.g] = id; $$(`.iv-lab [data-g="${b.dataset.g}"]`).forEach(x => x.classList.toggle('sel', x.dataset.id === id)); ivSumUpd() } break;
    case 'ivdel': { if (!armed('ivdel')) break; await saveCset({ programs: arr(cset().programs).filter(x => x.id !== id) }); openSheet({ k: 'ivlist' }); toast('Gelöscht.'); break }
    case 'ivopen': if (IV) openSheet({ k: 'ivrun' }); break;
    case 'ivpause': if (IV) { if (IV.pausedAt) { IV.pz = (IV.pz || 0) + Date.now() - IV.pausedAt; IV.pausedAt = 0; cWake(); say('Weiter') } else { IV.pausedAt = Date.now(); releaseCWake(); say('Pause') } ivSave(); renderSheet() } break;
    case 'ivskip': if (IV) ivJump(1); break;
    case 'ivback': if (IV) ivJump(-1); break;
    case 'ivvoice': P.ivVoice = P.ivVoice === false; saveP(); if (P.ivVoice !== false) say('Ansage an'); renderSheet(); break;
    case 'ivend': if (IV) { if (!armed('ive')) break; const sec = ivSec(); if (sec < 60) { IV = null; ivSave(); releaseCWake(); closeSheet(); render(); break } IV.prog = { ...IV.prog }; IV.endSec = sec; IV.fin = Date.now(); IV.pausedAt = IV.pausedAt || Date.now(); ivSave(); releaseCWake(); renderSheet() } break;
    case 'ivsave': if (IV) { const v = IV, min = Math.max(1, Math.round((v.endSec || ivTotal(v.prog)) / 60)); IV = null; ivSave(); releaseCWake(); openCNew({ type: v.type, pre: { min, note: v.prog.name, src: 'iv', plan_ref: v.plan_ref || undefined, started_at: new Date(v.start).toISOString(), iv: { name: v.prog.name, desc: ivDesc(v.prog) } }, rpe: 'h' }) } break;
    case 'ivdiscard': if (!armed('ivd')) break; IV = null; ivSave(); closeSheet(); render(); break;
    case 'cplannew': { const pl = cset().plan; S.arm = null; openSheet({ k: 'cplannew', goal: pl ? pl.goal : '10', lvl: pl ? pl.lvl : 'e', runs: pl ? pl.runs : 3 }); break }
    case 'cpn': if (S.sheet) { const g = b.dataset.g, r = $('#cpRace'); if (r) S.sheet.race = r.value || ''; S.sheet[g] = g === 'runs' || g === 'weeks' ? +id : id; if (g === 'goal') S.sheet.weeks = 0; renderSheet() } break;
    case 'cplanmake': {
      const sh = S.sheet || {}, r = $('#cpRace'), race = r && r.value && r.value > dadd(todayStr(), 30) ? r.value : '', goal = sh.goal || '10', start = wsOf(Date.now());
      const nW = race ? Math.max(6, Math.min(24, Math.ceil((dparse(race) - dparse(start)) / (7 * DAY)))) : (sh.weeks || PGOAL[goal][2]);
      const pl = { id: 'pl' + Date.now().toString(36), goal, lvl: sh.lvl || 'e', runs: sh.runs || 3, start, race: race || null, weeks: mkPlan(goal, sh.lvl || 'e', sh.runs || 3, nW, race) };
      await saveCset({ plan: pl }); closeSheet(); render(); toast(`Dein ${PGOAL[goal][0]}-Plan steht – ${nW} Wochen. Los geht's!`); break;
    }
    case 'cplanview': openSheet({ k: 'cplanview' }); break;
    case 'cplandel': { if (!armed('cplandel')) break; await saveCset({ plan: null }); closeSheet(); render(); toast('Plan beendet. Deine Läufe bleiben gespeichert.'); break }
    case 'cpsess': openSheet({ k: 'cpsess', ref: id }); break;
    case 'cpsgo': { const x = planSess(id); if (!x) break; if (x.s.prog) ivStart(x.s.prog, { plan_ref: id }); else { closeSheet(); crStart('laufen', { plan_ref: id, target: psTxt(x.s) }) } break }
    case 'cpslog': { const x = planSess(id); if (!x) break; openCNew({ type: 'laufen', pre: { plan_ref: id, km: x.s.km || '', min: x.s.min || (x.s.prog ? Math.round(ivTotal(x.s.prog) / 60) : '') } }); break }

    case 'fday': S.fday = id; render(); break;
    case 'fwk': { const nd = dadd(fday(), +id); S.fday = nd > todayStr() ? todayStr() : nd; render(); break }
    case 'fadd': { S.fq = ''; S.foff = null; if (!S.ftab) S.ftab = lastUse().size ? 'recent' : 'all'; openSheet({ k: 'fadd', meal: id != null && id !== '' ? +id : mealNow(), day: fday() }); break }
    case 'fmeal': if (S.sheet) { S.sheet.meal = +id; $$('.fa-meal button').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)) } break;
    case 'ftab': { S.ftab = id; $$('.fa-tabs .chip').forEach(x => x.classList.toggle('sel', x.dataset.id === id)); const l = $('#flist'); if (l) l.innerHTML = fList(); break }
    case 'fpick': { const x = FL[+id]; if (x) openPortion(x.fd, x.amt, x.unit); break }
    case 'fqadd': {
      const x = FL[+id], sh = S.sheet; if (!x || !sh) break;
      const e = mkEntry(x.fd, x.amt, x.unit, sh.meal, sh.day); if (x.fd.bc) { e.ref = 'bc:' + x.fd.bc; cacheOff(x.fd) }
      sh.added = (sh.added || 0) + 1; sh.addk = (sh.addk || 0) + num(e.kcal);
      const hd = $('.fa-h'); if (hd) hd.innerHTML = `<h2 id="shT">Eintragen</h2><span class="fa-sum">${ic('check')}${sh.added} · ${fmt(sh.addk, 0)} kcal</span>`;
      b.classList.remove('done'); void b.offsetWidth; b.classList.add('done'); b.innerHTML = ic('check');
      setTimeout(() => { if (b.isConnected) { b.classList.remove('done'); b.innerHTML = ic('plus') } }, 1400);
      fAddEntry(e, null); break;
    }
    case 'fscan': { const sh = S.sheet; openSheet({ k: 'fscan', st: 'cam', meal: sh && sh.meal != null ? sh.meal : mealNow(), day: (sh && sh.day) || fday(), back: sh && sh.k === 'fadd' ? { ...sh } : null }); break }
    case 'fscanagain': if (S.sheet) { S.sheet.st = 'cam'; S.sheet.msg = ''; renderSheet() } break;
    case 'fstep': { const sh = S.sheet; if (!sh) break; const gu = sh.unit === 'g' || sh.unit === 'ml', st = gu ? (sh.amt < 50 ? 5 : sh.amt < 300 ? 10 : 50) : .5; sh.amt = Math.max(0, r1(Math.round((sh.amt + (+id) * st) / st) * st)); const inp = $('#fpa'); if (inp) inp.value = String(sh.amt).replace('.', ','); fpUpdate(); break }
    case 'funit': { const sh = S.sheet; if (!sh) break; const fd = sh.food, g = gramsOf(fd, sh.amt, sh.unit); sh.unit = id; if (id === fd.u) sh.amt = Math.round(g) || 100; else { const pp = arr(fd.por).find(x => x[0] === id); sh.amt = pp ? (Math.round(g / pp[1] * 2) / 2 || 1) : 1 } renderSheet(); break }
    case 'fpmeal': case 'fqmeal': if (S.sheet) { S.sheet.meal = +id; $$(`#panel [data-act=${a}]`).forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)) } break;
    case 'fsave': {
      const sh = S.sheet; if (!sh || !sh.food) break; if (!(sh.amt > 0)) { toast('Bitte eine Menge eingeben.'); break }
      const fd = sh.food;
      if (sh.vidx != null && sh.back && sh.back.res) { const bk = sh.back; bk.res.items[sh.vidx] = { ...bk.res.items[sh.vidx], fd, amt: sh.amt, unit: sh.unit }; S.sheet = bk; renderSheet(); break }
      if (sh.edit) {
        const old = arr(S.food).find(x => x.id === sh.edit); if (!old) { closeSheet(); break }
        const e = { ...mkEntry(fd, sh.amt, sh.unit, sh.meal, old.day), id: old.id, owner: old.owner, created_at: old.created_at, ref: old.ref || fd.ref };
        S.food = arr(S.food).map(x => x.id === e.id ? e : x); closeSheet(); render();
        try { await api.updFood(e) } catch (err) { S.food = arr(S.food).map(x => x.id === e.id ? old : x); render(); fail(err) }
        break;
      }
      const e = mkEntry(fd, sh.amt, sh.unit, sh.meal, sh.day); if (fd.bc) { e.ref = 'bc:' + fd.bc; cacheOff(fd) }
      const back = sh.back ? { ...sh.back, meal: sh.meal } : null;
      if (!back) closeSheet();
      await fAddEntry(e, back);
      if (!back) { toast(`${fd.n} eingetragen · ${fmt(e.kcal, 0)} kcal`); if (S.view !== 'essen') go('essen') }
      break;
    }
    case 'fdel': {
      const sh = S.sheet; if (!sh || !sh.edit) break; if (!armed('fdel')) break;
      const old = arr(S.food).find(x => x.id === sh.edit); S.food = arr(S.food).filter(x => x.id !== sh.edit); closeSheet(); render(); toast('Eintrag gelöscht.');
      try { await api.delFood(sh.edit) } catch (err) { if (old) S.food = [old, ...arr(S.food)]; render(); fail(err) }
      break;
    }
    case 'ffav': {
      const sh = S.sheet; if (!sh || !sh.food) break; const fd = sh.food, on = isFav(fd.ref);
      const list = on ? favs().filter(x => x.ref !== fd.ref) : [{ ref: fd.ref, n: fd.n, brand: fd.brand || '', cat: fd.cat, u: fd.u, kcal: fd.kcal, p: fd.p, c: fd.c, f: fd.f, por: fd.por, bc: fd.bc || undefined }, ...favs()].slice(0, 60);
      b.classList.toggle('on', !on); b.setAttribute('aria-pressed', String(!on)); if (fd.bc) cacheOff(fd);
      toast(on ? 'Aus den Favoriten entfernt.' : 'Zu den Favoriten hinzugefügt.'); await saveNset({ favs: list }); break;
    }
    case 'fedit': {
      const e = arr(S.food).find(x => x.id === id); if (!e) break; S.arm = null;
      if (e.ref === 'quick') { openSheet({ k: 'fquick', edit: e.id, meal: +e.meal, day: e.day }); break }
      openSheet({ k: 'fportion', food: foodFromEntry(e), amt: num(e.amount) || 100, unit: e.unit, meal: +e.meal, day: e.day, edit: e.id }); break;
    }
    case 'fcopy': {
      const d = fday(), src = dayEntries(dadd(d, -1)).filter(e => +e.meal === +id); if (!src.length) break;
      const ne = src.map((e, k) => ({ ...e, id: uuid(), owner: S.me, day: d, created_at: new Date(Date.now() + k).toISOString() }));
      S.food = [...ne, ...arr(S.food)]; render(); toast(`${MEALS[+id][0]} von gestern übernommen · ${fmt(tot(ne).kcal, 0)} kcal`);
      try { for (const e of ne) await api.addFood(e) } catch (err) { S.food = arr(S.food).filter(x => !ne.some(n => n.id === x.id)); render(); fail(err) }
      break;
    }
    case 'fquick': { const sh = S.sheet; openSheet({ k: 'fquick', meal: sh && sh.meal != null ? sh.meal : mealNow(), day: (sh && sh.day) || fday(), back: sh && sh.k === 'fadd' ? { ...sh } : null }); break }
    case 'fnew': { const sh = S.sheet || {}; openSheet({ k: 'fnew', u: 'g', bc: sh.k === 'fscan' ? String(id || sh.code || '') : '', name: sh.k === 'fadd' ? String(S.fq || '').trim() : '', meal: sh.meal != null ? sh.meal : mealNow(), day: sh.day || fday(), back: sh.k === 'fadd' ? { ...sh } : sh.back || null }); break }
    case 'fnunit': if (S.sheet) { S.sheet.u = id; $$('.fn-u button').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)); fnLabels(); const pg = $('#fnewForm [name=pg]'); if (pg) pg.placeholder = id === 'ml' ? 'ml' : 'Gramm' } break;
    case 'fnbasis': if (S.sheet && (S.sheet.basis || '100') !== id) {
      S.sheet.basis = id; $$('.fn-b button').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id));
      const fm = $('#fnewForm'), por = $('#fnPor'), pgv = num((fm.querySelector('[name=pg]') || {}).value);
      /* Schon eingetippte Werte umrechnen, wenn das Portionsgewicht bekannt ist */
      if (pgv > 0) for (const n of ['kcal', 'p', 'c', 'f']) { const el = fm.querySelector(`[name=${n}]`); if (el && String(el.value).trim()) { const v = num(el.value) * (id === 'por' ? pgv / 100 : 100 / pgv); el.value = String(n === 'kcal' ? Math.round(v) : r1(v)).replace('.', ',') } }
      if (por) { if (id === 'por') $('#fnHdr').before(por); else $('#fnGrid').after(por) }
      fnLabels(); if (id === 'por') { const pn = fm.querySelector('[name=pg]'); if (pn && !pgv) pn.focus() }
    } break;
    case 'fcfedit': { const c = arr(S.cfood).find(x => x.id === id); if (!c) break; S.arm = null; openSheet({ k: 'fnew', edit: id, u: c.unit === 'ml' ? 'ml' : 'g', back: S.sheet && S.sheet.back || null }); break }
    case 'fcfdel': {
      if (!armed('fcf')) break;
      const loc = ls.get('gv-mycfood', []), isLoc = loc.some(x => x.id === id);
      try { if (isLoc) ls.set('gv-mycfood', loc.filter(x => x.id !== id)); else await api.delCfood(id); S.cfood = arr(S.cfood).filter(x => x.id !== id); closeSheet(); render(); toast('Lebensmittel gelöscht. Deine Einträge bleiben erhalten.') } catch (err) { fail(err) }
      break;
    }
    case 'fgoal': openSheet({ k: 'fgoal', calc: { sex: mySex(), act: '2', aim: 'keep', ...((S.nset && S.nset.goals && S.nset.goals.calc) || {}) } }); break;
    case 'fgstep': { const i2 = $('#fgK'); if (i2) { i2.value = Math.max(1000, Math.min(6000, Math.round((num(i2.value) + +id) / 50) * 50)); fgUpdate() } break }
    case 'fgseg': if (S.sheet) { const g = b.dataset.g; S.sheet.calc = { ...(S.sheet.calc || {}), [g]: id }; $$(`#panel .seg[data-g="${g}"] button`).forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)) } break;
    case 'fgcalc': fgCalc(); break;
    case 'foffsearch': runOffSearch(); break;
    case 'steps': openSheet({ k: 'steps' }); break;
    case 'stepsetup': S.arm = null; openSheet({ k: 'stepsetup' }); if (!S.stepKey) { await ensureStepKey(); if (S.sheet && S.sheet.k === 'stepsetup') renderSheet() } break;
    case 'stepshide': P.stepsHint = false; saveP(); render(); toast('Ausgeblendet. Einrichten kannst du es jederzeit im Menü unter „Schritte“.'); break;
    case 'steprun': runShortcut(); break;
    case 'stepman': S.arm = null; openSheet({ k: 'stepman', day: todayStr() }); break;
    case 'stday': if (S.sheet) { S.sheet.day = id; renderSheet() } break;
    case 'stplat': if (S.sheet) { S.sheet.plat = id; S.arm = null; renderSheet() } break;
    case 'stepshow': if (S.sheet) { S.sheet.showUrl = !S.sheet.showUrl; renderSheet() } break;
    case 'stepcopy': { const u = stepUrl(); if (!u) break; try { await navigator.clipboard.writeText(u); toast('Adresse kopiert – jetzt im Kurzbefehl einfügen.') } catch (e) { prompt('Adresse kopieren:', u) } break }
    case 'stepkey': { if (!armed('stepkey')) break; const k2 = newStepKey(); try { await api.setStepKey(k2); S.stepKey = k2; renderSheet(); toast('Neue Adresse erzeugt – füg sie im Kurzbefehl neu ein.') } catch (e) { fail(e) } break }
    case 'stepgoal': P.stepGoal = +id; saveP(); renderSheet(); render(); break;
    case 'stmode': S.stMode = id; render(); break;
    case 'sharefood': if (foodShareOn()) { try { await api.updateProfile({ share_food: false }); S.profile.share_food = false; S.cfd = []; renderSheet(); render(); toast('Du bist aus der Ernährungs-Wertung raus.') } catch (e) { fail(e) } } else openSheet({ k: 'fshare' }); break;
    case 'sharefoodyes': try { await api.updateProfile({ share_food: true }); S.profile.share_food = true; S.cfd = await api.crewFood(); closeSheet(); toast('Du bist dabei – die Wertung findest du unter „Crew“.'); go('crew') } catch (e) { fail(e) } break;
    case 'cfmode': S.cfMode = id; render(); break;
    case 'sharecardio': { const v = !!(S.profile && S.profile.share_cardio === false); try { await api.updateProfile({ share_cardio: v }); S.profile.share_cardio = v; render(); renderSheet(); toast(v ? 'Deine Crew sieht jetzt dein Cardio.' : 'Dein Cardio ist jetzt privat.') } catch (e) { fail(e) } break }
    case 'cfood': await saveCset({ food: !cset().food }); renderSheet(); render(); toast(cset().food ? 'Cardio-Kalorien kommen jetzt auf dein Tagesziel.' : 'Cardio-Kalorien zählen nicht mehr zum Tagesziel.'); break;
    case 'sharesteps': { const v = !!(S.profile && S.profile.share_steps === false); try { await api.updateProfile({ share_steps: v }); S.profile.share_steps = v; render(); renderSheet(); toast(v ? 'Deine Crew sieht jetzt deine Schritte.' : 'Deine Schritte sind jetzt privat.') } catch (e) { fail(e) } break }
    case 'fvoice': { const sh = S.sheet; openSheet({ k: 'fvoice', txt: '', res: null, meal: sh && sh.meal != null ? sh.meal : mealNow(), day: (sh && sh.day) || fday(), back: sh && sh.k === 'fadd' ? { ...sh } : null }); if ((window.SpeechRecognition || window.webkitSpeechRecognition) && !ls.get('gv-nosr', false)) micStart(); break }
    case 'vmic': REC ? micStop() : micStart(); break;
    case 'vex': case 'vparse': {
      const sh = S.sheet; if (!sh) break; micStop(); const ta = $('#vtxt'); if (a === 'vex') { if (ta) ta.value = id } sh.txt = ta ? ta.value : sh.txt;
      if (!String(sh.txt || '').trim()) { toast('Sag oder schreib zuerst, was du gegessen hast.'); if (ta) ta.focus(); break }
      sh.res = fParse(sh.txt); if (sh.res.meal != null) sh.meal = sh.res.meal; renderSheet(); break;
    }
    case 'vpick': { const sh = S.sheet, x = sh && sh.res && sh.res.items[+id]; if (!x) break; S.arm = null; openSheet({ k: 'fportion', food: x.fd, amt: x.amt, unit: x.unit, meal: sh.meal, day: sh.day, vidx: +id, back: { ...sh } }); break }
    case 'vrm': { const sh = S.sheet; if (sh && sh.res) { sh.res.items.splice(+id, 1); renderSheet() } break }
    case 'vmissrm': { const sh = S.sheet; if (sh && sh.res) { sh.res.miss.splice(+id, 1); renderSheet() } break }
    case 'vsug': { const sh = S.sheet, fd = foodOf(b.dataset.k); if (!sh || !sh.res || !fd) break; const u = defUse(fd, lastUse()), m = sh.res.miss.splice(+id, 1)[0]; sh.res.items.push({ fd, amt: u.amt, unit: u.unit, said: m ? m.said : fd.n }); renderSheet(); break }
    case 'vmeal': if (S.sheet) { S.sheet.meal = +id; $$('#panel [data-act=vmeal]').forEach(x => x.setAttribute('aria-pressed', x.dataset.id === id)) } break;
    case 'vsave': {
      const sh = S.sheet; if (!sh || !sh.res || !sh.res.items.length) break;
      const now = Date.now(), es = sh.res.items.map((x, i) => { const e = mkEntry(x.fd, x.amt, x.unit, sh.meal, sh.day); e.created_at = new Date(now + i).toISOString(); if (x.fd.bc) e.ref = 'bc:' + x.fd.bc; return e });
      const kc = es.reduce((a2, e) => a2 + num(e.kcal), 0);
      S.food = [...es, ...arr(S.food)]; if (S.view === 'essen') render();
      if (sh.back) { S.sheet = { ...sh.back, meal: sh.meal, added: (sh.back.added || 0) + es.length, addk: (sh.back.addk || 0) + kc }; renderSheet() } else closeSheet();
      toast(`${es.length} ${es.length === 1 ? 'Eintrag' : 'Einträge'} · ${fmt(kc, 0)} kcal → ${MEALS[sh.meal][0]}`);
      if (S.view !== 'essen' && !sh.back) go('essen');
      try { for (const e of es) await api.addFood(e) } catch (err) { S.food = arr(S.food).filter(x => !es.some(e => e.id === x.id)); render(); fail(err) }
      break;
    }
    case 'menu': if (S.me && S.loaded) openSheet('me'); break;
    case 'menuareas': if (S.me && S.loaded) openSheet({ k: 'me', pg: 'priv' }); break;
    case 'mepg': S.sheet = { k: 'me', pg: id }; S.arm = null; renderSheet(); $('#panel').scrollTop = 0; break;
    case 'meback': S.sheet = { k: 'me' }; S.arm = null; renderSheet(); $('#panel').scrollTop = 0; break;
    case 'tabtg': {
      const t = TABS.find(x => x.v === id); if (!t || (id === 'home' && W)) break;
      const on = tabOn(id);
      if (on && TABS.filter(x => tabOn(x.v)).length <= 1) { toast('Ein Tab muss bleiben.'); renderSheet(); break }
      let msg = on ? `${t.n} ist ausgeblendet – deine Daten bleiben gespeichert.` : `${t.n} ist wieder unten in der Leiste.`;
      const ak = { essen: 'food', cardio: 'cardio', home: 'train' }[id];
      if (id === 'essen' || id === 'cardio') { P[ak] = !on; saveP() } else { P.hide = { ...(P.hide || {}), [id]: on }; saveP() }
      if (ak && on && S.crew && shares(ak, S.profile)) { try { await setShare(ak, false); msg = id === 'home' ? 'Training ist ausgeblendet und in der Crew privat – auch die Trainings der anderen siehst du dort nicht mehr.' : msg + ' Für die Crew ist es jetzt privat.' } catch (e) { fail(e) } }
      else if (ak && !on && S.crew && !shares(ak, S.profile)) msg += ' In der Crew ist es privat – einschalten unter „Crew & Privatsphäre“.';
      render(); renderSheet(); toast(msg); break;
    }
    case 'area': {
      const a = AREAS.find(x => x.k === id); if (!a || id === 'train') break;
      const was = areaOn(id), wasShared = !!S.crew && shares(id, S.profile);
      if (id === 'steps') { P.steps = !was; if (P.steps) P.stepsHint = true } else P[id] = !was;
      saveP();
      let msg = was ? `${a.n} ist ausgeblendet. Deine Daten bleiben gespeichert.` : `${a.n} ist wieder da.`;
      if (was && wasShared) { try { await setShare(id, false); msg += ' Deine Crew sieht den Bereich nicht mehr.' } catch (e) { fail(e) } }
      else if (!was && S.crew && !shares(id, S.profile)) msg += ' In der Crew ist er privat – einschalten kannst du das direkt hier.';
      render(); renderSheet(); toast(msg); break;
    }
    case 'areacrew': {
      const a = AREAS.find(x => x.k === id); if (!a || !S.crew) break;
      if (id === 'food') { if (shares('food', S.profile)) { try { await setShare('food', false); render(); renderSheet(); toast('Du bist aus der Ernährungs-Wertung raus.') } catch (e) { fail(e) } } else openSheet({ k: 'fshare' }); break }
      const v = !shares(id, S.profile);
      try { await setShare(id, v); render(); renderSheet(); toast(v ? `Deine Crew sieht jetzt: ${a.n}.` : `${a.n} ist jetzt privat – für die Crew und für dich in der Crew-Ansicht.`) } catch (e) { fail(e) }
      break;
    }
    case 'closesheet': { const w = closeSheet(); if (w && w.k === 'ivrun') render(); break }
    case 'sumdone': closeSheet(); go('fortschritt'); break;
    case 'togglereps': P.reps = !P.reps; saveP(); render(); toast(P.reps ? 'Wiederholungen werden wieder angezeigt.' : 'Blind-Modus: Du siehst die Wiederholungen erst beim Abhaken.'); break;
    case 'setreps': saveReps(+id); break;
    case 'editreps': openSheet({ k: 'reps', i, j, edit: true }); break;
    case 'pref': if (id === 'cardio') { P.cardio = !cardioOn(); saveP(); render(); renderSheet(); toast(P.cardio ? 'Cardio ist an – du findest es unten in der Leiste.' : 'Cardio ist ausgeblendet. Deine Einheiten bleiben gespeichert.'); break }
      if (id === 'steps') { P.steps = !stepsOn(); if (P.steps) P.stepsHint = true; saveP(); b.setAttribute('aria-checked', P.steps); render(); break }
      if (id === 'food') { P.food = !foodOn(); saveP(); b.setAttribute('aria-checked', P.food); render(); toast(P.food ? 'Ernährung ist an – du findest sie unten in der Leiste.' : 'Ernährung ist ausgeblendet. Deine Einträge bleiben gespeichert.'); break }
      P[id] = !P[id]; saveP(); b.setAttribute('aria-checked', P[id]);
      if (id === 'push') { if (P.push) { try { await enablePush(true); toast('Du bekommst jetzt eine Nachricht, wenn die Pause vorbei ist.') } catch (e) { P.push = false; saveP(); b.setAttribute('aria-checked', false); toast(String(e.message || e)) } } else if (api && !api.demo) api.clearRestTimer().catch(() => { }); break } if (id === 'live') { P.live ? (W && liveSync()) : liveClear() } if (W && (id === 'reps' || id === 'prev')) render(); if (id === 'wake') P.wake ? wake() : releaseWake(); if (id === 'prog') { renderSheet(); if (!W) render() } break;
    case 'restlen': P.restLen = +id; saveP(); renderSheet(); break;
    case 'inc': P.inc = +id; saveP(); renderSheet(); break;
    case 'theme': P.theme = id; saveP(); renderSheet(); break;
    case 'accent': P.accent = id; saveP(); render(); renderSheet(); break;
    case 'color': S.tmpColor = id; renderSheet(); break;
    case 'hintoff': ls.set('gv-hint-off', true); render(); break;
    case 'authmode': S.authMode = id; S.authMsg = ''; render(); break;
    case 'forgot': {
      const em = ($('#ae') || {}).value || '', err = $('#authErr');
      if (!em.trim()) { err.textContent = 'Gib oben deine E-Mail ein, dann schicken wir dir einen Link.'; break }
      try { await api.resetPw(em.trim()); S.authMsg = 'Wir haben dir einen Link zum Zurücksetzen geschickt.'; S.afEmail = em; render() } catch (e) { err.textContent = authErr(e) }
      break;
    }
    case 'logout': try { await api.signOut() } catch (e) { } ls.set('gv-cache:' + S.me, null); if (api.forget) api.forget(S.me); Object.assign(S, { me: null, profile: null, crew: null, crews: [], cm: [], members: [], plans: [], workouts: [], kudos: [], bw: [], food: [], nset: null, cfood: [], loaded: false, authMode: 'login' }); W = null; ls.set('gv-draft', null); closeSheet(); render(); break;
    case 'delacct': {
      if (!S.sheet || !delOk(S.sheet.dc) || S.sheet.busy) break;
      if (api.demo) { await api.deleteAccount(); ls.set('gv-draft', null); location.reload(); break }
      S.sheet.busy = true; renderSheet();
      try { await api.deleteAccount() } catch (e) { if (S.sheet) { S.sheet.busy = false; renderSheet() } fail(e); break }
      try { await api.signOut() } catch (e) { }
      ls.set('gv-cache:' + S.me, null); if (api.forget) api.forget(S.me); ls.set('gv-draft', null); ls.set('gv-outbox', null);
      Object.assign(S, { me: null, profile: null, crew: null, crews: [], cm: [], members: [], plans: [], workouts: [], kudos: [], bw: [], food: [], nset: null, cfood: [], loaded: false, authMode: 'login', authMsg: 'Dein Konto und alle deine Daten wurden gelöscht.' }); W = null; closeSheet(); render(); break;
    }
    case 'resetdemo': if (armed('reset')) { api.reset(); ls.set('gv-draft', null); location.reload() } break;
    case 'skipcrew': S.skipCrew = true; ls.set('gv-skipcrew', true); S.animate = true; render(); break;
    case 'crewsetup': S.skipCrew = false; ls.set('gv-skipcrew', false); if (S.sheet) closeSheet(); if (S.crew) break; S.animate = true; render(); scrollTo({ top: 0 }); break;
    case 'share': shareCrew(); break;
    case 'crewname': openSheet({ k: 'crewname' }); break;
    case 'member': openSheet({ k: 'member', id }); break;
    case 'mpr': S.mpR = id; renderSheet(); break;
    case 'figure': if (mySex() !== id) { const old = S.profile && S.profile.figure; if (S.profile) S.profile.figure = id; render(); renderSheet(); try { await api.updateProfile({ figure: id }) } catch (e) { if (S.profile) S.profile.figure = old; render(); renderSheet(); fail(e) } } break;
    case 'news': openSheet({ k: 'news' }); break;
    case 'crewadd': openSheet({ k: 'crewadd' }); break;
    case 'crewsw': {
      const c = myCrews().find(x => x.id === id); if (!c || (S.crew && S.crew.id === id)) break;
      const prev = S.crew; S.crew = c; if (S.profile) S.profile.crew_id = id; S.arm = null; S.animate = true;
      if (S.sheet && S.sheet.k === 'me') renderSheet(); render();
      try { await api.setCrew(id); await reload(); if (S.sheet && S.sheet.k === 'me') renderSheet() } catch (e) { S.crew = prev; if (S.profile) S.profile.crew_id = prev && prev.id; render(); fail(e) }
      break;
    }
    case 'stvcopy': { const w = S.sheet && S.sheet.w && S.sheet.w.id === id ? S.sheet.w : WK().find(x => x.id === id); if (!w) break; const ok = await clip(stvText(w)); if (S.sheet && S.sheet.k === 'stv') { S.sheet.ok = ok; toast(ok ? 'Beschreibung kopiert.' : 'Kopieren ging nicht.'); renderSheet() } else openSheet({ k: 'stv', w, ok }); break }
    case 'mus': { const w = b.closest('[data-mctx]'), c = w && MCTX[w.dataset.mctx]; if (!c) break; const v = c.load[id] || 0; toast(`${MUSN(id)}: ${v ? fmt(v, v % 1 ? 1 : 0) + ' ' + c.unit : 'nicht trainiert'}${c.when ? ' ' + c.when : ''}`); break }
    case 'merge': openSheet({ k: 'merge' }); break;
    case 'mergepick': S.pq = ''; S.pg = 'Alle'; openSheet({ k: 'pick', t: 'merge', alias: id }); break;
    case 'unmerge': try { await api.delAlias(id); await reload(); renderSheet(); render(); toast('Zuordnung gelöst.') } catch (e) { fail(e) } break;
    case 'sharebw': { const v = !!(S.profile && S.profile.share_bw === false); try { await api.updateProfile({ share_bw: v }); S.profile.share_bw = v; render(); renderSheet(); toast(v ? 'Deine Crew sieht jetzt dein Körpergewicht.' : 'Dein Körpergewicht ist wieder privat.') } catch (e) { fail(e) } break }
    case 'mall': S.mAll = !S.mAll; render(); break;
    case 'wedit': weOpen(id); break;
    case 'wedur': { weSync(); const st = Date.parse(`${S.we.date}T${S.we.from}`); if (st > 0) { S.we.to = tLoc(st + (+id) * 60e3); renderSheet() } break }
    case 'wesrm': { weSync(); const x = S.we && S.we.ex[i] && S.we.ex[i].sets[j]; if (x) { x.rm = true; renderSheet() } break }
    case 'jump': { const el = document.getElementById(id); if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - topOff(), behavior: RM.matches ? 'auto' : 'smooth' }); break }
    case 'kick': if (armed('k' + id)) { const nm = first(nameOf(id)); try { await api.kick(id); if (S.sheet && S.sheet.k === 'member') closeSheet(); await reload(); toast(`${nm} wurde aus der Crew entfernt. Tipp: Erzeug einen neuen Code, damit ${nm} nicht wieder beitreten kann.`) } catch (e) { fail(e) } } break;
    case 'newcode': if (armed('newcode')) { try { const c = await api.newCode(); await reload(); toast('Neuer Einladungscode: ' + c) } catch (e) { fail(e) } } break;
    case 'leavecrew': if (armed('leave')) { try { await api.leaveCrew(S.crew && S.crew.id); closeSheet(); S.skipCrew = false; ls.set('gv-skipcrew', false); await reload(); S.animate = true; render() } catch (e) { fail(e) } } break;
    case 'pick': S.pick = id; render(); break;
    case 'start': { const [pid, di] = String(S.pick || '').split('|'), p = S.plans.find(x => x.id === pid); if (p) { startFrom(p, +di); scrollTo({ top: 0 }) } break }
    case 'startplan': { const [pid, di] = String(id).split('|'), p = S.plans.find(x => x.id === pid); if (p) { if (W) { toast('Beende erst dein laufendes Training.'); go('home'); break } S.pick = id; startFrom(p, +di) } break }
    case 'startfree': unlockAudio(); W = { id: uuid(), title: 'Freies Training', plan_id: null, plan_name: null, day_name: null, day_idx: null, start: Date.now(), note: '', ex: [] }; saveDraft(); wake(); render(); openSheet({ k: 'pick', t: 'w' }); break;
    case 'toggle': W.ex[i].c = !W.ex[i].c; saveDraft(); render(); break;
    case 'warm': { const s = W.ex[i].sets[j]; if (s.w) { s.w = false; s.d = true } else if (s.d) s.d = false; else s.w = true; saveDraft(); render(); break }
    case 'adddrop': { const st = W.ex[i].sets, l = [...st].reverse().find(x => !x.w) || {}; st.push({ kg: String(Math.max(0, Math.round(num(l.kg) * .8 / 2.5) * 2.5) || ''), r: '', tr: '', w: false, d: true, done: false }); W.ex[i].c = false; saveDraft(); render(); break }
    case 'exopt': openSheet({ k: 'exopt', i }); break;
    case 'sstoggle': if (W.ex[i + 1]) { W.ex[i].ss = !W.ex[i].ss; saveDraft(); closeSheet(); render(); toast(W.ex[i].ss ? 'Supersatz verbunden – die Pause startet erst nach der zweiten Übung.' : 'Supersatz aufgelöst.') } break;
    case 'swapex': openSheet({ k: 'pick', t: 'swap', i }); break;
    case 'exnote': openSheet({ k: 'note', n: W.ex[i].n }); break;
    case 'delnote': { const n = S.sheet.n; try { await api.saveNote(n, ''); delete S.notes[low(n)]; closeSheet(); render(); toast('Notiz gelöscht.') } catch (e) { fail(e) } break }
    case 'partner': openSheet({ k: 'partner', id }); liveRefresh(); break;
    case 'saveplandiff': { const pd = planDiff(); if (!pd) break; b.disabled = true; try { await savePlanDiff(pd); await reload(); toast(`„${pd.day}“ im Plan aktualisiert.`) } catch (e) { fail(e); b.disabled = false } break }
    case 'sumplan': { const pd = S.sheet && S.sheet.pd; if (!pd) break; b.disabled = true; try { await savePlanDiff(pd); S.sheet.pd = null; renderSheet(); toast(`„${pd.day}“ im Plan aktualisiert.`); reload() } catch (e) { fail(e); b.disabled = false } break }
    case 'dupday': { const c = JSON.parse(JSON.stringify(S.edit.days[d])); c.name = (c.name || 'Tag') + ' (Kopie)'; c.wd = []; S.edit.days.splice(d + 1, 0, c); render(); toast('Tag dupliziert.'); break }
    case 'rowss': { const x = S.edit.days[d].ex[k]; if (x && S.edit.days[d].ex[k + 1]) { x.ss = !x.ss; render() } break }
    case 'tick': tick(i, j); break;
    case 'skipset': { const e = W && W.ex[i]; if (!e) break; const s = e.sets.find(x => !x.done && !x.sk); if (!s) break; s.sk = true; saveDraft(); try { navigator.vibrate && navigator.vibrate(8) } catch (_) { } if (handled(e.sets)) e.c = true; render(); break }
    case 'unskip': { const s = W && W.ex[i] && W.ex[i].sets[j]; if (!s) break; s.sk = false; W.ex[i].c = false; saveDraft(); render(); break }
    case 'skipall': { const e = W && W.ex[i]; if (!e) break; let n = 0; e.sets.forEach(x => { if (!x.done && !x.sk) { x.sk = true; n++ } }); e.c = true; saveDraft(); closeSheet(); render(); toast(n === 1 ? '1 Satz übersprungen.' : n + ' Sätze übersprungen.'); break }
    case 'copyprev': { const pv = (lastSets(W.ex[i].n) || [])[j], s = W.ex[i].sets[j]; if (pv && s) { s.kg = String(num(pv.kg) || ''); if (P.reps) s.r = String(num(pv.r) || ''); saveDraft(); render() } break }
    case 'addset': { const st = W.ex[i].sets, l = st[st.length - 1] || {}; st.push({ kg: l.kg || '', r: '', tr: l.tr || l.r || '', w: false, done: false, ad: true }); W.ex[i].c = false; saveDraft(); render(); break }
    case 'rmset': { const e = W.ex[i], x = e.sets.pop(); if (x && !x.ad && !x.w && !x.d && e.ps != null) e.rm = (e.rm || 0) + 1; saveDraft(); render(); break }
    case 'plankeep': if (W) { W.keep = W.keep === false; b.setAttribute('aria-checked', String(W.keep)); saveDraft() } break;
    case 'sumundo': { const pu = S.sheet && S.sheet.pu; if (!pu) break; b.disabled = true; try { await savePlanDiff(pu, true); S.sheet.pu = null; renderSheet(); toast(`„${pu.day}“ bleibt wie vorher.`); reload() } catch (e) { fail(e); b.disabled = false } break }
    case 'exup': if (i > 0) { [W.ex[i - 1], W.ex[i]] = [W.ex[i], W.ex[i - 1]]; saveDraft(); if (S.sheet) closeSheet(); render(); const c = $(`.exc[data-ex="${i - 1}"]`); c && c.scrollIntoView({ block: 'center' }) } break;
    case 'exdown': if (i < W.ex.length - 1) { [W.ex[i + 1], W.ex[i]] = [W.ex[i], W.ex[i + 1]]; saveDraft(); if (S.sheet) closeSheet(); render(); const c = $(`.exc[data-ex="${i + 1}"]`); c && c.scrollIntoView({ block: 'center' }) } break;
    case 'rmex': if (armed('x' + i)) { W.ex.splice(i, 1); if (W.ex[i - 1] && !W.ex[i]) W.ex[i - 1].ss = false; saveDraft(); if (S.sheet) closeSheet(); render() } break;
    case 'plates': openSheet({ k: 'plates', i }); break;
    case 'openpick': S.pq = ''; S.pg = 'Alle'; openSheet({ k: 'pick', t: id, d, ek: k }); break;
    case 'exinfo': openSheet({ k: 'exinfo', n: id, back: S.sheet && S.sheet.k === 'pick' ? { ...S.sheet } : null }); break;
    case 'exinfo2': if (W && W.ex[i]) openSheet({ k: 'exinfo', n: W.ex[i].n }); break;
    case 'xiback': { const bk = S.sheet && S.sheet.back; if (bk) openSheet(bk); else closeSheet(); break }
    case 'newex': { const sh = S.sheet || {}; openSheet({ k: 'newex', n: id, m: [], eq: 'so', ctx: { t: sh.t, d: sh.d, i: sh.i, ek: sh.ek } }); break }
    case 'nxm': { const m = S.sheet.m || (S.sheet.m = []), x = m.indexOf(id); if (x >= 0) m.splice(x, 1); else if (m.length < 5) m.push(id); renderSheet(); break }
    case 'nxe': S.sheet.eq = id; renderSheet(); break;
    case 'nxback': { const c = S.sheet.ctx || {}; S.pq = S.sheet.n || ''; openSheet({ k: 'pick', ...c }); break }
    case 'pg': S.pg = id; renderSheet(); break;
    case 'pickex': await pickEx(id); break;
    case 'restm': RT.end = Math.max(Date.now() + 1000, RT.end - 15000); tickRest(); pushTimer(); break;
    case 'restp': RT.end = Math.max(RT.end, Date.now()) + 15000; RT.len += 15; RT.beeped = false; tickRest(); pushTimer(); break;
    case 'restskip': restStop(); break;
    case 'cancel': if (armed('cancel')) cancelW(); break;
    case 'abort': closeSheet(); cancelW(); toast('Training abgebrochen – es wurde nichts gespeichert.'); break;
    case 'finish': b.disabled = true; await finish(); b.disabled = false; break;
    case 'newplan': openEdit({ name: '', days: [{ name: 'Tag A', ex: [{ n: '', s: '3', r: '8-12', kg: '' }] }] }, true); break;
    case 'tpl': openEdit(TPL[id], true); break;
    case 'import': openSheet({ k: 'import' }); setTimeout(() => { const t = $('#impT'); if (t && !matchMedia('(pointer:coarse)').matches) t.focus() }, 450); break;
    case 'impclip': { try { const t = await navigator.clipboard.readText(); const ta = $('#impT'); if (ta) ta.value = t; if (!String(t || '').trim()) $('#impErr').textContent = 'Die Zwischenablage ist leer.' } catch (e) { $('#impErr').textContent = 'Kein Zugriff auf die Zwischenablage – halt den Finger ins Feld und wähl „Einsetzen“.' } break }
    case 'shareplan': { const p = S.plans.find(x => x.id === id); if (p) { b.disabled = true; await sharePlan(p); b.disabled = false } break }
    case 'editplan': { const p = S.plans.find(x => x.id === id); if (p) openEdit(p, false); break }
    case 'copyplan': { const p = S.plans.find(x => x.id === id); if (p) openEdit({ ...p, name: p.name + ' (von ' + first(nameOf(p.owner)) + ')' }, true); break }
    case 'delplan': if (armed('p' + id)) { try { await api.deletePlan(id); toast('Plan gelöscht.'); await reload() } catch (e) { fail(e) } } break;
    case 'eopt': if (S.edit) { S.edit.opts = S.edit.opts || {}; S.edit.opts[id] = !S.edit.opts[id]; render() } break;
    case 'dayup': case 'daydn': if (S.edit) { const t = a === 'dayup' ? d - 1 : d + 1; if (t >= 0 && t < S.edit.days.length) { const x = S.edit.days.splice(d, 1)[0]; S.edit.days.splice(t, 0, x); render() } } break;
    case 'dwd': if (S.edit && S.edit.days[d]) { const k = +id, l = S.edit.days[d].wd = arr(S.edit.days[d].wd).slice(), x = l.indexOf(k); if (x >= 0) l.splice(x, 1); else l.push(k); render() } break;
    case 'addday': S.edit.days.push({ name: 'Tag ' + String.fromCharCode(65 + S.edit.days.length), ex: [{ n: '', s: '3', r: '8-12', kg: '' }] }); render(); break;
    case 'rmday': S.edit.days.splice(d, 1); render(); break;
    case 'rowup': { const ex = S.edit.days[d].ex; if (k > 0) { [ex[k - 1], ex[k]] = [ex[k], ex[k - 1]]; render() } break }
    case 'rmrow': S.edit.days[d].ex.splice(k, 1); render(); break;
    case 'saveplan': {
      const p = cleanPlan(S.edit); if (!p.days.some(x => x.ex.length)) { toast('Trag mindestens eine Übung ein.'); break }
      b.disabled = true;
      try { await api.savePlan(p); S.edit = null; toast('Plan gespeichert.'); await reload(); S.animate = true; render(); scrollTo({ top: 0 }) } catch (e) { fail(e); b.disabled = false }
      break;
    }
    case 'canceledit': S.edit = null; S.animate = true; render(); break;
    case 'exsel': S.exSel = id; render(); break;
    case 'dellog': if (armed('l' + id)) { try { if (outbox().some(o => o.id === id)) ls.set('gv-outbox', outbox().filter(o => o.id !== id)); else await api.deleteWorkout(id); toast('Training gelöscht.'); await reload() } catch (e) { fail(e) } } break;
    case 'lbmode': S.lbMode = id; render(); break;
    case 'badge': { const bd = BADGES.find(x => x.id === id); if (bd) toast(`${bd.n}: ${bd.d}${b.classList.contains('on') ? ' – erreicht!' : ' – noch nicht erreicht'}`); break }
    case 'revm': S.revM = +id; render(); break;
    case 'crevm': S.crevM = +id; render(); break;
    case 'sharereview': {
      const k = S.revM, st = mStats(mine().filter(w => mKey(ts(w)) === k)), text = `Mein ${mName(k)} bei GODVYM: ${st.n} Trainings, ${fmt(st.vol / 1000, 1)} t bewegt, ${fmt(st.sets, 0)} Sätze${st.prs ? `, ${st.prs} neue Rekorde` : ''}${st.heavy ? ` – schwerster Satz: ${fmt(st.heavy.kg)} kg ${st.heavy.n}` : ''}.`;
      try { if (navigator.share) { await navigator.share({ title: 'GODVYM Monats-Rückblick', text }); break } } catch (e) { if (e && e.name === 'AbortError') break }
      try { await navigator.clipboard.writeText(text); toast('Rückblick kopiert.') } catch (e) { toast(text) }
      break;
    }
    case 'recmode': S.recMode = id; render(); break;
    case 'recall': S.recAll = !S.recAll; render(); break;
    case 'kudo': {
      const w = WK().find(x => x.id === id); if (!w || w.owner === S.me) break;
      const on = S.kudos.some(x => x.workout_id === id && x.user_id === S.me), before = S.kudos;
      S.kudos = on ? S.kudos.filter(x => !(x.workout_id === id && x.user_id === S.me)) : [...S.kudos, { workout_id: id, user_id: S.me }];
      const n = S.kudos.filter(x => x.workout_id === id).length;
      b.classList.toggle('on', !on); b.setAttribute('aria-pressed', !on); b.querySelector('.kn').textContent = n || ''; b.classList.remove('pop'); void b.offsetWidth; if (!on) b.classList.add('pop');
      try { navigator.vibrate && navigator.vibrate(10) } catch (_) { }
      try { await api.kudos(id, !on) } catch (e) { S.kudos = before; fail(e); render() }
      break;
    }
  }
});
let fqT;
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'fq') { ev.preventDefault(); ev.target.blur(); const q = String(S.fq || '').trim(); if (q.length >= 3 && !(S.foff && S.foff.q === q)) runOffSearch() } });
document.addEventListener('change', ev => { const t = ev.target; if (t.id === 'cpRace' && S.sheet && S.sheet.k === 'cplannew') { S.sheet.race = t.value > dadd(todayStr(), 30) ? t.value : ''; if (t.value && !S.sheet.race) toast('Der Wettkampf sollte mindestens 5 Wochen entfernt sein.'); renderSheet(); return } if (t.closest && t.closest('#ivForm')) ivSumUpd(); if (t.closest && t.closest('#cForm') && t.name === 'day') { if (S.sheet) S.sheet.day = t.value; cEstUpd() } });
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'delConf' && S.sheet) { S.sheet.dc = t.value; const b = $('[data-act="delacct"]'); if (b) b.disabled = !delOk(t.value) || !!S.sheet.busy; return }
  if (t.closest && t.closest('#cForm')) cEstUpd();
  if (t.form && t.form.id === 'wEditForm' && ['date', 'from', 'to'].includes(t.name)) { weDurUpd(); $$('#wEditForm .we-q .chip').forEach(c => { const r = weRange(); c.classList.toggle('sel', !!r && r.min === +c.dataset.id) }); return }
  if (t.closest && t.closest('#ivForm')) ivSumUpd();
  if (t.id === 'pq') { S.pq = t.value; $('#plist').innerHTML = plist(); return }
  if (t.id === 'fq') { S.fq = t.value; if (S.foff && S.foff.q !== t.value.trim()) S.foff = null; const tb = $('.fa-tabs'); if (tb) tb.classList.toggle('hide', !!t.value.trim()); clearTimeout(fqT); fqT = setTimeout(() => { const l = $('#flist'); if (l) l.innerHTML = fList() }, 90); return }
  if (t.id === 'vtxt' && S.sheet && S.sheet.k === 'fvoice') { S.sheet.txt = t.value; vGrow(); return }
  if (t.id === 'fpa' && S.sheet && S.sheet.k === 'fportion') { S.sheet.amt = Math.max(0, num(t.value)); fpUpdate(); return }
  if (t.form && t.form.id === 'fgoalForm') { fgUpdate(); return }
  if (t.id === 'nxn' && S.sheet) { S.sheet.n = t.value; return }
  if (t.id === 'pcKg') { drawBar(num(t.value)); return }
  if (t.id === 'wnote' && W) { W.note = t.value; saveDraft(); return }
  if (t.id === 'ae') { S.afEmail = t.value; return }
  if (t.dataset.f && W) {
    const i = +t.dataset.i, j = +t.dataset.j, e = W.ex[i], s = e && e.sets[j]; if (!s) return;
    const f = t.dataset.f, old = s[f]; s[f] = t.value;
    if (f === 'kg' && !s.w && P.propKg) for (let k = j + 1; k < e.sets.length; k++) { const o = e.sets[k]; if (!o.done && !o.w && (o.kg === old || o.kg === '')) { o.kg = t.value; const inp = $(`.sr[data-i="${i}"][data-j="${k}"] [data-f="kg"]`); if (inp) inp.value = t.value } }
    saveDraft(); if (s.done) updTotals(); return;
  }
  if (t.dataset.e && S.edit) {
    const E = S.edit, f = t.dataset.e;
    if (f === 'name' || f === 'note') E[f] = t.value; else if (f === 'dname') E.days[+t.dataset.d].name = t.value; else E.days[+t.dataset.d].ex[+t.dataset.k][f] = t.value;
  }
});
document.addEventListener('toggle', ev => { const d = ev.target; if (d.classList && (d.classList.contains('hist') || d.classList.contains('crec'))) { d.open ? S.openH.add(d.dataset.id) : S.openH.delete(d.dataset.id) } }, true);
document.addEventListener('focusout', () => setTimeout(() => { if (pending && !isTyping()) { pending = false; render() } }, 0));
/* iOS: „Eingeben widerrufen“ nach dem App-Wechsel verhindern. Das Fenster ist die Geste
   „Schütteln für Widerrufen“: Beim Hochnehmen des Handys glaubt iOS an ein Schütteln und bietet
   die letzte Eingabe zum Widerrufen an. Abschalten kann eine Webseite die Geste nicht. WebKit leert
   den Widerrufen-Speicher aber, sobald ein Rahmen geladen wird – ohne Speicher kein Fenster. */
const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let undoT = 0;
function dropUndo() {
  clearTimeout(undoT); undoT = 0;
  try { const f = document.createElement('iframe'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.style.cssText = 'position:fixed;left:-10px;top:-10px;width:1px;height:1px;border:0;opacity:0;pointer-events:none'; document.body.appendChild(f); setTimeout(() => f.remove(), 1500) } catch (e) { }
}
if (IOS) {
  document.addEventListener('focusout', () => { clearTimeout(undoT); undoT = setTimeout(() => { if (!isTyping()) dropUndo() }, 400) });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { const a = document.activeElement; if (a && a.matches && a.matches('input,textarea')) a.blur() } dropUndo() });
  window.addEventListener('pagehide', dropUndo);
}
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && S.sheet) { const w = closeSheet(); if (w && w.k === 'sum') go('fortschritt') } if (ev.key === 'Enter' && ev.target.id === 'pq') { ev.preventDefault(); const f = $('#plist .pitem'); f && f.click() } });
document.addEventListener('submit', async ev => {
  const f = ev.target; ev.preventDefault();
  const fd = Object.fromEntries(new FormData(f)), btn = f.querySelector('button:not([type=button])');
  const busy = on => { if (btn) btn.disabled = on };
  if (f.id === 'authForm') {
    const err = $('#authErr'); err.textContent = '';
    const em = String(fd.email || '').trim(), pw = String(fd.password || '');
    if (!em || !pw) { err.textContent = 'Bitte E-Mail und Passwort eingeben.'; return }
    busy(true);
    try {
      if (S.authMode === 'signup') {
        const nm = String(fd.name || '').trim(); if (!nm) throw new Error('Bitte gib einen Namen ein.');
        const has = await api.signUp(em, pw, nm);
        if (!has) { S.authMode = 'login'; S.afEmail = em; S.authMsg = 'Fast geschafft! Bestätige den Link in deiner E-Mail und melde dich dann hier an.'; render(); return }
      } else await api.signIn(em, pw);
      await afterLogin();
    } catch (e) { err.textContent = authErr(e); busy(false) }
  }
  if (f.id === 'crewCreate') {
    const nm = String(fd.cname || '').trim(), err = $('#createErr'); if (!nm) { err.textContent = 'Gib deiner Crew einen Namen.'; return }
    busy(true);
    try { const code = await api.createCrew(nm); await reload(); if (S.sheet) closeSheet(); S.animate = true; render(); toast(`Crew „${nm}“ gegründet – dein Code: ${code}`); go('crew') } catch (e) { err.textContent = String(e.message || e); busy(false) }
  }
  if (f.id === 'crewJoin') {
    const code = String(fd.code || '').trim().toUpperCase(), err = $('#joinErr'); if (code.length < 6) { err.textContent = 'Der Code hat 6 oder 8 Zeichen.'; return }
    busy(true);
    try { const nm = await api.joinCrew(code); await reload(); if (S.sheet) closeSheet(); S.animate = true; render(); toast(`Willkommen in „${nm || 'deiner Crew'}“!`); go('crew') } catch (e) { err.textContent = /ungültig|invalid|3 Crews/i.test(String(e.message)) ? String(e.message) : 'Beitritt hat nicht geklappt: ' + String(e.message || e); busy(false) }
  }
  if (f.id === 'stepForm') {
    const sh = S.sheet || {}, err = $('#stErr'), st = Math.round(num(fd.steps)), kc = String(fd.kcal || '').trim() ? Math.round(num(fd.kcal)) : null;
    if (!(st >= 0 && st <= 200000) || !String(fd.steps || '').trim()) { err.textContent = 'Gib eine Schrittzahl ein.'; return }
    if (kc !== null && !(kc >= 0 && kc <= 20000)) { err.textContent = 'Die Kalorien sehen nicht richtig aus.'; return }
    const day = sh.day || todayStr(), old = stepsOf(S.me, day), row = { owner: S.me, day, steps: st, kcal: kc !== null ? kc : old ? old.kcal : null, updated_at: new Date().toISOString() };
    busy(true);
    try { await api.saveSteps(row, kc !== null); S.steps = [row, ...arr(S.steps).filter(x => !(x.owner === S.me && x.day === day))]; closeSheet(); S.animate = true; render(); toast(`${fmt(st, 0)} Schritte gespeichert.`) } catch (e) { busy(false); fail(e) }
    return;
  }
  if (f.id === 'bcForm') { const c = String(fd.bc || '').replace(/\D/g, ''); if (c.length < 8) { toast('Gib die Nummer unter dem Barcode ein (8 oder 13 Ziffern).'); return } $$('input', f).forEach(x => x.blur()); scanStop(); lookupCode(c); return }
  if (f.id === 'fnewForm') {
    const sh = S.sheet || {}, err = $('#fnErr'), nm = String(fd.name || '').trim().replace(/\s+/g, ' ');
    let kc = num(fd.kcal), pr = num(fd.p), ch = num(fd.c), fa = num(fd.f);
    const perPor = sh.basis === 'por', pg = num(fd.pg), un = sh.u || 'g';
    if (nm.length < 2) { err.textContent = 'Gib einen Namen ein.'; return }
    if (!String(fd.kcal || '').trim()) kc = Math.round(pr * 4 + ch * 4 + fa * 9);
    if (!kc && !pr && !ch && !fa) { err.textContent = 'Trag mindestens die Kalorien ein.'; return }
    if (perPor && !(pg > 0)) { err.textContent = 'Gib an, wie viel eine Portion ungefähr wiegt – dann rechnet GODVYM auf 100 ' + un + ' um.'; return }
    /* Werte pro Portion → pro 100 g/ml */
    if (perPor) { const k = 100 / pg; kc *= k; pr *= k; ch *= k; fa *= k }
    if (!(kc >= 0 && kc <= 950) || pr < 0 || ch < 0 || fa < 0 || pr + ch + fa > 105) { err.textContent = perPor ? 'Prüf die Werte und das Gewicht der Portion – das passt nicht zusammen.' : 'Prüf die Werte – sie gelten pro 100 ' + un + '.'; return }
    const pnm = String(fd.pn || '').trim().slice(0, 24) || (perPor ? 'Portion' : ''), por = pnm && pg > 0 ? [[pnm, pg]] : [];
    const o = { name: nm.slice(0, 60), brand: String(fd.brand || '').trim().slice(0, 40) || null, barcode: String(fd.bc || '').replace(/\D/g, '') || null, cat: 'eigen', unit: sh.u === 'ml' ? 'ml' : 'g', kcal: r1(kc), p: r1(pr), c: r1(ch), f: r1(fa), por, source: 'own' };
    busy(true);
    try {
      const loc = ls.get('gv-mycfood', []), isLoc = !S.crew || (sh.edit && loc.some(x => x.id === sh.edit)); let rec;
      if (sh.edit) { if (isLoc) ls.set('gv-mycfood', loc.map(x => x.id === sh.edit ? { ...x, ...o } : x)); else await api.updCfood(sh.edit, o); S.cfood = arr(S.cfood).map(x => x.id === sh.edit ? { ...x, ...o } : x); closeSheet(); render(); toast('Gespeichert.'); return }
      if (!isLoc) { rec = await api.addCfood(o); S.cfood = [...arr(S.cfood), rec] }
      else { rec = { id: uuid(), created_by: S.me, created_at: new Date().toISOString(), ...o }; loc.push(rec); ls.set('gv-mycfood', loc); S.cfood = [...arr(S.cfood), rec] }
      const fdo = cfObj(rec), u = por.length ? { amt: 1, unit: por[0][0] } : { amt: 100, unit: fdo.u };
      openPortion(fdo, u.amt, u.unit);
      toast(`„${nm}“ angelegt${S.crew ? ' – deine Crew kann es jetzt auch nutzen' : ''}.`);
    } catch (e) { err.textContent = /duplicate|unique/i.test(String(e.message)) ? 'Diesen Barcode gibt es in der Crew schon.' : String(e.message || e); busy(false) }
    return;
  }
  if (f.id === 'cForm') {
    const sh = S.sheet || {}, err = $('#cErr'), e = sh.edit ? arr(S.cardio).find(x => x.id === sh.edit) : null, pre = sh.pre || {};
    const min = num(fd.min), km = num(fd.km), day = /^\d{4}-\d{2}-\d{2}$/.test(String(fd.day || '')) ? String(fd.day) : (sh.day || todayStr()), type = ctype(sh.type)[0], t = ctype(type);
    if (!(min > 0 && min <= 1440)) { err.textContent = 'Gib die Dauer in Minuten ein.'; return }
    if (km < 0 || km > 1000) { err.textContent = 'Prüf die Distanz.'; return }
    if (day > todayStr()) { err.textContent = 'Das Datum liegt in der Zukunft.'; return }
    const kman = num(fd.kcal) > 0, hr = Math.round(num(fd.hr)), hm = Math.round(num(fd.hm)), before = cWeek(S.me, wsOf(dparse(day).getTime())).min;
    const o = { id: e ? e.id : uuid(), owner: S.me, day, started_at: e && e.day === day ? e.started_at : (pre.started_at || (day === todayStr() ? new Date(Date.now() - min * 60e3).toISOString() : new Date(dparse(day).getTime() + 12 * 3600e3).toISOString())), type, min: r1(min), km: t[3] && km > 0 ? Math.round(km * 100) / 100 : null, lvl: !t[3] ? String(fd.lvl || '').trim().slice(0, 20) || null : null, hm: hm > 0 && hm < 20000 ? hm : null, kcal: kman ? Math.min(20000, Math.round(num(fd.kcal))) : cKcal(type, min, sh.rpe || 'm'), kman, hr: hr >= 30 && hr <= 250 ? hr : null, rpe: sh.rpe || 'm', note: String(fd.note || '').trim().slice(0, 120) || null, src: e ? e.src : (pre.src || 'manual'), plan_ref: e ? e.plan_ref : (pre.plan_ref || null), iv: e ? e.iv : (pre.iv || null), created_at: e ? e.created_at : new Date().toISOString() };
    busy(true);
    try {
      if (e) await api.updCardio(o); else await api.addCardio(o);
      S.cardio = [o, ...arr(S.cardio).filter(x => x.id !== o.id)]; closeSheet(); render();
      const g = cset().goal, after = cWeek(S.me, wsOf(dparse(day).getTime())).min;
      if (!e && before < g && after >= g && wsOf(dparse(day).getTime()) === wsOf(Date.now())) { confetti(); toast('Wochenziel geschafft – ' + fmt(after, 0) + ' Minuten Cardio!') }
      else toast(e ? 'Gespeichert.' : `${t[1]} eingetragen · ${durTxt(min)}${o.plan_ref ? ' – Haken im Lauf-Plan gesetzt' : ''}`);
    } catch (x) { err.textContent = String(x.message || x); busy(false) }
    return;
  }
  if (f.id === 'ivForm') {
    const p = ivFormProg(), err = $('#ivErr'), go = !!(ev.submitter && ev.submitter.value === '1');
    if (!(p.work >= 5)) { err.textContent = 'Gib eine Belastungszeit ein, z. B. „1:30“ oder „2“.'; return }
    if (ivTotal(p) > 6 * 3600) { err.textContent = 'Das sind mehr als 6 Stunden – prüf die Zeiten.'; return }
    if (!go && p.name.length < 2) { err.textContent = 'Gib einen Namen ein, damit du die Intervalle wiederfindest.'; return }
    if (p.name.length >= 2) { const progs = arr(cset().programs).filter(x => x.id !== p.id); await saveCset({ programs: [p, ...progs].slice(0, 30) }) }
    if (go) ivStart({ ...p, name: p.name || 'Intervalle' }); else { openSheet({ k: 'ivlist' }); toast('Gespeichert.') }
    return;
  }
  if (f.id === 'fquickForm') {
    const sh = S.sheet || {}, err = $('#fqErr'), kc = num(fd.kcal);
    if (!(kc > 0 && kc <= 10000)) { err.textContent = 'Gib die Kalorien ein.'; return }
    const e = { id: sh.edit || uuid(), owner: S.me, day: sh.day || fday(), meal: sh.meal ?? mealNow(), name: String(fd.name || '').trim().slice(0, 50) || 'Schnelleintrag', brand: null, ref: 'quick', amount: 1, unit: 'kcal', grams: 0, kcal: r1(kc), p: r1(num(fd.p)), c: r1(num(fd.c)), f: r1(num(fd.f)), base: null, created_at: new Date().toISOString() };
    if (sh.edit) { const old = arr(S.food).find(x => x.id === sh.edit); if (old) { e.created_at = old.created_at; e.owner = old.owner } S.food = arr(S.food).map(x => x.id === e.id ? e : x); closeSheet(); render(); try { await api.updFood(e) } catch (x) { fail(x); reload() } return }
    const back = sh.back ? { ...sh.back, meal: e.meal } : null; if (!back) closeSheet();
    await fAddEntry(e, back); if (!back) toast(`${e.name} · ${fmt(kc, 0)} kcal eingetragen`); return;
  }
  if (f.id === 'fgoalForm') {
    const err = $('#fgErr'), K = Math.round(num(fd.kcal)), Pp = Math.round(num(fd.p)), Ff = Math.round(num(fd.f));
    if (!(K >= 1000 && K <= 6000)) { err.textContent = 'Wähl ein Ziel zwischen 1.000 und 6.000 kcal.'; return }
    if (Pp < 0 || Ff < 0 || Pp * 4 + Ff * 9 > K) { err.textContent = 'Eiweiß und Fett passen nicht in dein Kalorienziel.'; return }
    const calc = { ...((S.sheet && S.sheet.calc) || {}) }; ['h', 'age', 'kg'].forEach(k => { if (num(fd[k])) calc[k] = num(fd[k]) });
    busy(true); await saveNset({ goals: { kcal: K, p: Pp, f: Ff, calc } }); closeSheet(); S.animate = true; render(); toast('Tagesziel gespeichert.'); return;
  }
  if (f.id === 'repsForm') { const r = num(fd.r); if (String(fd.r || '').trim() === '' || r < 0) return; saveReps(r); return }
  if (f.id === 'newExForm') {
    const nm = String(fd.name || '').trim().replace(/\s+/g, ' '), err = $('#nxErr'), sh = S.sheet || {}, cx = sh.ctx || {};
    if (nm.length < 2) { err.textContent = 'Der Name ist zu kurz.'; return }
    const hit = exInfo(nm); if (hit) { S.sheet = { k: 'pick', ...cx }; await pickEx(hit.n); return }
    const m = arr(sh.m); if (!m.length) { err.textContent = 'Wähl mindestens den Hauptmuskel – dann stimmt auch das Männchen.'; return }
    busy(true);
    try {
      if (S.crew) { const c = await api.addCex({ name: nm, muscles: m, equip: sh.eq || 'so' }); S.cex = [...arr(S.cex), c] }
      else { const loc = ls.get('gv-mycex', []); loc.push({ id: uuid(), name: nm, muscles: m, equip: sh.eq || 'so' }); ls.set('gv-mycex', loc); S.cex = [...arr(S.cex), loc[loc.length - 1]] }
      S.sheet = { k: 'pick', ...cx }; await pickEx(nm);
      toast(`„${nm}“ angelegt${S.crew ? ' – jetzt für die ganze Crew' : ''}.`);
    } catch (e) { err.textContent = /duplicate|unique/i.test(String(e.message)) ? 'Diese Übung gibt es in der Crew schon.' : String(e.message || e); busy(false) }
    return;
  }
  if (f.id === 'impForm') {
    const t = String(fd.t || ''), err = $('#impErr'), c = shareCode(t);
    if (!t.trim()) { err.textContent = 'Füg zuerst einen Plan, Link oder Code ein.'; return }
    if (c) { busy(true); await importCode(c); busy(false); return }
    const p = parsePlanText(t), n = p.days.reduce((a, d) => a + d.ex.length, 0);
    if (!n) { err.textContent = 'Keine Übungen erkannt. Schreib sie z. B. so: „Bankdrücken 4x8-10“ – eine Übung pro Zeile.'; return }
    closeSheet(); openEdit(p, true); toast(`${n} ${n === 1 ? 'Übung' : 'Übungen'} in ${p.days.length} ${p.days.length === 1 ? 'Tag' : 'Tagen'} erkannt – prüf den Plan und tipp auf Speichern.`);
    return;
  }
  if (f.id === 'crewNameForm') {
    const nm = String(fd.name || '').trim().replace(/\s+/g, ' '), err = $('#cnErr'); if (nm.length < 2 || nm.length > 40) { err.textContent = 'Der Name muss 2 bis 40 Zeichen haben.'; return }
    if (nm === S.crew.name) { closeSheet(); return }
    busy(true);
    try { await api.renameCrew(nm); S.crew.name = nm; closeSheet(); render(); toast(`Die Crew heißt jetzt „${nm}“.`) } catch (e) { err.textContent = String(e.message || e); busy(false) }
    return;
  }
  if (f.id === 'noteForm') {
    const n = S.sheet && S.sheet.n, note = String(fd.note || '').trim().slice(0, 300); if (!n) return;
    busy(true);
    try { await api.saveNote(n, note); if (note) S.notes[low(n)] = note; else delete S.notes[low(n)]; closeSheet(); render(); toast(note ? 'Notiz gespeichert.' : 'Notiz gelöscht.') } catch (e) { fail(e); busy(false) }
    return;
  }
  if (f.id === 'profForm') {
    const nm = String(fd.name || '').trim(); if (!nm) return;
    busy(true);
    try { await api.updateProfile({ name: nm.slice(0, 30), color: S.tmpColor || colorOf(S.me) }); await reload(); toast('Profil gespeichert.'); renderSheet() } catch (e) { fail(e); busy(false) }
  }
  if (f.id === 'wEditForm') {
    weSync(); const d = S.we, r = weRange(), w = d && weFind(d.id); if (!w) { closeSheet(); return }
    if (!r) { toast('Bitte Datum und Uhrzeit prüfen.'); return }
    if (r.min < 1 || r.min > 720) { toast('Die Dauer muss zwischen 1 Minute und 12 Stunden liegen.'); return }
    if (r.en > Date.now() + 5 * 60e3) { toast('Das Ende liegt in der Zukunft – bitte die Uhrzeit prüfen.'); return }
    const exs = d.ex.map(e => ({ ...e, sets: e.sets.filter(x => !x.rm).map(x => { const o = { kg: Math.max(0, Math.min(1000, num(x.kg))), r: Math.max(0, Math.min(999, Math.round(num(x.r)))) }; if (x.w) o.w = true; if (x.d) o.d = true; return o }).filter(x => x.r > 0 || x.kg > 0) })).filter(e => e.sets.length);
    if (!exs.length) { toast('Mindestens ein Satz muss bleiben – sonst lösch das Training lieber.'); return }
    const prev = mine().filter(x => x.id !== w.id && ts(x) < r.en);
    const prs = exs.filter(e => { const b = bestOf(e); return b > 0 && prev.some(x => arr(x.exercises).some(y => xk(y.n) === xk(e.n))) && b > bestIn(e.n, prev) + .01 }).map(e => e.n);
    const w2 = { ...w, started_at: new Date(r.st).toISOString(), finished_at: new Date(r.en).toISOString(), duration_min: r.min, exercises: exs, volume: Math.round(volOf(exs)), prs, note: (d.note || '').trim() || null };
    busy(true);
    try {
      if (outbox().some(o => o.id === w.id)) ls.set('gv-outbox', outbox().map(o => o.id === w.id ? w2 : o)); else await api.saveWorkout(w2);
      S.we = null; closeSheet(); toast(`Gespeichert – ${durTxt(r.min)}, ${setsCount(exs)} Sätze.`); await reload();
    } catch (e) { fail(e) } finally { busy(false) }
    return;
  }
  if (f.id === 'bwForm') {
    const kg = num(fd.kg), day = String(fd.day || todayStr()); if (!(kg > 20 && kg < 400)) { toast('Bitte ein gültiges Gewicht eingeben.'); return }
    busy(true);
    try { await api.addBw({ day, kg }); await reload(); toast('Gewicht eingetragen.') } catch (e) { fail(e); busy(false) }
  }
  if (f.id === 'pwForm') {
    const err = $('#pwErr'); busy(true);
    try { await api.updatePw(String(fd.pw || '')); closeSheet(); toast('Passwort geändert.') } catch (e) { err.textContent = authErr(e); busy(false) }
  }
});

/* ===== Start ===== */
function hideSplash() { const s = $('#splash'); if (!s || s.classList.contains('out')) return; const wait = Math.max(0, 1300 - performance.now()); setTimeout(() => { s.classList.add('out'); setTimeout(() => s.remove(), 600) }, wait) }
async function boot() {
  applyTheme();
  const h = location.hash.slice(1); S.view = VIEWS.includes(h) ? h : 'home';
  try { api = DEMO ? makeLocal() : await makeSupa() }
  catch (e) { console.error(e); S.fatal = 'GODVYM konnte nicht starten. Prüfe deine Internetverbindung und lade neu.'; render(); hideSplash(); return }
  if (api.demo) { S.me = api.me; S.email = 'demo@godvym.app'; await reload() }
  else {
    api.onAuth((evn, sess) => {
      if (evn === 'PASSWORD_RECOVERY') openSheet('newpw');
      if (evn === 'SIGNED_OUT' && S.me) { S.me = null; S.loaded = false; render() }
    });
    let s = null; try { s = await api.session() } catch (e) { }
    if (s) {
      S.me = s.user.id; S.email = s.user.email || '';
      const c = cacheOf(S.me); if (c) { Object.assign(S, c); S.loaded = true; mkAliases() }
      render(); await reload(); api.subscribe(debReload); subscribed = true;
    }
  }
  S.animate = true; render(); hideSplash(); flushOutbox(); if (W) wake();
  if (P.push && S.me && pushOK() && !EMBED && Notification.permission === 'granted') enablePush(false).catch(() => { });
}
boot();

if ('serviceWorker' in navigator && !EMBED && location.protocol === 'https:') {
  const hadCtl = !!navigator.serviceWorker.controller; let shown = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadCtl || shown) return; shown = true;
    const b = document.createElement('button'); b.id = 'updbar'; b.type = 'button';
    b.innerHTML = `${ic('up')}<span><b>Neue Version verfügbar</b><small>Tippen zum Aktualisieren</small></span>`;
    b.addEventListener('click', () => { if (W) saveDraft(); location.reload() });
    document.body.appendChild(b); requestAnimationFrame(() => b.classList.add('show'));
  });
  addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then(reg => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }) });
    }).catch(() => { });
  });
}
})();
