# Die Wortdetektive – Die geheime Sprachakademie
Version 1.0 · Deutsch, Klasse 2 · 165 Aufgaben in sechs Lernwelten.

## Sofort ausprobieren
Die separate HTML-Datei öffnen oder im Projektordner `python -m http.server 8765 --directory public` ausführen. Im Browser localhost:8765 öffnen und Demo auswählen. Die Demo speichert ausschließlich den fiktiven Silberfuchs lokal; keine realen Kinder verwenden.

## Netlify: vollständiger Betrieb
1. Das Projekt in ein privates Git-Repository legen und in Netlify importieren. Root ist der Ordner mit netlify.toml. Netlify installiert pg; public wird veröffentlicht und netlify/functions/api.mjs als Funktion gebündelt. .netlify und .env nicht einchecken.
2. Eine PostgreSQL-Datenbank einrichten (z.B. Supabase, möglichst EU-Region). schema.sql über den SQL-Editor ausführen. Keinen öffentlichen Tabellenzugriff erlauben; einen separaten Datenbanknutzer mit Zugriff auf die App-Tabellen verwenden. TLS und sichere Verbindungsdaten verwenden.
3. Im Netlify-Projekt die geheimen Funktions-Umgebungsvariablen DATABASE_URL (PostgreSQL-Verbindungsstring) und ADMIN_PASSWORD (zufällig, mindestens 14 Zeichen, besser 24) konfigurieren. Nicht in Clientcode, Git oder Chat eintragen. Neu deployen.
4. Als Alias Lehrkraft mit dem Passwort anmelden; fiktiven Alias Silberfuchs und eine zufällige vierstellige PIN anlegen. Auf zwei Geräten anmelden, eine Aufgabe lösen und auf Gerät 2 nach erneuter Anmeldung prüfen. Falsche PIN, Abmeldung, Schülerzugriff auf Lehrkraft-Funktion, Import und PIN-Rücksetzung prüfen. Erst danach echte Aliasse verwenden.
5. Prüfen, ob die schulische Freigabe für pseudonymisierte Lernfortschritte, Hosting und Aufbewahrung vorliegt. Keine Klarnamen oder Freitextantworten speichern. Regelmäßig Datensätze und alte Sessions/Limits bereinigen.
6. Erst nach dauerhaft erfolgreichem Deploy QR-Code mit verifizierter öffentlicher URL generieren und mit einem zweiten Gerät scannen. Temporäre Drop-URL nicht als Klassenraum-QR verwenden.

## Erweiterung
Im Lehrkraftbüro können Aufgaben mit Welt, Level (1–99), Frage, Lesetext, Musterlösung, Hinweis und Typ ergänzt und als JSON exportiert/importiert werden. Beispiel:
```json
[{"world":"laut","level":4,"q":"Korrigiere den Satz.","s":"max sieht eine hexe.","a":"Max sieht eine Hexe.","h":"Achte auf Namen und Nomen.","type":"text"}]
```
Neue Lernwelten lassen sich in public/tasks.js im worlds-Array und in der Servervalidierung validTask ergänzen. Aufgaben-IDs bestehender Aufgaben nicht verändern. Aufgaben können im Quellcode bearbeitet werden; der Lehrkraft-Editor ergänzt bislang Aufgaben, bearbeitet/löscht vorhandene nicht.
Offene Antworten und Abschreiben werden anhand einer Musterlösung selbst kontrolliert; keine KI-Bewertung. Automatische Textkorrektur vergleicht nach Normalisierung von Leerzeichen. Alternative gültige Antworten sind möglich. Kein öffentlicher Wettbewerb. Die Kinder können jedes Level frei wählen.
## Teststatus
Quellcode-Syntax und 165 eindeutige Aufgaben-IDs geprüft. Online-Datenbank, Hosting, geräteübergreifende Spielstände und Lehrkraftfunktionen müssen nach Einrichtung getestet werden. Keine Produktionsfreigabe vor diesen Tests.
