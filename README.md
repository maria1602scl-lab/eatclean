# eatclean.

Deutsches Ernährungstagebuch für den Browser: Kalorien und Nährwerte, Barcode-Scanner, Essensvorschläge, Einkaufsliste, Nahrungsergänzung, Wasser, Gewicht und Krafttraining. Läuft ohne Server und ohne Konto, alle Einträge bleiben auf dem Gerät.

Die App läuft unter <https://maria1602scl-lab.github.io/eatclean/>.

## Aufs Handy legen

- **iPhone:** Link in Safari öffnen, Teilen-Symbol, „Zum Home-Bildschirm“.
- **Android:** Link in Chrome öffnen, drei Punkte, „App installieren“ oder „Zum Startbildschirm hinzufügen“.

Erst ablegen, dann eintragen: Auf dem iPhone haben Safari und das Symbol getrennte Speicher.

## Ändern

`index.html` enthält die ganze App. Nach Änderungen an den JSON-Dateien in `sw.js` die Nummer in `NAME` erhöhen, damit alle die neuen Daten bekommen.

## Datenquellen und Lizenzen

- `foods.json`: Max Rubner-Institut (2025): Bundeslebensmittelschlüssel (BLS), Version 4.0, Karlsruhe, DOI 10.25826/Data20251217-134202-0, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Auszug über `@thereforejs/foods`, Werte gerundet, Natrium in Salz umgerechnet, Kalorien nach EU-Faktoren berechnet. Einzelne Werte aus Livsmedelsdatabasen 2026 (Livsmedelsverket, CC BY 4.0), USDA FoodData Central (CC0) und CoFID 2021 (Public Health England, Open Government Licence v3.0). Nicht vom Max Rubner-Institut veröffentlicht.
- `markt.json`: Enthält Daten von [Open Food Facts](https://world.openfoodfacts.org), verfügbar unter der [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Diese gefilterte Datenbank steht unter derselben Lizenz.
- `schrift.woff2`: Rethink Sans, SIL Open Font License, siehe `SCHRIFT-LIZENZ.txt`.

- `scanner.js`: zxing-wasm 2.2.4, MIT License, siehe `SCANNER-LIZENZ.txt`.

Alle Nährwerte sind Richtwerte und ersetzen keine medizinische Beratung.
