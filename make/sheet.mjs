// Puts a folder of pictures on one sheet: node make/sheet.mjs FOLDER OUT.png [columns] [width of each] [from] [to]
import { readdirSync, readFileSync } from "node:fs";
const { chromium } = await import(process.env.PLAYWRIGHT || "playwright");
const [dir, out, cols = 3, each = 420, from = 0, to = 99] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".png")).sort().slice(+from, +to);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: cols * each, height: 100 } });
await p.setContent(`<body style="margin:0;font:0/0 a">` + files.map((f) => `<img width="${each}" src="data:image/png;base64,${readFileSync(dir + "/" + f).toString("base64")}">`).join(""));
await p.screenshot({ path: out, fullPage: true });
await b.close();
