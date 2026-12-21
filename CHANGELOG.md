# Küchenfee – Änderungen

Bei jedem Update: `VERSION` + `VERSION_DATE` in index.html, Cache-Name in sw.js und diese Datei anpassen.

## V2.0.2 – 21.12.2026
Behoben:
- War der Speicher voll, wurde nach dem Neustart ein alter Stand des Abgleichs verwendet.
- Der Hinweis „Rezeptfoto zu groß“ kommt nur noch einmal statt bei jedem Abgleich.
- Vom anderen Gerät werden nur noch echte Fotos übernommen.

## V2.0.1 – 20.12.2026
Behoben:
- Haben beide Geräte dasselbe Rezept nur bei Zeit, Kategorie oder Quelle geändert, ging eine Fassung beim Abgleich verloren. Jetzt bleiben wirklich beide.

## V2.0.0 – 19.12.2026
Neu:
- Automatischer Abgleich zwischen zwei iPhones (Rezepte und Einkaufsliste), verschlüsselt, Einrichten per Link (Mehr → Link einfügen). Ohne Netz läuft alles weiter.
- Haben beide dasselbe Rezept geändert, bleiben beide Fassungen.
- „Zuletzt gelöscht“ unter Mehr zum Zurückholen.
- Vor dem ersten Abgleich wird der eigene Stand gesichert.

## V1.9.5 – 19.12.2026
Neu:
- „Backup einlesen“ führt zusammen: gleiche Rezepte nur einmal, gleicher Name mit anderem Inhalt bekommt „(2)“, vorher automatische Sicherung im Speicher.
- Eigene Bilder für Schoko-, Marmor-, Zitronen-, Rührkuchen, Tiramisu, Pfannkuchen und Bolognese.

## V1.9.4 – 18.12.2026
Behoben:
- Abfotografierte Rezeptzettel erscheinen nicht mehr als Gerichtbild; Liste und Rezept zeigen das passende Bild, der Zettel bleibt im Rezept unter „Originalzettel ansehen“. Gespeicherte Daten unverändert.

## V1.9.3 – 18.12.2026
Behoben:
- Lachsroulade (auch Lachsrolle/-röllchen) zeigt ein eigenes Foto. Daten unverändert.

## V1.9.2 – 18.12.2026
Behoben:
- Rezeptbilder passen jetzt zum Titel: statt einem Bild je Kategorie (alle Backrezepte = Apfelkuchen) wählt die App nach Stichwort im Titel ein passendes Foto (Käsekuchen, Streusel/Blechkuchen, Muffins, Brownies, Torte, Hefezopf, Plätzchen, Brötchen, Brot, Pizza, Waffeln, Apfelkuchen). Ohne Treffer bleibt das Kategoriebild. Eigene Fotos an Rezepten haben immer Vorrang. Gespeicherte Rezepte/Daten unverändert.
- Fotos: Wikimedia Commons, Nachweis in BILDNACHWEIS.md

## V1.9.1 – 16.12.2026
Angepasst:
- iPad/Desktop quer (ab 1000 px Breite): Rezeptliste nutzt bis 1120 px Breite mit mehr Spalten. iPhone und iPad hoch unverändert. Daten unverändert.

## V1.9 – 11.12.2026
Behoben:
- Voller Speicher: Änderungen bleiben in der zweiten Kopie erhalten (vorher beim Neustart verloren, doppelte Rezepte möglich)
- Backup einlesen holt auch die Einkaufsliste zurück; fremde Dateien können keinen Code mehr einschleusen
- Update löscht nur noch eigene Zwischenspeicher (nicht die anderer Apps auf derselben Adresse)
- Kochmodus: lange Zutatenliste oben erreichbar; Timer verdecken den Kopf nicht mehr, ✕ reagiert zuverlässig, Ton auch am iPhone vorbereitet, Timer überstehen Neuladen
- Timer-Knöpfe bei „1,5 Stunden“, „1 Minute“, „½ Stunde“ richtig
- Mengen: „1.000 g“ = tausend, „2-3 Eier“ bleibt stehen, g+kg und ml+l werden zusammengerechnet
- Kategorie: „Reis“ ist kein Dessert, „Backofen“ macht nichts zum Backrezept; Titel mit „von“ werden nicht mehr gekürzt
- Zurück führt nach Kochen/Speichern nicht mehr in Kochmodus oder Formular
- Texterkennung: „ı Zwiebel“ und „11 Brühe“ werden korrigiert
- Feld für den Gemini-Schlüssel richtig gestaltet
Verbessert:
- Menge antippen: eigenes Eingabeblatt (versteht „1 ½“)
- Einkaufsliste: ganze Zeile hakt ab, Löschen mit „Rückgängig“
- Kochmodus: Wischen; Liste merkt sich die Scrollposition
- Animationen wie in der Maggie-App (gleitender Reiter, Einblenden, Blätter, Herz), „Bewegung reduzieren“ wird beachtet
- Hinweis „Neue Version bereit – Neu laden“

## V1.8 – 09.12.2026
- Schwebende Leiste mit SVG-Icons statt Emoji (Teil-Anpassung ans Maggie-Design)

## V1.7 – 09.12.2026
- Eingebautes Logbuch (Mehr → Logbuch): Start, Netz, Fehler, Backup, Import
- Bewegung reduzieren (Systemeinstellung) wird beachtet
- Tippflächen mindestens 44 px (Knöpfe, Felder, Hilfe, Favorit-Herz)

## V1.6 – 15.11.2026
- Handschrift-Import: Die App fragt bei Gemini ab, welche Modelle aktuell verfügbar sind, und nutzt automatisch das passende (abgeschaltete Modelle verursachten Fehler 404)

## V1.5 – 15.11.2026
- Hilfetexte direkt an den Bedienflächen: ausklappbares „So geht’s“ bei Rezeptliste, Hinzufügen (Webseite, Foto, Text, von Hand), Rechner, Einkaufsliste; Hinweise an den Feldern im Rezeptformular, bei Portionen/Kochen/Teilen im Rezept und im Kochmodus

## V1.4 – 15.11.2026
- Neue Schritt-für-Schritt-Anleitung unter Mehr → Anleitung

## V1.3 – 15.11.2026
- Handschrift-Import: Zeitüberschreitung behoben (schnelleres Modell ohne langes Nachdenken, kleinere Fotos, automatischer Wechsel auf ein anderes Modell)

## V1.2 – 15.11.2026
- Handschrift-Import: robustere Verbindung zu Gemini (Schlüssel wird bereinigt, andere Übertragungsart), genaue Fehlermeldungen statt „Keine Verbindung“, neuer Knopf „Verbindung testen“

## V1.1 – 15.11.2026
- Fotorealistische Kategorie-Bilder (Kochen, Backen, Suppe, Salat, Frühstück, Dessert, Beilage, Snack, Getränk, Sonstiges); Rezepte ohne eigenes Foto zeigen das Bild ihrer Kategorie
- Foto-Import liest nur Handschrift (per Gemini, eigener kostenloser API-Schlüssel, nur auf dem Gerät gespeichert); gedruckte Aufdrucke wie Kalender, Datum, Briefkopf werden ignoriert
- Gedruckte Kochbuchseiten weiterhin ohne KI lesbar; Texterkennung gleicht Schatten aus und korrigiert typische Fehler (EL/TL, „l“ statt „1“, Silbentrennung)

## V1.0 – 15.11.2026
- Neues Design (Küchenfee), Kategorien Kochen/Backen/Suppe/Salat/Frühstück/Dessert/Beilage/Snack/Getränk
- Import per Link (Chefkoch & andere Seiten mit Rezeptdaten), per Text und per Kochbuch-Foto (Texterkennung)
- Rechner: mehrere Rezepte, Portionen und vorhandene Mengen umrechnen
- Kochmodus mit Timern, Einkaufsliste, Bring!-Link bei Rezepten mit Quelle
- Teilen als Link, Text oder Datei
- Backup als Datei + automatische zweite Kopie im Browser, Backup-Erinnerung
