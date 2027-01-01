name: KINDASH rendern

on:
  schedule:
    - cron: "*/15 * * * *"
  workflow_dispatch: {}

permissions:
  contents: write

concurrency:
  group: kindash-render
  cancel-in-progress: false

jobs:
  render:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: "20"

      - name: Abhaengigkeiten installieren
        run: npm install

      - name: Chromium installieren
        run: npx playwright install --with-deps chromium

      - name: Daten holen
        run: node fetch.js

      - name: Bild rendern
        run: node render.js

      - name: Bild veroeffentlichen
        run: |
          git config user.name "kindash-bot"
          git config user.email "actions@users.noreply.github.com"
          git checkout --orphan output
          git rm -r --cached . > /dev/null
          git add dash-kindle.png dash.png data.json
          git commit -m "Dashboard aktualisiert"
          git push --force origin output
