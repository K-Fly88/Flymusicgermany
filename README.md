# FLYMUSIC – Website im neuen Referenzdesign

Dieses Paket setzt das gezeigte Design als **mehrseitige Website** um. Es ist keine einzige lange Scroll-Seite:
- `index.html` = eigenständige Startseite mit animiertem Original-Logo
- `leistungen.html` = eigenständige Seite „Unsere Leistungen“ mit dem vollständigen Booking-Text und drei separaten Leistungskarten
- `kontakt.html` = eigenständige Kontaktseite mit dunklem Formular und roten Akzenten
- `impressum.html` = eigenständige Impressumsseite
- `datenschutz.html` = eigenständige Datenschutzseite
- `styles.css` = gemeinsames Erscheinungsbild für alle Seiten

## Gestaltung
Das Design orientiert sich am bereitgestellten Bild: dunkle, atmosphärische Konzert-Optik, dezente Lichtbewegung, helle gut lesbare Schrift, feine rote Akzente und klare Navigation. Das Original-Logo bleibt eingebettet in der Startseite; es wird nicht in einem separaten Asset-Ordner abgelegt. Das FM-Zeichen bleibt rot; Rahmen und FLYMUSIC-Schriftzug bleiben schwarz wie im Original.

Auf der Startseite erhält das Logo eine leichte, elegante Bewegung und einen wandernden Glanz. Ein langsamer Lichtstrahl bewegt sich im Hintergrund. Auf den Unterseiten bleibt ebenfalls eine dezente, dauerhafte Lichtbewegung im Hintergrund. Die Booking-Texte und Leistungsbeschreibungen erscheinen nacheinander. Das Kontaktformular erhält rote Linien, Fokusrahmen und einen roten Sende-Button.

## So veröffentlichst du die Website mit GitHub Pages
GitHub „versteht“ keine Designbeschreibung in einer README-Datei und setzt sie nicht automatisch um. GitHub Pages zeigt exakt die HTML- und CSS-Dateien an. Deshalb müssen die Dateien aus diesem ZIP ersetzt werden:

1. ZIP auf deinem Computer entpacken.
2. Den Ordner `Flymusic-Website` öffnen.
3. Die Dateien `index.html`, `leistungen.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`, `styles.css` und `README.md` markieren.
4. Alle markierten Dateien direkt in das Hauptverzeichnis (Root) deines GitHub-Repositorys hochladen – nicht den Ordner `Flymusic-Website` als Unterordner hochladen.
5. Gleichnamige alte Dateien ersetzen. Vorher bei Bedarf eine Sicherung anlegen.
6. In GitHub „Commit changes“ auswählen.
7. Einige Minuten warten und die Website neu laden. Falls noch das alte Design erscheint, in Safari einen privaten Tab testen oder den Cache umgehen.

## Kontaktformular – wichtiger Hinweis
Die aktuelle Kontaktseite enthält die E-Mail-Adresse `info@flymusicgermany.de`. Das vorhandene Formular öffnet beim Absenden ein E-Mail-Programm (`mailto`). Es sendet nicht lautlos im Hintergrund an STRATO. Für den gewünschten direkten Versand ohne Öffnen einer Mail-App ist ein serverseitiger Formular-Endpunkt erforderlich, z. B. über STRATO-Webhosting/PHP. Das ist von der reinen Gestaltung getrennt und muss eingerichtet werden.

## Datenschutz
Die Datenschutzerklärung ist auf den bislang bekannten Angaben und der bisherigen GitHub-Pages-/STRATO-Konfiguration aufgebaut. Wenn sich Hosting oder Formularversand ändert, müssen die entsprechenden Abschnitte angepasst werden. Eine rechtliche Prüfung kann die Datei nicht ersetzen.


## Lichtdesign – Referenzbild
Die Startseite orientiert sich am zuletzt gelieferten Referenzbild: dunkle, hochwertige Konzertatmosphäre mit warmen, fächerförmigen Lichtstrahlen. Ein langer, breiter Glanzstrahl fliesst langsam und dauerhaft quer über die Seite. Der kurze Lichtreflex direkt über dem Logo ist deaktiviert. Hinter dem Original-Logo liegt ein intensiverer, warmer Lichtschein, der weich pulsiert. Die Original-Logo-Grafik selbst wird nicht farblich verändert. Die lange Glanzbahn läuft auch auf den einzelnen Unterseiten weiter.


## Design-Referenz und einheitliche Lichtanimation
`DESIGNREFERENZ-FLYMUSIC.jpg` ist das gelieferte Beispielbild und liegt diesem Paket als visuelle Referenz bei. GitHub Pages interpretiert ein Bild nicht automatisch als Design-Anweisung; die Umsetzung steckt deshalb zusätzlich in `styles.css`.

Die Lichtanimation liegt zentral auf `body::before` und `body::after`. Getrennte Glanzstrahlen für Hero, Footer oder einzelne Unterseiten sind deaktiviert. Home, Unsere Leistungen, Kontakt, Impressum und Datenschutz verwenden dadurch dieselbe langsam laufende Lichtbahn auf Viewport-Ebene. Sie ist nicht an die Höhe einzelner Bereiche gebunden und hat deshalb keine unterschiedlichen Endpunkte an der Fußzeile.

Der Logo-Lichtschein ist separat und bleibt hinter dem Original-Logo. Die Logo-Grafik und ihre Farben werden nicht verändert.


## Aktuelle Bildvorlage – Referenznahes Layout
- `assets/home-light-reference.jpg`: Bildvorlage für den Startseiten-Aufbau mit Logo, Lichtstrahlen und Navigation.
- `assets/services-stage-reference.jpg`: Bühnen-/Publikumsbild für den oberen Bereich der Leistungsseite.
- Die Texte der Leistungsseite und die drei ausführlichen Leistungspunkte wurden aus der vorherigen Version beibehalten.
- Die drei Navigationsbereiche auf der Startseite sind unsichtbare, aber echte HTML-Links und bleiben anklickbar.
- Die Lichtbewegung wird dezent als CSS-Animation über die Bildbereiche gelegt. Die Bildmotive selbst bleiben unverfälscht.
