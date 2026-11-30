FLYMUSIC BOOKING – NEUAUFBAU DER WEBSITE
========================================

Dies ist ein eigenständiger Neuaufbau nach den eingesendeten Designvorlagen.
Die Vorlagen selbst werden NICHT als Website-Hintergrund oder fertiger Screenshot benutzt.
Die Startseite wird aus HTML/CSS aufgebaut: echte Navigation, originales Logo,
CSS-Lichtschein und langsam bewegte Lichtbahn. Die Leistungsseite nutzt ein separates
Konzert-/Bühnenfoto als Hintergrundebene; die Texte und drei Leistungsbereiche liegen
als echte HTML-Elemente darüber.

DATEIEN (ALLE DIREKT IM ROOT)
-----------------------------
index.html       Startseite
leistungen.html  Unsere Leistungen mit vollständigem Vorstellungstext und drei Punkten
kontakt.html     Kontaktseite mit mailto-Formular
impressum.html   Impressum
datenschutz.html Datenschutzerklärung (Entwurf auf Basis der bekannten Funktionen)
styles.css       Gesamtes Design, responsive Layout und Lichtanimationen
script.js        sanfte Einblendanimationen

BILDER UND ASSETS
-----------------
Es gibt KEINEN separaten assets-Ordner.
Das originale Flymusic-Logo und das Bühnenfoto sind direkt in den HTML-/CSS-Dateien
eingebettet. Deshalb kann GitHub keine Bilddateien verlieren, wenn nur die sechs
Website-Dateien plus script.js hochgeladen werden.

WICHTIG ZUM KONTAKTFORMULAR
---------------------------
Das Formular öffnet beim Absenden das lokale E-Mail-Programm mit einer vorbereiteten
Nachricht an info@flymusicgermany.de. Es versendet nicht still im Hintergrund.
Das ist die einfache Zwischenlösung, bis ein serverseitiger Mailversand eingerichtet ist.

UPLOAD AUF GITHUB
-----------------
1. ZIP entpacken.
2. Im entpackten Ordner alle sieben Dateien markieren.
3. Im GitHub-Repository auf Add file > Upload files gehen.
4. Alle sieben Dateien gemeinsam hochladen; sie müssen direkt neben dem bisherigen
   index.html im obersten Repository-Verzeichnis liegen.
5. Änderungen committen.
6. Nach dem GitHub-Pages-Build die Domain neu laden. Bei alten Darstellungen Cache
   umgehen (Desktop: Cmd+Shift+R / Strg+F5; iPhone: Seite neu laden).

BITTE BEACHTEN
--------------
Diese ZIP-Datei veröffentlicht nichts automatisch. Sie ersetzt die Website erst,
wenn die Dateien im richtigen GitHub-Repository hochgeladen und committet wurden.
Impressum und Datenschutz sind anhand der bisher mitgeteilten Daten vorbereitet,
aber keine Rechtsberatung und keine Garantie rechtlicher Vollständigkeit.
