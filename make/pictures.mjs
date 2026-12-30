// Draws docs/card.png and docs/icon.svg: node make/pictures.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { figures, street } from "../docs/draw.js";
const { chromium } = await import(process.env.PLAYWRIGHT || "playwright");
const docs = new URL("../docs/", import.meta.url).pathname;
writeFileSync(docs + "icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-46 -218 92 92"><rect x="-46" y="-218" width="92" height="92" rx="20" fill="#236b5e"/><svg x="-46" y="-218" width="92" height="92" viewBox="-46 -218 92 92">${figures.you()}</svg></svg>\n`);
const at = (id, x, y = 500) => `<g transform="translate(${x} ${y})">${figures[id]()}</g>`;
const font = readFileSync(docs + "fonts/gabarito.woff2").toString("base64");
const line = ["ladder", "owner", "boy", "chair", "gown", "astronaut", "tortoise"];
const wall = street().replace(/<text[^>]*>HOBB[^<]*<\/text>/g, "");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>@font-face{font-family:Gabarito;src:url(data:font/woff2;base64,${font});font-weight:400 900}body{margin:0}svg{display:block}.sign{font-family:Gabarito;font-weight:800;text-anchor:middle}</style>
<svg width="1200" height="630" viewBox="420 10 1180 619.5">${wall}<text x="1010" y="110" class="sign" font-size="82" fill="#f6d98a">What\u2019s this queue for?</text>
${line.map((id, i) => at(id, 590 + i * 158)).join("")}${at("you", 512, 566)}</svg>`);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: docs + "card.png" });
await browser.close();
