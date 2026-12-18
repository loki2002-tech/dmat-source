// Translate interface text only. Keep test stimuli, responses and answer keys intact.
const german = new Map()
function translations(lines) {
  for (let line of lines.trim().split('\n')) {
    let [en, de] = line.split('|')
    if (en && de) {
      german.set(en, de)
      german.set(en + ' ↗', de + ' ↗')
    }
  }
}
translations(`
Need a hint?|Brauchst du einen Hinweis?
Overview|Übersicht
Study plan|Lernplan
Practice tests|Übungstests
Study guide|Lernhilfe
Resources|Materialien
Review|Auswertung
Setup|Einstellungen
Learn German|Deutsch lernen
Study Desk|Lernportal
Independent exam preparation|Unabhängige Prüfungsvorbereitung
Official dMAT site|Offizielle dMAT-Website
Digital Master Test   /   India|Digital Master Test · Indien
Your dMAT preparation|Deine dMAT-Vorbereitung
Find your starting point with 15 questions across all four test areas.|Teste deinen aktuellen Stand mit 15 Fragen aus allen vier Prüfungsbereichen.
Continue your study plan or choose a section to practise at your own pace.|Setze deinen Lernplan fort oder übe einen Bereich in deinem eigenen Tempo.
Start diagnostic →|Einstufungstest starten →
Resume session →|Sitzung fortsetzen →
Continue studying →|Weiterlernen →
Test date|Prüfungstermin
Registration deadline|Anmeldeschluss
Days remaining|Verbleibende Tage
Study day|Lerntag
Change plan|Plan ändern
Practice by section|Nach Bereich üben
All practice tests →|Alle Übungstests →
Figure Sequences|Figurenfolgen
Mathematical Equations|Mathematische Gleichungen
Latin Squares|Lateinische Quadrate
General Academic|Allgemeines Fachmodul
Ready to practise|Jetzt üben
20 tasks · 25 min|20 Aufgaben · 25 Min.
60 questions · 90 min|60 Fragen · 90 Min.
Today’s checklist|Heutige Aufgaben
Full plan →|Zum Lernplan →
Study resources|Lernmaterialien
Video lessons|Videolektionen
How the digital exam works|Ablauf der digitalen Prüfung
▶ Open videos|▶ Videos ansehen
Official sample questions|Offizielle Beispielaufgaben
Revision PDF ↓|Merkblätter (PDF, Englisch) ↓
Review mistakes|Fehler wiederholen
due|fällig
Watch before practice|Vor dem Üben ansehen
Exam introduction|Einführung zur Prüfung
Academic walkthrough|Einführung ins Fachmodul
Next day →|Nächster Tag →
← Previous|← Zurück
Check registration, passport and portal|Anmeldung, Reisepass und Portal prüfen
Read the official Core instructions|Offizielle Hinweise zum Kernmodul lesen
Watch five official walkthroughs|Fünf offizielle Einführungsvideos ansehen
Read the academic guide|Lernhilfe zum Fachmodul lesen
Take the 15-question diagnostic|Einstufungstest mit 15 Fragen machen
Check answers and tag mistakes|Antworten prüfen und Fehler zuordnen
Work through official examples|Offizielle Beispiele bearbeiten
Official vector exercises|Offizielle Vektoraufgaben
Official equations|Offizielle Gleichungsaufgaben
Official Latin squares|Offizielle lateinische Quadrate
Official academic cases 2–4|Offizielle Fallbeispiele 2–4
Try the portal demo|Demo im Portal ausprobieren
Review weak fields|Schwächere Themen wiederholen
Review the solving method|Lösungsweg wiederholen
Mental arithmetic and recall|Kopfrechnen und Wiederholen
Practise your weakest Core skill|Schwächsten Bereich des Kernmoduls üben
Tag mistakes and retry due items|Fehler zuordnen und fällige Aufgaben wiederholen
Compare official solutions|Mit den offiziellen Lösungen vergleichen
Check passport and route, then rest|Reisepass und Anfahrt prüfen, dann ausruhen
Easy Latin Squares · 20 minutes maximum|Einfache lateinische Quadrate · höchstens 20 Minuten
Mental arithmetic|Kopfrechnen
Skim method sheets|Merkblätter durchsehen
Review slow answers|Langsame Antworten nacharbeiten
Review all three sections|Alle drei Bereiche wiederholen
Check exam-day rules|Prüfungsregeln prüfen
Practise difficult methods|Schwierige Methoden üben
Retry mistakes and slow answers|Fehler und langsame Aufgaben erneut bearbeiten
Review the two most frequent causes|Die zwei häufigsten Fehlerursachen prüfen
Study the weakest Core method|Die schwierigste Methode im Kernmodul wiederholen
Review and correct the slowest tasks|Die längsten Aufgaben prüfen und korrigieren
Confirm dates|Termine prüfen
Your selected day|Gewählter Lerntag
Today|Heute
Calendar ↓|Kalender ↓
Daily schedule|Tagesübersicht
Personal training targets|Persönliche Lernziele
Area|Bereich
Now|Aktuell
Final|Zum Schluss
Choose your schedule|Lernplan wählen
Custom exam date|Eigener Prüfungstermin
Changing plans keeps your scores and saves each checklist separately.|Deine Ergebnisse bleiben erhalten. Jeder Plan hat eine eigene Aufgabenliste.
Close|Schließen
15-question diagnostic|Einstufungstest mit 15 Fragen
20 min 15 s · all four areas|20 Min. 15 Sek. · alle vier Bereiche
Start diagnostic|Einstufungstest starten
Daily set · 24 min|Tagesübung · 24 Min.
Mental maths · 5 min|Kopfrechnen · 5 Min.
Fresh Core practice|Neue Übungen zum Kernmodul
Section tests & drills|Teiltests und Übungen
Full-length mocks|Vollständige Probetests
Start mock →|Probetest starten →
Academic passage library|Aufgabentexte zum Fachmodul
Original short drills|Kurzübungen
Choose difficulty|Schwierigkeit wählen
Timed sections|Teiltests mit Zeitlimit
Learn|Lernen
Timed|Mit Zeitlimit
Untimed|Ohne Zeitlimit
Foundation|Grundlagen
Intermediate|Mittelstufe
Advanced|Fortgeschritten
Stretch|Zusatztraining
Foundation mix|Grundlagen
Intermediate and advanced|Mittelstufe und Fortgeschrittene
Advanced and stretch|Fortgeschrittene und Zusatztraining
Transfer practice|Transferaufgaben
Reading data|Daten lesen
Multi-step reasoning|Mehrstufige Lösungswege
Comparing models|Modelle vergleichen
Applied analysis|Angewandte Analyse
Advanced rehearsal|Fortgeschrittene Prüfungssimulation
Stretch rehearsal|Anspruchsvolle Prüfungssimulation
Browse all passages|Alle Texte ansehen
Study desk|Lernportal
Work mentally · No notes · Flag and return if stuck.|Im Kopf lösen · Keine Notizen · Schwierige Aufgaben markieren und später bearbeiten.
☆ Flag|☆ Markieren
★ Flagged|★ Markiert
☆ Save|☆ Merken
★ Saved|★ Gemerkt
Next →|Weiter →
← Back|← Zurück
Submit section|Teiltest abgeben
Finish session|Sitzung beenden
Submit this section?|Teiltest abgeben?
Submit|Abgeben
Keep working|Weiterarbeiten
Question navigator ·|Aufgabenübersicht ·
Check answer|Antwort prüfen
Correct|Richtig
Show answer|Antwort anzeigen
30-minute break|30 Minuten Pause
The General Academic section starts when the timer reaches zero.|Nach Ablauf der Zeit beginnt das allgemeine Fachmodul.
End break early|Pause vorzeitig beenden
Replace the current session? Unsubmitted answers will be lost.|Laufende Sitzung ersetzen? Noch nicht abgegebene Antworten gehen verloren.
Print method sheets|Merkblätter drucken
Digital Master Test · Core and General Academic Module|Digital Master Test · Kernmodul und allgemeines Fachmodul
Plan your pace|Zeit einteilen
Official exam instructions|Offizielle Prüfungshinweise
Learn with 3 examples|An 3 Beispielen lernen
5-item quiz|Kurztest mit 5 Aufgaben
Official examples|Offizielle Beispiele
Worked example|Rechenbeispiel
Review after every session|Nach jeder Sitzung wiederholen
Exercises|Übungen
Solutions|Lösungen
Watch walkthrough|Einführung ansehen
Choose a topic|Thema wählen
Topic|Thema
Start here|Einstieg
Academic fields|Fachgebiete
Watch on YouTube|Auf YouTube ansehen
▶ Watch on YouTube|▶ Auf YouTube ansehen
▶ Open official video|▶ Offizielles Video öffnen
Play here|Hier abspielen
Mark watched|Als gesehen markieren
✓ Watched|✓ Gesehen
Video not playing?|Video startet nicht?
Quick check|Kurze Wissensfrage
One-minute lesson|Ein-Minuten-Lektion
Official walkthroughs|Offizielle Einführungsvideos
Next lesson →|Nächste Lektion →
Next official video →|Nächstes offizielles Video →
Try 3 examples|3 Beispiele üben
Try 3 questions|3 Fragen beantworten
Try a practice passage|Einen Übungstext bearbeiten
Supplementary lesson|Ergänzende Lektion
Exam interface|Prüfungsoberfläche
Read MIT transcript (PDF)|MIT-Transkript lesen (PDF)
Browse topic videos|Videos nach Thema
Start with the test makers|Offizielle Unterlagen
Official India page|Offizielle Seite für Indien
Full preparation booklet|Vollständiges Vorbereitungsheft
Introduction video|Einführungsvideo
Participant portal|Teilnehmendenportal
Exercises, solutions and walkthroughs|Aufgaben, Lösungen und Videos
Extra reading|Weiterführende Literatur
Before your exam|Vor der Prüfung
APS India eligibility|APS-Voraussetzungen für Indien
Dates and registration|Termine und Anmeldung
Training progress|Lernfortschritt
No timing yet|Noch keine Zeitmessung
Goal met|Ziel erreicht
Review errors|Fehler prüfen
Work on speed|Tempo verbessern
Practise|Üben
Recent mock scores|Letzte Probetests
Practise saved questions|Gemerkte Aufgaben üben
Retry mistakes|Fehler wiederholen
Review due tasks|Fällige Aufgaben bearbeiten
Start practice|Übung starten
Next practice|Nächste Übung
Session history|Bisherige Sitzungen
Review answers|Antworten prüfen
← Results|← Ergebnisse
What happened?|Was war die Ursache?
Choose a cause|Ursache wählen
Retry|Erneut versuchen
Check each substitution|Einsetzungen prüfen
Follow the deductions|Schlussfolgerungen nachvollziehen
Compare the options|Optionen vergleichen
Exam setup|Prüfung und Einstellungen
Registration & exam day|Anmeldung und Prüfungstag
Study preferences|Darstellung
Dark mode|Dunkler Modus
Larger text|Größere Schrift
Reduce motion|Bewegungen reduzieren
Progress backup|Lernstand sichern
Download JSON|JSON herunterladen
Restore a Study Desk backup|Lernstand wiederherstellen
Register or sign in|Registrieren oder anmelden
Read the official FAQ|Offizielle FAQ lesen
Results and retakes|Ergebnisse und Wiederholungen
Download source code|Quellcode herunterladen
Check your degree and any APS transition rules|Studienabschluss und APS-Übergangsregeln prüfen
Match your name to your valid passport|Namen mit dem gültigen Reisepass abgleichen
Upload a passport-style photo to the portal|Passfoto im Portal hochladen
Pay and confirm your test centre and booking|Bezahlen und Buchung sowie Testzentrum bestätigen
Run the demo under Exam Preparation|Demo unter „Exam Preparation“ starten
Confirm reporting time, route and test-day instructions|Ankunftszeit, Anfahrt und Hinweise zum Testtag prüfen
Pack your original valid passport|Gültigen Reisepass im Original einpacken
Up to three hours of study daily. Shorter sessions near the exam leave time for rest. Full mocks need 30 extra minutes for the break when you include review.|Bis zu drei Lernstunden täglich. Kurz vor der Prüfung sind die Einheiten kürzer. Bei vollständigen Probetests mit Nachbereitung kommen 30 Minuten Pause hinzu.
Original practice · Work without notes. Each Core task has a 75-second pace guide. Allow about 90 seconds per academic question.|Übe ohne Notizen. Plane 75 Sekunden je Aufgabe im Kernmodul und etwa 90 Sekunden je Frage im Fachmodul ein. Die Aufgaben bleiben auf Englisch.
Each set builds ten tasks. Your last three sessions in a section guide its level. Try a timed set to measure speed. Rules and patterns can recur.|Jede Serie enthält zehn Aufgaben. Die letzten drei Sitzungen bestimmen die empfohlene Stufe. Übe mit Zeitlimit, um dein Tempo zu messen. Muster können sich wiederholen.
Each mock has 120 tasks and takes 3 h 15 min with the break. Timers keep running if you leave. Section tests share questions with the corresponding mock.|Jeder Probetest hat 120 Aufgaben und dauert mit Pause 3 Stunden und 15 Minuten. Die Uhr läuft auch beim Verlassen der Seite weiter. Teiltests nutzen die Aufgaben des jeweiligen Probetests.
Difficulty labels describe these exercises. The actual test may differ. Stretch includes extra figures and five-letter equations.|Die Stufen gelten für diese Übungen. Die echte Prüfung kann abweichen. Im Zusatztraining gibt es mehr Figuren und Gleichungen mit fünf Buchstaben.
Each field has five short cases and seven extended cases. Each set has six questions. Methods and wording can repeat. Mocks A–C use cases 2–4 and D–J use cases 6–12.|Jedes Fachgebiet enthält fünf kurze und sieben ausführliche Fälle mit je sechs Fragen. Lösungswege und Formulierungen können sich wiederholen. Die Tests A–C verwenden Fälle 2–4, D–J die Fälle 6–12.
10 tasks · 12 min 30 s timed. Learn mode gives instant feedback and explanation.|10 Aufgaben · 12 Min. 30 Sek. Im Lernmodus erhältst du sofort Rückmeldung.
10 tasks · 12 min 30 s timed. Learn mode gives instant feedback.|10 Aufgaben · 12 Min. 30 Sek. Im Lernmodus erhältst du sofort Rückmeldung.
Each Core subtest allows 25 minutes for 20 tasks. Aim for 5 tasks every 6 minutes 15 seconds. With about 60 academic questions in 90 minutes, budget roughly 90 seconds each, including passage reading.|Für jeden Kernteil hast du 25 Minuten für 20 Aufgaben. Versuche, in 6 Minuten und 15 Sekunden fünf Aufgaben zu lösen. Bei etwa 60 Fragen in 90 Minuten bleiben im Fachmodul rund 90 Sekunden pro Frage, einschließlich Lesezeit.
Practise mentally. Written notes are prohibited. Skip a sticking point, then return within the section. Wrong answers carry no deduction. Make an informed guess before time runs out.|Löse die Aufgaben im Kopf. Schriftliche Notizen sind untersagt. Überspringe schwierige Aufgaben und kehre im selben Teiltest zurück. Für falsche Antworten gibt es keinen Punktabzug. Rate vor Ablauf der Zeit, wenn du unsicher bist.
For each miss, decide whether you misread a condition, lacked a method or ran out of time. Explain the correct first step aloud. Retry the question tomorrow, then test the same skill on a different form three days later.|Prüfe bei jedem Fehler, ob du eine Bedingung überlesen hast, die Methode fehlte oder die Zeit knapp war. Erkläre den ersten Schritt laut. Wiederhole die Aufgabe morgen und löse drei Tage später eine ähnliche Aufgabe.
Try the official exercises first. Compare your reasoning with the solutions after you finish.|Bearbeite zuerst die offiziellen Aufgaben. Vergleiche deinen Lösungsweg anschließend mit den Musterlösungen.
Raw practice results only. Each complete task earns one point, with no deduction for mistakes. These results do not predict an official score.|Jede vollständig richtige Aufgabe zählt einen Punkt. Es gibt keinen Abzug für Fehler. Die Übungsergebnisse sagen den offiziellen Punktwert nicht voraus.
Use ☆ Save in a session or answer review to keep a question here.|Mit ☆ Merken kannst du hier Aufgaben aus einer Sitzung oder Auswertung speichern.
Missed, slow and flagged tasks return after 1, 3 and 7 days when solved on pace.|Bei rechtzeitiger Lösung kehren falsche, langsame und markierte Aufgaben nach 1, 3 und 7 Tagen zurück.
Missed, slow and flagged tasks return after 1, 3, 7 and 14 days when solved on pace. Tag causes below or in any result.|Falsche, langsame oder markierte Aufgaben wiederholst du nach 1, 3, 7 und 14 Tagen, wenn du sie rechtzeitig löst. Ordne Fehlerursachen hier oder in der Auswertung zu.
To transfer between devices, download your progress here, then open Setup on the other device and restore that file. Restore replaces the destination history. There is no automatic cloud sync.|Lade hier deinen Lernstand herunter und importiere die Datei auf dem anderen Gerät unter Einstellungen. Der Import ersetzt den dortigen Verlauf. Es gibt keine automatische Synchronisierung.
Use the arrow keys to navigate tasks and F to flag a question outside answer fields.|Wechsle mit den Pfeiltasten die Aufgabe und markiere sie mit F, solange kein Eingabefeld aktiv ist.
`)
const deLesson = [
  [
    'Eine Eigenschaft nach der anderen verfolgen',
    'Suche dieselbe Figur in allen vier Bildern. Zähle die zurückgelegten Felder und prüfe die Ausrichtung getrennt. Ein Dreieck kann nach oben zeigen und nach rechts wandern.',
    'Prüfe am Rand, ob die Figur abprallt oder dem Rand folgt. Achte auf wachsende Schrittweiten. Figuren können weder verschwinden noch einander überdecken.',
    'Ein Punkt startet oben links im 4 × 4-Gitter und wandert im Uhrzeigersinn am Rand entlang. Nach drei Schritten ist er oben rechts. Im fünften und sechsten Bild steht er ein und zwei Felder darunter.',
    'Sage beide Bilder voraus. Unterscheiden sich die Optionen nur in einem Detail, prüfe genau diese Farbe oder Drehung.',
  ],
  [
    'Auf eine Unbekannte reduzieren',
    'Beginne mit einem bekannten Wert oder einer kurzen Gleichung. Ersetze den Buchstaben überall. Addiere Gleichungen mit entgegengesetzten Termen. Jeder Buchstabe steht für eine ganze Zahl von 1 bis 20.',
    'Suche bei einem Produkt passende Faktoren. Für A × B = 24 und B − A = 2 passen 4 und 6. Bei 3 und 8 stimmt die Differenz nicht.',
    'Aus A + B = 17 und B − A = 5 folgt durch Addition 2B = 22. Damit ist B = 11 und A = 6. Prüfe Summe und Differenz.',
    'Setze die Ergebnisse in alle Ausgangsgleichungen ein. Bei einem Minus vor der Klammer wechseln alle Vorzeichen.',
  ],
  [
    'Zeile und Spalte gemeinsam prüfen',
    'Jeder der fünf Buchstaben kommt in jeder Zeile und Spalte genau einmal vor. Streiche gedanklich alle Buchstaben, die bereits in der Zielzeile oder Zielspalte stehen.',
    'Bleiben zwei Möglichkeiten, suche eine fast vollständige Nachbarzeile. Kann ein Buchstabe nur in einem Feld stehen, nutze diese Information für das Zielfeld.',
    'In der Zielzeile stehen B und D, in der Spalte A und B. Es bleiben C und E. Wenn in derselben Spalte ein anderes Feld C sein muss, bleibt für das Ziel E.',
    'Es gibt keine Sudoku-Blöcke. Buchstaben auf der Diagonale schließen keine Möglichkeit aus.',
  ],
  [
    'Aus dem Text eine Regel ableiten',
    'Lies die Frage, bestimme die Einheit und suche die passende Definition. Übersetze sie in eine Rechnung oder einen Vergleich. Nur eine von vier Antworten ist richtig.',
    'Vektoren addierst du komponentenweise. Das Skalarprodukt von (2, −3) und (4, 1) ist 2 × 4 − 3 × 1 = 5. Der hydrostatische Druck ist Dichte mal Erdbeschleunigung mal Tiefe. Addiere für den Absolutdruck den Oberflächendruck.',
    'Bei 600 Einheiten Bedarf und 100 Stück pro Bestellung sind sechs Bestellungen nötig. Bei gleichmäßigem Verbrauch bis auf null liegen durchschnittlich 50 Stück auf Lager. Mit 10 € pro Bestellung und 2 € Lagerkosten je Stück ist die Summe 6 × 10 € + 50 × 2 € = 160 €.',
    'Ein Zusammenhang beweist keine Ursache. Zufallszuteilung stärkt kausale Aussagen. Eine Zufallsstichprobe hilft bei der Verallgemeinerung. Die offiziellen Beispiele sind keine feste Themenliste.',
  ],
]
lessons.forEach((line, i) => line.forEach((text, j) => german.set(text, deLesson[i][j])))
const dayNames = [
  'Prüfung vorbereiten',
  'Regeln für Figuren erkennen',
  'Gleichungen und Gitter lösen',
  'Ausgangsniveau bestimmen',
  'Einsetzen und prüfen',
  'Schlussfolgerungen verknüpfen',
  'Eine Figur verfolgen',
  'Vier Unbekannte berechnen',
  'Zwei Figuren verfolgen',
  'Tempo prüfen',
  'Probetest A',
  'Zwei Hauptfehler bearbeiten',
  'Fünf Unbekannte berechnen',
  'Ähnliche Figuren vergleichen',
  'Genauigkeit im Gitter sichern',
  'Schwierigere Figuren üben',
  'Prüfungsreihenfolge üben',
  'Probetest B',
  'Buchung und Fehler prüfen',
  'Gleichungen verschiedener Stufen',
  'Figurenfolgen schneller lösen',
  'Gitter und Gleichungen kombinieren',
  'Langsame Aufgaben wiederholen',
  'Probetest C',
  'Fachmodul simulieren',
  'Schwachstellen gezielt üben',
  'Anspruchsvolles Kernmodul',
  'Kurze Serien mit Zeitlimit',
  'Prüfungstag vorbereiten',
  'Ausruhen und erholen',
]
const fieldDE = [
  'Mathematik',
  'Statistik',
  'Physik',
  'Chemie',
  'Wirtschaft',
  'Umwelt',
  'Informatik',
  'Betriebsabläufe',
  'Sozialwissenschaften',
  'Geisteswissenschaften',
]
;[...topics, ...fields].forEach((v, i) => german.set(v, [...dayNames, ...fieldDE][i]))
const germanPhrases = [
  'Start here',
  'How the digital exam works',
  ...topics,
  ...names,
  ...fields,
  ...tiers,
  'Academic walkthrough',
  'Exam introduction',
  'Video lessons',
  'Browse topic videos',
  'Mental arithmetic',
  'General Academic',
  'Exam interface',
].sort((a, b) => b.length - a.length)
translations(`
Diagnostic|Einstufungstest
Daily set|Tagesübung
Official|Offiziell
Supplementary lesson|Zusatzlektion
Misread|Verlesen
Rule missed|Regel übersehen
Arithmetic slip|Rechenfehler
Ran out of time|Zeit abgelaufen
Knowledge gap|Wissenslücke
Similar options|Ähnliche Optionen
Lucky guess|Zufallstreffer
Suggestions prioritise low accuracy and untested areas.|Vorschläge berücksichtigen niedrige Trefferquoten und noch nicht geübte Bereiche.
Watch in a new tab or select Play here to load the standard YouTube player.|Öffne das Video in einem neuen Tab oder lade mit „Hier abspielen“ den YouTube-Player.
Try the direct link above. If it plays there, keep this tab open for practice. Embedded players can be affected by browser privacy settings, DNS filters or publisher restrictions.|Öffne den direkten Link oben. Läuft das Video dort, lass diesen Tab zum Üben offen. Datenschutzoptionen, DNS-Filter oder der Anbieter können eingebettete Videos einschränken.
To check the network, try the same link on this device over mobile data. If only Wi-Fi fails, the network or DNS settings may be involved. If both fail, try another browser. You can continue below without video.|Teste denselben Link auf diesem Gerät mit mobilen Daten. Scheitert nur die WLAN-Verbindung, prüfe Netzwerk und DNS. Andernfalls versuche einen anderen Browser. Unten kannst du ohne Video weiterlernen.
Official g.a.s.t. materials for the Indian APS route. PDF links use viewer page numbers, including the cover.|Offizielle Materialien von g.a.s.t. für das indische APS-Verfahren. Die PDF-Seitenzahlen schließen das Deckblatt ein.
India · APS route · Official information checked 17 December 2026|Indien · APS-Verfahren · Angaben geprüft am 17. Dezember 2026
The initial requirement covers specified engineering, commerce, accounting, finance, economics and management degrees. Check the|Die Regelung gilt zunächst für bestimmte Abschlüsse in Ingenieurwesen, Handel, Rechnungswesen, Finanzen, Wirtschaft und Management. Prüfe die
APS India rules|Vorgaben von APS India
for your own application. Include your dMAT certificate with your APS documents when required.|für deine Bewerbung. Füge bei Bedarf dein dMAT-Zertifikat den APS-Unterlagen bei.
Use PayPal or a Visa or Mastercard credit card with 3D Secure. Debit cards are excluded. Cancellation by the deadline may incur a fee of up to 15%. After the deadline, no refund is due.|Zahle mit PayPal oder einer Kreditkarte von Visa oder Mastercard mit 3D Secure. Debitkarten werden nicht akzeptiert. Bei fristgerechter Stornierung können bis zu 15 % Gebühren anfallen. Danach gibt es keine Erstattung.
Each module has a scaled score from 0 to 200 and a percentile rank. Raw practice percentages cannot reliably predict either. Retakes are unlimited. The certificate generally remains valid indefinitely, but universities may set their own requirements.|Für jedes Modul gibt es 0 bis 200 Punkte und einen Prozentrang. Übungswerte sagen diese nicht zuverlässig voraus. Du darfst beliebig oft wiederholen. Das Zertifikat gilt grundsätzlich unbefristet. Hochschulen können eigene Vorgaben machen.
From your study plan. These percentages are practice goals only. Compare them with your latest answer per task.|Diese Prozentwerte sind persönliche Übungsziele. Vergleiche sie mit deiner letzten Antwort je Aufgabe.
Up to 40 recently timed answers per area, including drills. At least ten measured attempts are needed. Skipped tasks without recorded time are excluded. This is a practice indicator only.|Bis zu 40 zuletzt gemessene Antworten je Bereich, einschließlich Übungen. Mindestens zehn Zeitmessungen sind nötig. Übersprungene Aufgaben ohne Zeitmessung zählen nicht. Die Anzeige dient nur der Orientierung.
Expand a question to review the solution and tag the cause of an error.|Öffne eine Aufgabe, um die Lösung zu prüfen und den Fehlergrund auszuwählen.
Independent preparation · No affiliation with g.a.s.t. · Original drills and mock tests · Progress saved in this browser only ·|Unabhängige Vorbereitung · Keine Verbindung zu g.a.s.t. · Eigene Aufgaben und Probetests · Lernstand nur in diesem Browser gespeichert ·
`)
let locale = data.locale === 'de' ? 'de' : 'en'
function localDate(value) {
  return locale === 'de'
    ? new Date(value + ' 12:00:00').toLocaleDateString('de-DE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : value
}
function tr(value) {
  if (locale !== 'de') return value
  let s = value.trim()
  if (german.has(s)) return value.replace(s, german.get(s))
  let t = s
  for (let p of germanPhrases) if (t.includes(p)) t = t.replaceAll(p, german.get(p) || p)
  t = t
    .replace(/^Digital Master Test\s+\/\s+India$/, 'Digital Master Test / Indien')
    .replace(/^Day (\d+)/, 'Tag $1')
    .replace(/^(\d+)-day study plan/, 'Lernplan für $1 Tage')
    .replace(/^Week /, 'Woche ')
    .replace(/(\d+) days to go/, 'Noch $1 Tage')
    .replace('Register by', 'Anmeldung bis')
    .replace('Results ', 'Ergebnisse ')
    .replace('Mock ', 'Probetest ')
    .replace('Full mock ', 'Probetest ')
    .replace('Choose a topic', 'Thema wählen')
    .replace(' · playlist', ' · Wiedergabeliste')
    .replace('passage and review', 'Text und Auswertung')
    .replace('personal goals met', 'persönliche Ziele erreicht')
    .replace('of 4 persönliche', 'von 4 persönlichen')
    .replace('questions to revisit', 'Aufgaben zum Wiederholen')
    .replace('Mistake notebook', 'Fehlerheft')
    .replace('Top causes', 'Häufigste Ursachen')
    .replace('No tags yet', 'Noch keine Markierungen')
    .replace('Bookmarks', 'Gemerkt')
    .replace('accuracy', 'Trefferquote')
    .replace(' s avg', ' Sek. Ø')
    .replace('attempted correctly', 'richtig gelöst')
    .replace('watched', 'gesehen')
    .replace('Suggested', 'Empfohlen')
    .replace(' · stretch', ' · Zusatztraining')
    .replace('days left', 'Tage vorher')
    .replace(' days', ' Tage')
    .replace(' weeks', ' Wochen')
    .replace('questions ·', 'Fragen ·')
    .replace('tasks ·', 'Aufgaben ·')
    .replace(/^of (\d+)/, 'von $1')
    .replace('answered', 'beantwortet')
    .replace(
      'unanswered or incomplete. You cannot return to this section.',
      'offen oder unvollständig. Du kannst nicht zu diesem Teil zurückkehren.',
    )
    .replace(
      'unbeantwortet or incomplete. You cannot return to this section.',
      'offen oder unvollständig. Du kannst nicht zu diesem Teil zurückkehren.',
    )
    .replace(' due', ' fällig')
    .replace(/(\d+) min\b/g, '$1 Min.')
    .replace('allow 30 extra minutes for the break', '30 zusätzliche Minuten Pause einplanen')
  t = t
    .replace('Goal ', 'Ziel ')
    .replace('or faster', 'oder schneller')
    .replace(' measured', ' gemessen')
    .replace('Official ·', 'Offiziell ·')
    .replace(' Module on screen', ' am Bildschirm')
    .replace(' on screen', ' am Bildschirm')
    .replace('Header', 'Kopfzeile')
    .replace('Register by', 'Anmeldung bis')
    .replace('Fresh ', 'Neue Übungen · ')
    .replace('20 tasks', '20 Aufgaben')
    .replace(
      'Timer continues during navigation for timed sessions.',
      'Bei Tests läuft die Zeit beim Seitenwechsel weiter.',
    )
    .replace('Submit now?', 'Jetzt abgeben?')
    .replace('Core in order', 'Kernmodul in Prüfungsreihenfolge')
    .replace('per section', 'pro Teiltest')
    .replace('Fresh Core', 'Neue Kernaufgaben')
    .replace('12 questions', '12 Fragen')
  return t === s ? value : value.replace(s, t)
}
translations(`
These are official sample exercises. No verified past paper is included.|Dies sind offizielle Beispielaufgaben. Es ist keine bestätigte frühere Prüfung enthalten.
— sign in and open “Exam Preparation” for the interactive demo.|— melde dich an und öffne „Exam Preparation“ für die interaktive Demo.
Check your field and any transition rules with APS India. Verify current deadlines and centre availability before paying. The India page lists a valid passport as the accepted ID. Confirm reporting time and permitted items in your booking instructions.|Prüfe bei APS India dein Fachgebiet und mögliche Übergangsregeln. Prüfe vor dem Bezahlen Fristen und freie Plätze. Für Indien brauchst du einen gültigen Reisepass. Ankunftszeit und erlaubte Gegenstände findest du in den Buchungsunterlagen.
Official dMAT walkthrough · g.a.s.t.|Offizielle dMAT-Einführung · g.a.s.t.
Hindi video courses · हिन्दी|Videokurse auf Hindi · हिन्दी
Magnet Brains school-level refreshers. Select the named chapter on the course page. These are supplementary lessons.|Wiederholung von Schulwissen mit Magnet Brains. Wähle das angegebene Kapitel auf der Kursseite aus. Diese Lektionen sind ergänzend.
Vectors|Vektoren
Hydrostatics|Hydrostatik
Order quantity|Bestellmenge
Research strategies|Forschungsstrategien
General Academic Module on screen|Allgemeines Fachmodul am Bildschirm
Academic mock D · 60 questions|Probetest D zum Fachmodul · 60 Fragen
Stretch is extra training beyond the sample mix.|Das Zusatztraining geht über die Beispielaufgaben hinaus.
Timer continues during navigation for timed sessions.|Bei Tests läuft die Zeit auch beim Seitenwechsel weiter.
`)
const originalText = new WeakMap()
function localize(root) {
  if (!root || !globalThis.document?.createTreeWalker) return
  const walker = document.createTreeWalker(root, 4)
  while (walker.nextNode()) {
    let node = walker.currentNode,
      parent = node.parentElement
    if (
      !parent ||
      parent.closest(
        'script,style,svg,video,iframe,.choice,.quiz .stim,.quiz .answer,[data-lang],.quickLesson p,.recall p,.latin,.english,.germanPage',
      )
    )
      continue
    let source = originalText.get(node)
    if (!source) {
      source = node.data
      originalText.set(node, source)
    }
    let translated = tr(source)
    if (node.data !== translated) node.data = translated
  }
}
function switchHeader() {
  if (!document.documentElement) return
  document.documentElement.lang = locale
  document.title = locale === 'de' ? 'dMAT Lernportal · Indien' : 'dMAT Study Desk · India'
  document
    .querySelectorAll('[data-lang]')
    .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.lang === locale)))
}
function setLanguage(code) {
  locale = data.locale = code === 'de' ? 'de' : 'en'
  save()
  switchHeader()
  const basic = document.querySelector('.courseScreen .basicNav .primary')
  if (page === 8 && basic) basics([...basic.parentElement.children].indexOf(basic))
  else if (page === 0 || page === 1 || page === 8 || (page === 2 && document.querySelector('.clinic')))
    go(page, false)
  localize(document.body)
}
if (typeof MutationObserver !== 'undefined') {
  switchHeader()
  localize(document.body)
  new MutationObserver((changes) => {
    for (const c of changes)
      for (const el of c.addedNodes)
        if (el.nodeType === 1) localize(el)
        else if (el.nodeType === 3) localize(c.target)
  }).observe(document.body, { childList: true, subtree: true })
}
