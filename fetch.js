// KINDASH - Datenabruf. Holt Wetter (Open-Meteo) + Motivationsspruch (zenquotes.io)
// und schreibt data.json. Laeuft in GitHub Actions (Node 20, global fetch).
const fs = require("fs");
const path = require("path");

const orteNamen = fs.readFileSync(path.join(__dirname, "orte.txt"), "utf8")
  .split("\n").map(s => s.trim()).filter(s => s && !s.startsWith("#"));

async function geocode(name) {
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=de&format=json`);
  const j = await r.json();
  const hit = j.results && j.results[0];
  if (!hit) throw new Error("Ort nicht gefunden: " + name);
  return { lat: hit.latitude, lon: hit.longitude };
}

async function weather(lat, lon) {
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1&timezone=auto`);
  const j = await r.json();
  return { temp: j.current.temperature_2m, code: j.current.weather_code,
           min: j.daily.temperature_2m_min[0], max: j.daily.temperature_2m_max[0] };
}

async function quote() {
  try {
    const r = await fetch("https://zenquotes.io/api/today");
    const j = await r.json();
    if (j && j[0] && j[0].q) return { text: j[0].q, autor: j[0].a || "", quelle: "zenquotes.io" };
  } catch (e) {}
  return null;
}

(async () => {
  const orte = [];
  for (const name of orteNamen) {
    try {
      const c = await geocode(name);
      const w = await weather(c.lat, c.lon);
      orte.push({ name, ...w });
    } catch (e) {
      console.error(name, e.message);
      orte.push({ name, temp: null, code: -1, min: null, max: null });
    }
  }

  let spruch = await quote();
  if (!spruch) {
    // Rueckfall: alten Spruch behalten, sonst Standard
    try { spruch = JSON.parse(fs.readFileSync(path.join(__dirname, "data.json"), "utf8")).spruch; } catch (e) {}
    if (!spruch) spruch = { text: "Start now. Perfect can come later.", autor: "", quelle: "" };
  }

  const now = new Date();
  const datum = new Intl.DateTimeFormat("de-AT", { timeZone: "Europe/Vienna",
    weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const stand = new Intl.DateTimeFormat("de-AT", { timeZone: "Europe/Vienna",
    hour: "2-digit", minute: "2-digit" }).format(now);

  const data = { stand, datum, orte, spruch };
  fs.writeFileSync(path.join(__dirname, "data.json"), JSON.stringify(data, null, 2));
  console.log("data.json geschrieben:", JSON.stringify(data));
})();
