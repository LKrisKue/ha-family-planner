# Familienplaner für Home Assistant

Einkauf, Essen, Aufgaben und Kalender der Familie – lokal in Home Assistant, mit eigenem Menüpunkt
**„Familie“** in der Seitenleiste. Gedacht für Eltern am Handy und Kinder am Wandtablet: große Flächen und Tiere statt Namenslisten.
Das Panel sieht aus wie der Rest von Home Assistant (und wie die Heizung) und folgt dem eingestellten
Design, hell, dunkel oder eigenes Theme.

## Stand

| Bereich | Stand |
|---|---|
| Familie | fertig – Profile mit Tier und Farbe, Erwachsene mit Home-Assistant-Benutzer, Kinder ohne, Profilwechsel |
| Einkauf | fertig – live auf allen Geräten, Mengen („2 l Milch“), Kategorien in Laufrichtung, Vorschläge lernen, „Im Wagen“, teilen |
| Kalender | fertig – eure Home-Assistant-Kalender (iCloud, Google, Feiertage …) in Liste, Woche und Monat, Personen zugeordnet, eigene Familientermine mit Wiederholung |
| Heute | fertig – Begrüßung, Uhr, Wetter (erste Wetter-Entität, z. B. DWD), Termine von heute (abends auch morgen), Essen, Aufgaben zum Abhaken, Kita-Boxen für den nächsten Packtag, offene Einkäufe, Profilwechsel mit einem Tipp |
| Essen | fertig – Rezepte mit Zutaten (Portionen umrechnen), Import per Link, Lieblinge, Wochenplan Mittag/Abend, „Was fehlt noch“, Zutaten der Woche auf die Einkaufsliste, letzte Woche übernehmen |
| Kita-Boxen | fertig – Excel-Plan importieren, Wochenrhythmus, Sommer/Winter-Plan, „neu“-Markierung, Feiertagshinweis, Einkauf für nächste Woche |
| Aufgaben | fertig – einmalig, täglich, wöchentlich, monatlich; eine Person, reihum oder wer Zeit hat; Sterne und Belohnungen; Tafel mit einer Spalte pro Person auf breiten Bildschirmen |

## Installation

1. **Einstellungen → Marketplace** → ⋮ → **Eigene Repositories** →
   `https://github.com/LKrisKue/ha-family-planner` eintragen, Typ **Integration** → herunterladen.
2. Home Assistant **neu starten**.
3. **Einstellungen → Geräte & Dienste → Integration hinzufügen → Familienplaner**, Namen der Familie eingeben.
4. In der Seitenleiste **Familie** öffnen. Wer zuerst kommt, legt sein eigenes Profil an (wird Erwachsener
   und mit dem eigenen Benutzer verknüpft). Danach unter dem eigenen Tier oben rechts weitere Profile anlegen.

## Wer darf was

- **Alle**, die in Home Assistant angemeldet sind, dürfen die Einkaufsliste benutzen.
- **Familie verwalten** (Profile anlegen, ändern, löschen, Familie umbenennen) dürfen Erwachsene, deren Profil
  mit ihrem Home-Assistant-Benutzer verknüpft ist, und Administratoren. Das prüft Home Assistant, nicht nur die
  Oberfläche.
- Das eigene Profil (Name, Tier, Farbe) darf jeder Erwachsene selbst ändern.
- **Wandtablet**: eigener Home-Assistant-Benutzer ohne Administratorrechte und ohne verknüpftes Profil. Beim
  ersten Öffnen fragt der Planer „Wer bist du?“; das Gerät merkt sich das Profil, Wechsel über
  „Profil wechseln“. Mit einem Kinderprofil vorne sind die Verwaltungsknöpfe auch auf einem Elternkonto aus.

## Einstellungen

Über das Zahnrad oben rechts (nur Erwachsene) stehen alle Kalender und To-do-Listen aus Home Assistant in einer
Liste, gruppiert nach ihrer Herkunft: je iCloud- bzw. CalDAV-Konto (mit Adresse), Bring! und Home Assistant.
Jede Zeile hat genau eine Auswahl, wofür sie da ist, und wird sofort gespeichert:

- **Kalender:** Nicht zeigen, Alle, eine Person oder Feiertage/Ferien.
- **Listen:** Nicht verwenden, Erinnerungen einer Person oder aller (auf der Startseite), Aufgaben einer Person
  (der Planer schreibt ihre Aufgaben der nächsten 7 Tage hinein; eine Liste pro Person) oder Einkaufsliste
  (Abgleich in beide Richtungen, eine Liste).

Darunter wählt ihr die Wetterquelle für die Startseite (automatisch nimmt der Planer eine Wetter-Entität mit Daten von Open-Meteo, z. B. aus der Integration „Open-Meteo“) und stellt die Kita-Tage ein. Neue, noch nicht verwendete Kalender und Listen bekommen einen Vorschlag
anhand ihres Namens: Heißt einer wie eine Person („… Paul“), gehört er ihr; „Familie“ gehört allen; Feiertage und
Ferien werden erkannt. Sonst entscheidet das Konto – steht der Vorname einer Person in der Adresse, gehören die
Listen dieses Kontos ihr; „Familienaufgaben“ wird ihre Aufgabenliste. Einkaufslisten werden nicht vorgeschlagen.

## Kalender

- Welche Kalender aus Home Assistant der Planer zeigt und wem sie gehören, legt ihr unter **Einstellungen** fest.
- Der Filter mit den Tieren zeigt die Termine einer Person plus die der ganzen Familie.
- **Neue Termine** landen im eigenen Kalender des Familienplaners („<Familie> Kalender“, z. B.
  `calendar.familie_berger_kalender`). Er erscheint auch im Kalender von Home Assistant, in Karten und für
  Automationen und lässt sich dort ebenfalls bearbeiten. Wiederholungen: täglich, wöchentlich, monatlich,
  jährlich, optional bis zu einem Tag. Bei wiederkehrenden Terminen fragt der Editor, ob nur dieser, dieser
  und alle folgenden oder alle gemeint sind.
- Termine aus anderen Kalendern (z. B. iCloud über CalDAV) sind im Panel nur lesbar: Home Assistant bietet
  für sie kein Ändern an. Ändern geht weiter in der jeweiligen App.
- Eigene Termine haben zusätzlich eine **Kategorie** (Schule & Kita, Sport, Musik, Arzt, Arbeit, Freizeit,
  Familie), die im Filter ein- und ausgeblendet werden kann, und **wer bringt oder abholt** (🚗). Auf Wunsch
  trägt der Editor das Abholen als eigenen Termin am Ende ein.
- **Überschneidungen** zeitlich begrenzter Termine am selben Tag sind mit ⚠️ markiert – der volle Nachmittag
  mit zwei Fahrten fällt sofort auf. Termine über 12 Stunden (z. B. ein Besuch über mehrere Tage) zählen nicht.

## Benachrichtigungen

- **Erinnerung vor einem Termin** (5 Minuten bis 1 Tag): Sie geht an alle Beteiligten und die Person, die
  bringt oder abholt; ohne Beteiligte an alle. Nur für Termine im eigenen Kalender des Planers.
- **Wochenvorschau**: an einem wählbaren Tag und zu einer Uhrzeit (Standard: Sonntag 18 Uhr) bekommen die
  Erwachsenen die nächsten sieben Tage – Termine der gezeigten Kalender, Kita-Schließtage, Geburtstage,
  wer fährt und wo sich Termine überschneiden. „Vorschau jetzt senden“ schickt sie sofort.
- Wohin: automatisch an die Handys mit der Home-Assistant-App, die zum Home-Assistant-Konto der Person
  gehören (iPhone/Android vor iPad und Mac). In den Einstellungen lässt sich pro Person ein anderes Gerät oder
  „Keine“ wählen; „Test senden“ prüft, ob es ankommt.

## Essen

- **Rezept per Link übernehmen**: Home Assistant liest die Seite (schema.org-Rezept, z. B. Chefkoch) und füllt
  das Formular; gespeichert wird erst nach dem Prüfen. Abgerufen werden nur öffentliche Seiten im Internet
  (keine Adressen im Heimnetz, höchstens 3 Weiterleitungen, 10 Sekunden, 3 MB).
- **Wochenplan**: pro Tag Mittag und Abend, mit Rezept (und Portionen) oder einfach Text („Reste“). Bei geplanten
  Rezepten steht, wie viele Zutaten noch nicht auf der Liste sind; Salz, Öl & Co. zählen nicht.
- **Auf die Einkaufsliste**: aus einem Rezept, einem geplanten Essen oder der ganzen Woche (ab heute).
  Mengen werden zusammengezählt, Stückzahlen aufgerundet; was schon auf der Liste steht oder zum Vorrat gehört,
  ist vorher abgehakt.
- **Sensor „<Familie> Essen heute“** (z. B. `sensor.familie_berger_essen_heute`): Zustand ist das Abendessen
  (sonst das Mittagessen), Attribute `lunch`, `dinner`, `tomorrow_lunch`, `tomorrow_dinner` – etwa für eine
  Ansage am Morgen oder eine Dashboard-Karte.

## Aufgaben und Belohnungen

- Erwachsene legen Aufgaben an: wer (eine Person, **abwechselnd** in fester Reihenfolge oder **wer Zeit hat**),
  wie oft, an welchen Tagen, wann am Tag und wie viele Sterne es gibt.
- **Abhaken dürfen alle**, auch Kinder am Wandtablet. Die Sterne bekommt, wer dran war; bei „wer Zeit hat“
  das Profil, das gerade vorne ist. Eine einmalige Aufgabe bleibt auf der Liste, bis sie erledigt ist.
- Auf breiten Bildschirmen (Wandtablet quer) wird „Heute“ zur **Tafel** mit einer Spalte pro Person.
  Erwachsene ziehen eine Aufgabe in die Spalte von jemand anderem (am Touchscreen: kurz halten, dann ziehen) –
  nur für diesen Tag oder ab jetzt immer.
- **Belohnungen**: pro Kind ein Ziel mit Sternpreis und Fortschrittsbalken. Einlösen dürfen nur Erwachsene;
  Home Assistant prüft, ob genug Sterne gespart sind. Gelöschte Aufgaben nehmen verdiente Sterne nicht mit.
- **To-do-Entität „<Familie> Aufgaben heute“** (z. B. `todo.familie_berger_aufgaben_heute`): die Aufgaben des
  Tages mit Namen, wer dran ist – zum Abhaken aus einer Karte oder per Sprache.

## Mittagessen in der Kita

Unter **Essen → Wochenplan** „Mittags in der Kita? Einstellen“ antippen und die Kita-Tage wählen (meist Mo–Fr).
An diesen Tagen steht beim Mittag nur „Kita“ – nichts zu planen. An **Feiertagen** (eintägige Einträge eines
Feiertagskalenders; Schulferien zählen nicht) und an **Schließtagen** wird das Mittag wieder ein normales Feld
mit „Kita zu“. Schließtage sind Termine in einem der gewählten Kalender, deren Titel „Kita geschlossen“ enthält
(die Wörter lassen sich ändern). An Schließtagen zeigen die Kita-Boxen keine Boxen, und der Einkauf für nächste
Woche lässt diese Tage aus.

## Erinnerungen (iOS)

iOS-Erinnerungen kommen über die CalDAV-Integration (iCloud-Konto) als To-do-Listen in Home Assistant. Auf der
**Einstellungen** wählt ihr, welche Liste wem gehört oder für alle gilt. Jede
Person sieht dann ihre offenen Erinnerungen (früheste Fälligkeit zuerst, Überfälliges rot) und die der Familie;
Abhaken hakt sie auch auf dem iPhone ab.

Auf der Startseite steht eine kurze Vorschau. Alle Erinnerungen stehen unter **Aufgaben → Erinnerungen**, nach
Fälligkeit gruppiert (überfällig, heute, morgen, diese Woche, später, ohne Datum) und mit der Person oben
gefiltert. Dort lassen sich Erinnerungen anlegen, umbenennen, mit Datum und Uhrzeit versehen, in eine andere
Liste verschieben, abhaken und löschen – die Änderungen landen direkt in der Liste, also auch auf dem iPhone.

## Aufgaben in die Erinnerungen

Unter **Einstellungen** bekommt jede Person auf Wunsch eine To-do-Liste, z. B. ihre
iOS-Erinnerungen. Der Planer schreibt dort ihre Aufgaben der nächsten 7 Tage hinein, jeweils fällig an ihrem Tag
(„🗑️ Müll rausbringen“). Abhaken auf dem iPhone hakt sie im Planer ab – mit Sternen – und umgekehrt; verschobene,
gelöschte und vergangene Aufgaben verschwinden wieder. Andere Einträge der Liste fasst der Planer nicht an.

## Geburtstage

Unter **Familie → Geburtstage** einmal eintragen (Name, Datum, Geburtsjahr darf fehlen). Sie erscheinen jedes Jahr
im Kalender („🎂 Oma Erika (71)“, auch im Kalender-Eintrag des Planers in Home Assistant) und zwei Wochen vorher
auf der Startseite.

**Aus den iPhone-Kontakten übernehmen:** Die Aktion `family_planner.set_birthday` (Name, Datum `JJJJ-MM-TT`)
legt einen Geburtstag an oder ändert einen gleichnamigen – mehrfaches Übertragen macht keine Doppelten.
Anreden wie „Herr“ oder „Frau“ lässt der Planer weg. Ein Spitzname (`nickname`, z. B. „Oma Gisi“) wird statt des
Namens angezeigt; ein leerer lässt einen im Planer eingetragenen stehen.
Eine Automation mit Webhook genügt:

```yaml
alias: Geburtstage vom iPhone übernehmen
mode: queued
max: 500
triggers:
  - trigger: webhook
    webhook_id: geburtstage-EIGENE-ZUFALLSZEICHEN
    allowed_methods: [POST]
    local_only: false
actions:
  - action: family_planner.set_birthday
    data:
      name: "{{ trigger.json.name }}"
      date: "{{ trigger.json.birthday }}"
```

Kurzbefehl: *Kontakte suchen* → *Wiederholen mit jedem Objekt* → *Wenn* Geburtstag hat einen beliebigen Wert →
*Datum formatieren* (Eigenes: `yyyy-MM-dd`) → *Inhalte von URL abrufen* (POST, JSON: `name`, `birthday`) an
`https://<Fernzugriff>/api/webhook/geburtstage-EIGENE-ZUFALLSZEICHEN`. Kontakte ohne Geburtsjahr (Apple speichert
sie als 1604) erscheinen ohne Alter.

## Kita-Boxen

Unter **Essen → Kita-Boxen** einen Plan als Excel-Datei (.xlsx) importieren. Erkannt wird pro Blatt eine
Titelzeile, dann Blöcke „Woche 1“, „Woche 2“ … mit einer Kopfzeile *Box, Kind, Montag … Freitag*; Zellen mit
mehreren Zeilen werden zu mehreren Dingen, ein ★ markiert etwas Neues. Monatsnamen in den Zeilen unter dem Titel
(„Oktober bis April“) machen daraus einen Saisonplan; Blätter ohne Wochen werden zu Packregeln und Tipps.
Die Datei wird im Browser gelesen und verlässt das Gerät nicht – an Home Assistant geht nur der erkannte Plan.
Beim Import ordnet ihr die Kinder den Profilen zu und sagt, welche Woche gerade ist.

## Abgleich mit Bring!

Die Einkaufsliste kann mit einer Bring!-Liste (oder jeder anderen To-do-Liste in Home Assistant) in beide
Richtungen gleich gehalten werden: neue, abgehakte, geänderte und gelöschte Artikel.

1. Bring! in Home Assistant einrichten (Einstellungen → Geräte & Dienste → Bring!). Jede Bring!-Liste wird
   eine To-do-Liste.
2. Im Panel unter **Einkauf** auf ⟳ tippen (nur Erwachsene) und die Liste wählen.

Mengen stehen in Bring! unter dem Artikel („Milch“ – „2 l“). Beim ersten Abgleich werden gleichnamige Artikel
zusammengelegt, der Rest kommt auf die jeweils andere Seite. Der Familienplaner braucht dafür keine Bring!-
Zugangsdaten, er spricht nur mit der To-do-Liste in Home Assistant. Was in der Bring!-App dazukommt, erscheint
nach ein bis zwei Minuten (so oft fragt Home Assistant Bring! ab); vom Planer nach Bring! geht es sofort.

## Einkaufsliste in Home Assistant

Die Liste ist zugleich die To-do-Entität **„<Familie> Einkaufsliste“** (z. B.
`todo.familie_berger_einkaufsliste`): sichtbar unter **To-do-Listen**, nutzbar in Karten und Automationen.

- Neue Einträge über `todo.add_item` verhalten sich wie im Panel: „3 Bananen“ wird Bananen mit Menge 3 und
  landet bei Obst & Gemüse; steht der Artikel schon offen auf der Liste, wird nur die Menge angepasst; liegt er
  „im Wagen“, kommt er zurück.
- **Assist**: Damit „Setz Milch auf die Einkaufsliste“ diese Liste trifft, der Entität unter
  **Einstellungen → Sprachassistenten → Entitäten freigeben** den Alias **Einkaufsliste** geben. Nutzt ihr
  die eingebaute Home-Assistant-Einkaufsliste nicht mehr, sie dort entfernen, damit es keine zwei gleichen
  Namen gibt.

## Daten

Alles liegt in `.storage/family_planner.<id>` und ist damit in jeder Home-Assistant-Sicherung enthalten.
Die Diagnose enthält nur Anzahlen, keine Namen. Wird die Integration gelöscht, werden die Daten mit gelöscht.

## Entwicklung

- `custom_components/family_planner` – Integration (Python): `store.py` hält und speichert die Daten und ist
  die einzige Stelle, die schreibt; `websocket.py` ist die Schnittstelle des Panels mit den Rechten;
  `logic/` enthält reine Logik ohne Home Assistant.
- `frontend` – Panel in **Lit + TypeScript**. `npm run build` baut nach
  `custom_components/family_planner/frontend/` (die gebauten Dateien gehören ins Repository, der Marketplace
  lädt sie unverändert). `npm run check` = Typprüfung, Tests, Build.
- `frontend/preview` – Panel ohne Home Assistant mit Beispieldaten: `node preview/build.mjs`, dann
  `preview/dist` mit einem kleinen Webserver öffnen (`?tablet`, `?fresh`, `?dark`).
- Mengen werden im Backend (Python) und im Panel (TypeScript) gleich gelesen und addiert; beide prüfen gegen
  `tests/fixtures/quantity.json`.
- Tests: `python -m pytest` (mit `pytest-homeassistant-custom-component`) und `npm test` in `frontend`.
- Version in `manifest.json` und `const.py` erhöhen; die Pipeline legt das Release automatisch an.
