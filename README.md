# MiniDualingo (Privater DE ↔ EN Lerntrainer)

Ein bewusst kleines, lokales MVP für dein tägliches 15-Minuten-Training.

## Gute Nachricht vorweg
Der Code ist **schon im Projektordner vorhanden**. Du musst nichts extra "einfügen".

Wichtige Dateien:
- `index.html` → Oberfläche
- `styles.css` → Design
- `app.js` → Logik + lokale Speicherung (`localStorage`)

## Schnellstart (Linux/macOS)
1. Terminal öffnen.
2. In den Projektordner wechseln:

```bash
cd /workspace/Codex-MiniDualingo
```

3. Lokalen Webserver starten:

```bash
python3 -m http.server 4173
```

4. Im Browser öffnen:

```text
http://localhost:4173
```

## Schnellstart (Windows PowerShell)
Ja: unter Windows musst du den Pfad/Syntax anpassen.

1. PowerShell öffnen.
2. In den Projektordner wechseln (Beispiel):

```powershell
cd C:\workspace\Codex-MiniDualingo
```

> Falls der Ordner dort nicht existiert, prüfe zuerst mit `dir C:\workspace` oder nutze den echten Ordner, in den du das Projekt gespeichert hast.

3. Lokalen Webserver starten:

```powershell
# Option A (empfohlen auf Windows)
py -m http.server 4173

# Option B
python -m http.server 4173
```

4. Im Browser öffnen:

```text
http://localhost:4173
```

## Windows: wenn `cd` den Ordner nicht findet
Wenn `C:\workspace\Codex-MiniDualingo` nicht existiert, ist das normal: der Ordner liegt dann einfach woanders (oder wurde noch nicht heruntergeladen).

### 1) Ordner suchen
In PowerShell kannst du zuerst im Benutzerordner suchen:

```powershell
Get-ChildItem -Path C:\Users\stefa -Directory -Recurse -Filter Codex-MiniDualingo -ErrorAction SilentlyContinue
```

Wenn ein Treffer kommt, wechsle genau in diesen Pfad, z. B.:

```powershell
cd "C:\Users\stefa\Downloads\Codex-MiniDualingo"
```

### 2) Falls kein Treffer kommt: Repo erst herunterladen
Wenn du Git installiert hast:

```powershell
cd C:\Users\stefa
git clone <DEIN-REPO-URL> Codex-MiniDualingo
cd C:\Users\stefa\Codex-MiniDualingo
```

Danach wie gewohnt starten:

```powershell
python -m http.server 4173
```

## Wenn es nicht klappt
- `python3`/`python` nicht gefunden (Windows): zuerst `py -V` testen und dann `py -m http.server 4173` nutzen.
- Falls `py` auch fehlt: Python von https://www.python.org/downloads/windows/ installieren und beim Setup **"Add python.exe to PATH"** aktivieren.
- `cd ... path not found` → du bist im falschen Verzeichnis; mit `dir` den korrekten Ordner suchen.
- Port ist belegt → z. B. `python -m http.server 8080` und dann `http://localhost:8080` öffnen.

## Wenn nach `git pull` nur `.gitkeep` da ist
Dann enthält dein `main`-Branch aktuell noch keinen App-Code.

### Schnell prüfen
```powershell
git branch -a
git log --oneline --decorate -n 5
dir
```

Wenn dort nur `.gitkeep` steht, hast du zwei Optionen:
1. **Richtigen Branch auschecken** (falls vorhanden):
```powershell
git switch <branch-mit-app-code>
git pull
```
2. **Dateien neu anlegen** (`index.html`, `styles.css`, `app.js`, `README.md`) und committen.

> Tipp: Öffne danach immer direkt `http://localhost:4173/index.html`.

## Features
- 20 Vokabeln pro Tag (plus Review-Queue)
- Phrasen mit Selbstbewertung (geschafft / fast / nicht)
- Vokabeln in beide Richtungen (DE→EN & EN→DE)
- Vokabeln mit Beispielsatz
- Streak + Tagesfortschritt
- Eigene Einträge in der UI hinzufügen
- JSON-Import für Listen aus ChatGPT
- Mobilfreundliche Oberfläche (Laptop + Handy)

## JSON-Importformat
```json
{
  "vocab": [
    {
      "de": "verhandeln",
      "en": "to negotiate",
      "example": "We need to negotiate better terms."
    }
  ],
  "phrases": [
    {
      "phrase": "Could you clarify the timeline?",
      "translation": "Könnten Sie den Zeitplan präzisieren?"
    }
  ]
}
```

## Nächste Ausbaustufen
- Echte Spaced-Repetition-Algorithmen (SM-2 ähnliches Scheduling)
- Nutzerkonto + Cloud Sync
- PWA-Modus für Offline-Nutzung auf dem Handy
- Audio (Text-to-Speech) für Vokabeln und Phrasen
