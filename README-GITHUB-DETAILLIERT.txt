FLYMUSIC – WEBSITEPAKET
========================

WICHTIG: Diese ZIP-Datei enthält die vollständige Website. Es gibt KEINEN separaten
assets-Ordner und KEINE Bilddateien, die einzeln hochgeladen werden müssen.
Die beiden gelieferten Designmotive sind direkt in den HTML-/CSS-Dateien eingebettet.

DATEIEN IN DIESER ZIP
---------------------
index.html       Startseite
leistungen.html  Unsere Leistungen – Bühnenbild liegt HINTER den Texten
kontakt.html     Kontaktseite
impressum.html   Impressum
datenschutz.html Datenschutzhinweise
styles.css       Gestaltung und Animationen

SO MUSS ES IN GITHUB AUSSEHEN
-----------------------------
Alle sechs Dateien müssen direkt im obersten Verzeichnis (Root) des Repositorys liegen.
NICHT in einem Unterordner ablegen. NICHT nur die ZIP-Datei hochladen.

Richtig:
  Repository/
    index.html
    leistungen.html
    kontakt.html
    impressum.html
    datenschutz.html
    styles.css

Falsch:
  Repository/
    Flymusic-Website/
      index.html
      styles.css

SCHRITT FÜR SCHRITT: DATEIEN ERSETZEN
-------------------------------------
1. ZIP auf dem Computer herunterladen.
2. ZIP mit Doppelklick entpacken. Es öffnet sich ein Ordner mit den sechs Dateien.
3. GitHub im Browser öffnen und das Flymusic-Repository aufrufen.
4. Vorhandene Dateien sichern: Repository öffnen und über Code > Download ZIP eine
   Sicherheitskopie herunterladen.
5. Im Repository auf Add file > Upload files klicken.
6. Aus dem entpackten Flymusic-Ordner ALLE sechs Dateien markieren und in den
   Upload-Bereich ziehen.
7. GitHub fragt, ob vorhandene Dateien ersetzt werden sollen bzw. zeigt Änderungen.
   Darauf achten, dass die Dateien im Hauptverzeichnis landen.
8. Unten bei Commit changes eine kurze Nachricht eingeben, z. B.
   "Flymusic Website aktualisiert".
9. Commit changes anklicken.
10. Zwei bis fünf Minuten warten, bis GitHub Pages die Seite neu veröffentlicht hat.

WICHTIGE KONTROLLE
------------------
- index.html liegt direkt im Repository-Hauptverzeichnis.
- styles.css liegt im selben Verzeichnis wie index.html.
- leistungen.html, kontakt.html, impressum.html und datenschutz.html liegen ebenfalls
  direkt daneben.
- Keine Dateien in einen assets-Ordner verschieben.
- Die ZIP-Datei selbst NICHT als einzelne Datei in GitHub hochladen.

WAS AUF DER LEISTUNGSSEITE PASSIERT
-----------------------------------
Das Konzert-/Bühnenmotiv ist ein Hintergrund über den gesamten Inhaltsbereich.
Die Texte werden darüber gelegt. Das Motiv ist ein echtes, eingebettetes Bild-Element
hinter dem Inhalt und nicht mehr ein Bildblock oberhalb des Textes. Dadurch wird
verhindert, dass die Texte unter dem Motiv verschwinden oder die Hintergrundebene
durch negative CSS-z-index-Werte hinter dem Seitenhintergrund landet.
Die Seite verwendet eine normale CSS-Klassensteuerung und keinen :has()-Selektor.

WENN DIE SEITE NACH DEM COMMIT LEER ODER ALT AUSSIEHT
-----------------------------------------------------
1. Prüfen, ob wirklich alle sechs Dateien ersetzt wurden.
2. Prüfen, ob index.html und styles.css im Root liegen.
3. Die Domain erneut laden.
4. Im Browser einen harten Neuladevorgang durchführen (am Computer meist
   Strg+F5 bzw. Cmd+Shift+R). Auf dem iPhone Safari den Tab neu laden; ggf.
   Website-Daten/Cache erst dann löschen, wenn nötig.
5. Wenn es weiterhin leer ist: Screenshot vom GitHub-Dateiverzeichnis und von
   GitHub Pages > Build and deployment schicken. Dann lässt sich erkennen, ob
   ein falscher Ordner oder ein fehlgeschlagener Build vorliegt.

HINWEISE
--------
- Diese ZIP-Datei ändert NICHT automatisch die veröffentlichte Website. Sie müssen
  die entpackten Dateien in GitHub hochladen und committen.
- Das Kontaktformular benötigt weiterhin eine serverseitige Versandlösung bzw.
  eine passende STRATO-/Formularintegration, bevor Nachrichten tatsächlich an
  info@flymusicgermany.de zugestellt werden.
- Rechtliche Texte sollten anhand der tatsächlichen Datenverarbeitung und des
  Hosting-Vertrags geprüft werden.


KORREKTUR STARTSEITE (NEUE VERSION)
-----------------------------------
Auf der Startseite sind jetzt zusätzlich zum Bildmotiv drei sichtbare, echte
Navigationslinks unterhalb des Logos vorhanden: Home, Unsere Leistungen und Kontakt.
Sie führen direkt zu index.html, leistungen.html und kontakt.html.
Der Footer wird nicht mehr mit margin-top:auto an das Ende eines künstlich
aufgefüllten leeren Bereichs gedrückt. Dadurch sollte die große schwarze Leerfläche
auf Mobilgeräten verschwinden. Bitte alle Dateien aus dieser ZIP erneut hochladen,
nicht nur index.html, damit CSS und HTML zusammenpassen.
