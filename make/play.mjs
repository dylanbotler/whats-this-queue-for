// Plays the whole story in a browser, and fails if any line goes missing.
// PLAYWRIGHT=path/to/playwright/index.mjs node make/play.mjs URL [width] [height] [folder for pictures]
import { people, you, dog, owner, grumble, newcomer, sights } from "../docs/story.js";
const { chromium } = await import(process.env.PLAYWRIGHT || "playwright");
const [url, w = 1280, h = 800, out] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, reducedMotion: process.env.CALM ? "reduce" : null });
const faults = [];
page.on("pageerror", (e) => faults.push("error: " + e.message));
page.on("console", (m) => m.type() === "error" && faults.push("console: " + m.text()));
page.on("requestfailed", (r) => faults.push("not loaded: " + r.url()));
let n = 0;
const shot = async (name) => out && page.screenshot({ path: `${out}/${String(n++).padStart(2, "0")}-${name}.png` });
const strip = (t) => t.startsWith("(") ? t.slice(1, -1) : t;
async function hear(text) {
  await page.waitForFunction((t) => { const b = document.getElementById("bubble"); return !b.hidden && b.textContent === t; }, strip(text), { timeout: 20000 });
  const b = await page.locator("#bubble").boundingBox();
  if (b.x < 0 || b.y < 0 || b.x + b.width > +w || b.y + b.height > +h) faults.push("bubble off the screen: " + text);
}
const on = () => page.click("#on");

await page.goto(url);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
await page.evaluate(() => {
  window.told = [];
  const heard = document.getElementById("heard");
  new MutationObserver(() => told.push(heard.textContent)).observe(heard, { childList: true, characterData: true, subtree: true });
});
await shot("title");
await page.click("#start");
await hear("What’s this queue for?");
await shot("asking");
await on();
for (const p of [...people].reverse()) {
  for (const [i, t] of p.first.entries()) {
    await hear(t);
    if (i === 0) { await page.waitForTimeout(500); await shot(p.id); }
    await on();
  }
}
for (const [i, t] of dog.first.entries()) { await hear(t); if (i < dog.first.length - 1) await on(); }
await page.waitForTimeout(400);
await shot("dog");
if (!(await page.locator("#choices button").first().getAttribute("aria-describedby"))) faults.push("the button does not carry the line");
await page.click("#choices button");
await hear(you); await on();
for (const p of people.slice(0, 10)) { await hear(p.pass); if (["oldman", "gown", "boy"].includes(p.id)) { await page.waitForTimeout(700); await shot("pass-" + p.id); } await on(); }
for (const t of owner.hears) { await hear(t); await page.waitForTimeout(500); await shot("owner"); await on(); }
await hear(grumble.says); await shot("grumble"); await on();
for (const t of owner.meets) { await hear(t); await page.waitForTimeout(500); await shot("meets"); await on(); }
await page.waitForTimeout(1500); await shot("leaving");
for (const p of people.slice(0, 10)) for (const [i, t] of p.last.entries()) { await hear(t); if (i === 0) { await page.waitForTimeout(300); await shot("last-" + p.id); } await on(); }
for (const t of people.find((p) => p.id === "ladder").last) { await hear(t); await shot("last-ladder"); await on(); }
await hear(newcomer.asks);
await page.waitForTimeout(700); await shot("newcomer");
const pick = newcomer.answers[+(process.env.PICK || 0)];
await page.getByRole("button", { name: pick[0] }).click();
await hear(pick[0]); await on();
await hear(pick[1]); await shot("reply"); await on();
await page.waitForSelector("#end:not([hidden])"); await shot("end");
const told = await page.evaluate(() => window.told);
if (process.env.TOLD) console.log(told.join("\n"));
for (const t of [...dog.first.map((d) => `${dog.who}. ${strip(d)}`), ...Object.values(sights)]) if (!told.includes(t)) faults.push("not told: " + t);
await page.click("#again");
if (!(await page.isVisible("#title"))) faults.push("starting again did not bring the title back");
await browser.close();
console.log(faults.length ? faults.join("\n") : `Played to the end at ${w}x${h}, nothing missing.`);
process.exit(faults.length ? 1 : 0);
