# Wein-Berater – Hinweise für Claude Code

## Kostenanzeige

Unter jede Antwort genau eine Kostenzeile:

1. `python3 tools/kosten.py` ausführen.
2. Die Ausgabe **wörtlich** als letzte Zeile der Antwort setzen – roh, nicht in einem
   Codeblock, nicht umformatieren, nicht schätzen, nichts dahinter.
3. Läuft das Skript nicht (kein Sitzungsprotokoll, andere Umgebung), das offen sagen
   statt eine Zahl zu erfinden.

Optionen: `-v` zeigt Summen je Tag und Modell, `--ttl5` rechnet mit dem
Fünf-Minuten-Cachepreis statt dem Stundencache.

## Speisen-Liste und Version

- `const SPEISEN` in `index.html` wird erzeugt, nicht von Hand geändert. Quelle ist das Buch-Repo:
  `python3 skripte/app_speisen.py <Pfad>/index.html` in `wein-buch` (mit `--pruefen` nur vergleichen).
- Version an allen Stellen setzen: `python3 tools/version.py 5.80` (Titel, Startseite, `APP_VERSION`, `version.json`,
  Service Worker). Ohne Zahl prüft das Skript nur, ob alle Stellen gleich sind.
- Unter derselben Adresse laufen mehrere Apps mit gemeinsamem Speicher: im Service Worker nur Caches mit dem eigenen
  Namensanfang löschen.
