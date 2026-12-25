#!/usr/bin/env python3
"""Versionsnummer an allen Stellen setzen:  python3 tools/version.py 5.80
Ohne Zahl nur prüfen, ob alle Stellen übereinstimmen."""
import re, sys
from pathlib import Path

W = Path(__file__).resolve().parent.parent
STELLEN = [("index.html", r"(<title>Wein-Berater v)([\d.]+)", "."), ("index.html", r"(Wein-Berater · v)([\d.]+)", "."),
           ("index.html", r"(APP_VERSION = ')([\d.]+)(?=')", "."), ("version.json", r'("version":")([\d.]+)', "."),
           ("service-worker.js", r'(CACHE = "wein-berater-v)([\d_]+)', "_"), ("service-worker.js", r"(Service Worker — wein-berater-v)([\d_]+)", "_")]
neu = sys.argv[1] if len(sys.argv) > 1 else None
ist = set()
for datei, muster, trenner in STELLEN:
    p = W / datei; t = p.read_text("utf8"); f = re.findall(muster, t)
    assert len(f) == 1, f"{datei}: {muster} {len(f)}-mal gefunden"
    if neu:
        t = re.sub(muster, lambda m: m[1] + neu.replace(".", trenner), t); p.write_text(t, "utf8"); f = re.findall(muster, t)
    ist.add(f[0][1].replace("_", "."))
print("Version", ", ".join(sorted(ist)), "✓ überall gleich" if len(ist) == 1 else "✗ verschieden")
sys.exit(len(ist) != 1)
