# KINDASH – GitHub einrichten (einmalig)

Ziel: GitHub rendert alle 15 Minuten das Dashboard-Bild. Das Kindle lädt es.

## 1. GitHub-Account
- Auf https://github.com einen kostenlosen Account anlegen (falls noch keiner).

## 2. Neues Repository
- Oben rechts **+** → **New repository**.
- Name z. B. `kindash`. Sichtbarkeit **Public**. **Create repository**.

## 3. Dateien hochladen
Aus dem Ordner `render/` diese Dateien/Ordner hochladen (per **Add file → Upload files**, Drag & Drop):
- `dash.html`
- `data.json`
- `fetch.js`
- `render.js`
- `package.json`
- `orte.txt`
- der Ordner `.github` (enthält `.github/workflows/render.yml`)

Dann **Commit changes**.

## 4. Actions erlauben & starten
- Reiter **Actions** → Workflows aktivieren (falls gefragt).
- Workflow **„KINDASH rendern"** → **Run workflow** (startet den ersten Lauf von Hand).
- Nach ~1–2 Minuten entsteht im Repo die Datei `dash-kindle.png`.

## 5. Orte ändern (jederzeit, ohne Code)
- Im Repo `orte.txt` öffnen → Bleistift (Edit) → Städte ändern → **Commit**.
- Beim nächsten Lauf ist das Bild aktuell.

## Bild-Adresse fürs Kindle
`https://raw.githubusercontent.com/<DEIN-NAME>/<REPO>/main/dash-kindle.png`
