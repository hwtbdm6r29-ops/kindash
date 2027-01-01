// KINDASH - Rendern. Laedt dash.html, zeichnet das Dashboard und speichert:
//   dash-kindle.png  (758x1024, fuers Kindle gedreht)
//   dash.png         (1024x758, Querformat-Vorschau)
const { chromium } = require("playwright");
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8021;
const ROOT = __dirname;

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]).replace(/^\//, "") || "dash.html";
  const full = path.join(ROOT, p);
  if (!full.startsWith(ROOT) || !fs.existsSync(full)) { res.statusCode = 404; res.end(); return; }
  const ct = p.endsWith(".html") ? "text/html" : p.endsWith(".json") ? "application/json" : "application/octet-stream";
  res.setHeader("Content-Type", ct);
  res.end(fs.readFileSync(full));
});

async function shoot(page, url, file) {
  await page.goto(url);
  await page.waitForFunction("window.__done===true", { timeout: 30000 });
  const el = await page.$("#c");
  await el.screenshot({ path: path.join(ROOT, file) });
  console.log("geschrieben:", file);
}

(async () => {
  await new Promise(r => server.listen(PORT, r));
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  await shoot(page, `http://127.0.0.1:${PORT}/dash.html?k=1`, "dash-kindle.png");
  await shoot(page, `http://127.0.0.1:${PORT}/dash.html`, "dash.png");
  await browser.close();
  server.close();
})();
