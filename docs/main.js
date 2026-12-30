import { figures, street, W, H, FLOOR } from "./draw.js";
import { people, you as yourNews, dog, owner, grumble, newcomer, sights } from "./story.js";

const $ = (id) => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const world = $("world"), bubble = $("bubble");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const slot = (k) => 2600 - k * 170; // slot 0 is the very front
const TOP = { ladder: 326, chair: 252, boy: 262, astronaut: 186, knitter: 250, oldman: 240, dog: 142, you: 222 };

world.innerHTML = street();
const actors = {};
function add(id, x, y = FLOOR) {
  const g = document.createElementNS(NS, "g");
  g.setAttribute("class", "who");
  g.dataset.id = id;
  g.innerHTML = `<g class="flip"><g class="bob" style="animation-delay:-${(x * 0.017) % 5}s">${figures[id]()}</g></g>`;
  world.append(g);
  return (actors[id] = { id, g, x, y, to: x, speed: 330, left: false });
}

let act, at, line, busy, camera, follow, leash, arrive, skip;

function reset() {
  Object.values(actors).forEach((a) => a.g.remove());
  for (const id in actors) delete actors[id];
  leash?.remove(); leash = null;
  add("newcomer", -900);
  for (let i = people.length - 1; i >= 0; i--) add(people[i].id, slot(i + 1));
  add("dog", slot(0), FLOOR + 4);
  add("you", 330, FLOOR + 66);
  act = 1; at = -1; line = 0; busy = false; follow = actors.you; camera = null;
  hush();
  $("end").hidden = $("choices").hidden = $("controls").hidden = true;
  $("title").hidden = false;
}

// Who you can walk up to, from the back of the queue to the front.
const stops = () => act === 3
  ? ["newcomer", "ladder", ...people.slice(0, 10).map((p) => p.id).reverse()]
  : [...people.map((p) => p.id).reverse(), "dog"];
const find = (id) => people.find((p) => p.id === id) || (id === "dog" ? dog : newcomer);
const linesFor = (id) => id === "newcomer" ? [newcomer.asks] : act === 3 ? find(id).last : find(id).first;

// ---- Talking ----
let speaker = null;
// What a screen reader is told: every line, and the things only the picture shows.
const note = (text) => { $("heard").textContent = text; };
function show(id, text) {
  speaker = actors[id];
  const aside = text.startsWith("(");
  bubble.className = id === "you" ? "you" : aside ? "aside" : "";
  const words = aside ? text.slice(1, -1) : text;
  bubble.firstElementChild.textContent = words;
  bubble.hidden = false;
  // Shrink the bubble to the words once they have wrapped.
  bubble.style.width = "";
  const r = document.createRange();
  r.selectNodeContents(bubble.firstElementChild);
  bubble.style.width = Math.ceil(r.getBoundingClientRect().width) + 38 + "px";
  note(`${id === "you" ? "You" : find(id).who}${aside ? "." : ":"} ${words}`);
  place();
}
function hush() { bubble.hidden = true; speaker = null; }
const turn = (id, on) => actors[id].g.classList.toggle("turn", on);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// In the scenes that play by themselves, a line waits long enough to read, or for "Go on".
function say(id, text) {
  show(id, text);
  return new Promise((done) => {
    const t = setTimeout(end, 1500 + text.length * 55);
    function end() { clearTimeout(t); skip = null; done(); }
    skip = end;
  });
}

function go(a, x, speed = 330) {
  a.to = x; a.speed = calm ? speed * 5 : speed;
  return new Promise((r) => (a.done = r));
}

// ---- Walking up and down ----
function buttons() {
  const n = stops().length;
  $("left").disabled = busy || at <= 0;
  $("right").disabled = busy || at >= n - 1;
}

async function visit(k) {
  const list = stops();
  if (busy || k < 0 || k >= list.length) return;
  if (k === at) return more();
  const mine = (arrive = {});
  if (list[at]) turn(list[at], false);
  hush();
  $("choices").hidden = true; $("controls").hidden = false;
  at = k; line = 0; buttons();
  const id = list[k], a = actors[id], me = actors.you;
  await go(me, a.x + (act === 3 ? 84 : -80), Math.max(330, Math.abs(a.x - me.x) * 0.9));
  if (arrive !== mine) return;
  me.left = act === 3;
  turn(id, act !== 3);
  if (act === 1 && !me.asked) { me.asked = true; busy = true; buttons(); await say("you", "What’s this queue for?"); busy = false; buttons(); }
  show(id, linesFor(id)[0]);
  if (linesFor(id).length === 1) finish(id);
}

function more() {
  const id = stops()[at], lines = linesFor(id);
  if (bubble.hidden) return;
  if (line < lines.length - 1) {
    show(id, lines[++line]);
    if (line === lines.length - 1) finish(id);
  } else if ($("choices").hidden) visit(act === 3 ? at - 1 : at + 1);
}

function finish(id) {
  if (id === "dog") choose([["Tell the man behind him", tell]]);
  if (id === "newcomer") choose(newcomer.answers.map(([q, a]) => [q, () => goodbye(q, a)]));
}

function choose(list) {
  $("controls").hidden = true;
  const nav = $("choices");
  nav.replaceChildren(...list.map(([words, then]) => {
    const b = document.createElement("button");
    b.textContent = words;
    b.onclick = () => { nav.hidden = true; then(); };
    return b;
  }));
  nav.hidden = false;
  // The focus moves as the line appears, so the button carries the line too.
  nav.firstElementChild.setAttribute("aria-describedby", "heard");
  nav.firstElementChild.focus({ focusVisible: false });
}

// ---- The news goes down the queue ----
async function tell() {
  busy = true; act = 2;
  $("controls").hidden = false; buttons(); $("on").focus({ focusVisible: false });
  const me = actors.you;
  turn("dog", false); me.left = true;
  await say("you", yourNews);
  for (let i = 0; i < 10; i++) {
    const id = people[i].id;
    follow = { x: (actors[id].x + actors[people[i + 1].id].x) / 2 };
    turn(id, true);
    await say(id, people[i].pass);
    turn(id, false);
  }
  const her = actors.owner;
  follow = her;
  for (const t of owner.hears) await say("owner", t);
  hush();
  world.append(her.g); her.y = FLOOR + 34;
  note(sights.runs);
  const half = go(her, actors[grumble.id].x + 120, 620);
  await half;
  her.g.classList.remove("walking");
  const rest = go(her, slot(0) - 108, 620);
  follow = actors[grumble.id];
  await say(grumble.id, grumble.says);
  hush();
  follow = actors.dog;
  me.left = false;
  go(me, slot(0) - 215);
  await rest;
  turn("dog", true); actors.dog.g.classList.add("happy");
  for (const t of owner.meets) await say("owner", t);
  hush();
  leash = document.createElementNS(NS, "path");
  leash.setAttribute("fill", "none"); leash.setAttribute("stroke", "#2f7fb3");
  leash.setAttribute("stroke-width", "5"); leash.setAttribute("stroke-linecap", "round");
  world.append(leash);
  her.g.querySelector(".lead").nextElementSibling.style.display = her.g.querySelector(".lead").style.display = "none";
  turn("dog", false);
  follow = { x: slot(0) };
  note(sights.leaves);
  go(actors.dog, W + 900, 210); go(her, W + 792, 210);
  await wait(2600);
  // Everybody moves up one.
  const moves = [];
  for (let i = 0; i < 10; i++) { moves.push(go(actors[people[i].id], slot(i), 150)); await wait(calm ? 0 : 170); }
  moves.push(go(actors.ladder, slot(10), 220));
  actors.newcomer.x = Math.max(actors.newcomer.x, -300);
  go(actors.newcomer, slot(11), 300);
  await moves[0];
  act = 3; busy = false; follow = me; at = stops().length;
  visit(at - 1);
}

async function goodbye(q, a) {
  busy = true; buttons();
  $("controls").hidden = false; $("on").focus({ focusVisible: false });
  await say("you", q);
  await say("newcomer", a);
  turn("newcomer", false);
  hush();
  $("controls").hidden = true;
  $("end").hidden = false;
  $("again").focus({ focusVisible: false });
}

// ---- Drawing each frame ----
let scale = 1, ox = 0, oy = 0;
function place() {
  if (!speaker) return;
  const w = innerWidth, bw = bubble.offsetWidth, bh = bubble.offsetHeight;
  const sx = speaker.x * scale + ox, sy = (speaker.y - (TOP[speaker.id] || 252)) * scale + oy;
  const x = Math.max(12, Math.min(w - bw - 12, sx - bw / 2));
  bubble.style.transform = `translate(${x}px,${Math.max(8, sy - bh - 16)}px)`;
  bubble.style.setProperty("--tail", Math.max(24, Math.min(bw - 24, sx - x)) + "px");
}

let then = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - then) / 1000); then = now;
  for (const a of Object.values(actors)) {
    const d = a.to - a.x, step = a.speed * dt;
    const moving = Math.abs(d) > 0.01;
    if (moving) {
      if (a.id === "you") a.left = d < 0;
      a.x = Math.abs(d) <= step ? a.to : a.x + Math.sign(d) * step;
    }
    a.g.classList.toggle("walking", moving);
    a.g.setAttribute("transform", `translate(${a.x.toFixed(1)} ${a.y})`);
    a.g.firstElementChild.setAttribute("transform", a.left ? "scale(-1 1)" : "");
    if (moving && a.x === a.to && a.done) { const r = a.done; a.done = null; r(); }
    else if (!moving && a.done) { const r = a.done; a.done = null; r(); }
  }
  if (leash) {
    const x1 = actors.owner.x + 30, y1 = actors.owner.y - 104, x2 = actors.dog.x + 4, y2 = actors.dog.y - 72;
    leash.setAttribute("d", `M${x1} ${y1}Q${(x1 + x2) / 2} ${y2 + 26} ${x2} ${y2}`);
  }
  const w = innerWidth, h = innerHeight;
  scale = Math.min((h - 40) / H, w / 420);
  const half = w / scale / 2;
  const want = Math.max(-40 + Math.min(half, W / 2), Math.min(W + 60 - Math.min(half, W / 2), follow.x + (act === 1 && at < 0 ? 0 : 40)));
  camera = camera === null || calm ? want : camera + (want - camera) * (1 - Math.exp(-dt * 5));
  ox = w / 2 - camera * scale; oy = h - 40 - H * scale;
  world.setAttribute("transform", `translate(${ox} ${oy}) scale(${scale})`);
  place();
  requestAnimationFrame(frame);
}

// ---- Buttons, keys and clicks ----
const goOn = () => (skip ? skip() : busy ? 0 : more());
$("start").onclick = () => { $("title").hidden = true; $("on").focus({ focusVisible: false }); visit(0); };
$("again").onclick = () => { reset(); note(""); $("start").focus({ focusVisible: false }); };
$("on").onclick = goOn;
$("left").onclick = () => visit(at - 1);
$("right").onclick = () => visit(at + 1);
$("stage").onclick = (e) => {
  if (!$("title").hidden || !$("end").hidden) return;
  const id = e.target.closest?.(".who")?.dataset.id;
  const k = stops().indexOf(id);
  if (!busy && k >= 0 && k !== at) visit(k); else goOn();
};
addEventListener("keydown", (e) => {
  if (!$("title").hidden || !$("end").hidden || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowLeft") { e.preventDefault(); visit(at - 1); }
  if (e.key === "ArrowRight") { e.preventDefault(); visit(at + 1); }
  if ((e.key === "Enter" || e.key === " ") && !e.repeat && !e.target.closest?.("button, a")) { e.preventDefault(); goOn(); }
});

reset();
requestAnimationFrame(frame);
