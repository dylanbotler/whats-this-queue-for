// The drawings. Everyone stands with their feet at 0,0 and faces right, towards the front.
const line = (pts, col, w = 14) =>
  `<path d="M${pts.map((p) => p.join(" ")).join("L")}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const path = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, rx, ry, fill, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
const box = (x, y, w, h, fill, r = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;

const INK = "#2b2233";

// A head at 0,0. The part called "face" flips over when they turn round.
function head(o) {
  const { skin, hair = "", hat = "", glasses, beard = "" } = o;
  return `<g class="head"><g class="face">${o.behind || ""}
    ${oval(0, 0, 25, 28, skin)}${path("M20 -4q15 8 3 13z", skin)}
    ${beard}${hair}
    <g class="eyes">${dot(5, -3, 3.2, INK)}${dot(17, -3, 3.2, INK)}</g>
    ${glasses ? `<g fill="none" stroke="${INK}" stroke-width="2.5"><circle cx="4" cy="-3" r="8"/><circle cx="20" cy="-3" r="7"/></g>` : ""}
    ${beard ? "" : `<path d="M8 13q6 4 11 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`}
    ${hat}</g></g>`;
}

// A whole person. hem is how far down the coat comes.
function person(o) {
  const { coat, legs = "#3a3550", shoes = INK, hem = -78, wide = 34, s = 1, sleeve = coat } = o;
  const back = o.back || "", front = o.front || "", body = o.body || "";
  const arm = o.arm || [[-4, -158], [6, -122], [12, -92]];
  const hand = arm[arm.length - 1];
  return `<g transform="scale(${s})">${back}
    <g class="leg a">${line([[-9, -84], [-9, -8]], legs, 17)}${path("M-19 0v-9q10-6 19 0q9 1 10 9z", shoes)}</g>
    <g class="leg b">${line([[11, -84], [11, -8]], legs, 17)}${path("M1 0v-9q10-6 19 0q9 1 10 9z", shoes)}</g>
    ${path(`M-14 -178Q0 -184 14 -178Q27 -172 29 -150L${wide} ${hem}Q0 ${hem + 9} ${-wide} ${hem}L-29 -150Q-27 -172 -14 -178z`, coat)}
    ${body}${box(-8, -188, 17, 18, o.skin, 6)}${o.scarf ? box(-15, -184, 31, 13, o.scarf, 6) : ""}
    <g transform="translate(2 -208)">${head(o)}</g>
    ${o.under || ""}${line(arm, sleeve, 15)}${dot(hand[0], hand[1], 8.5, o.skin)}${front}</g>`;
}

const S = { a: "#f3c9a5", b: "#8d5a3b", c: "#c98d62", d: "#f0b896", e: "#5f3b2a" };
const shade = "stroke='#2b2233' stroke-opacity='.25' stroke-width='3'";
const buttons = (x = 14) => [-150, -128, -106].map((y) => dot(x, y, 3, INK)).join("");

export const figures = {
  you: () => person({ skin: S.c, coat: "#f6b92b", hem: -62, wide: 42, legs: "#2e5e7e", shoes: "#d5402b", s: 0.86,
    behind: path("M-34 16Q-36 -36 0 -38Q30 -36 27 -14L14 26L-22 26z", "#f6b92b"),
    hair: path("M-25 0Q-27 -30 2 -30Q26 -29 25 -12Q6 -8 -4 -16Q-14 -6 -25 0z", "#4a2c20"),
    hat: `<path d="M22 26Q30 -34 -2 -37Q-36 -34 -31 20" fill="none" stroke="#e09f12" stroke-width="6" stroke-linecap="round"/>`,
    body: path("M4 -176L6 -58", "none", shade) + buttons(14) }),

  oldman: () => person({ skin: S.a, coat: "#7b6a4e", hem: -66, legs: "#4b4a52", s: 0.96, scarf: "#b8392f", glasses: true,
    arm: [[-4, -158], [10, -124], [34, -104]],
    hair: path("M-25 6Q-28 -14 -18 -16L-10 -10L-14 6z", "#e9e4da"),
    hat: path("M-28 -10Q-28 -34 0 -34Q24 -33 26 -14L41 -9Q40 -4 24 -6z", "#55606b"),
    body: buttons(), front: line([[34, -100], [34, -2]], "#8a4f2a", 6) }),

  counter: () => person({ skin: S.b, coat: "#d4548a", hem: -72, legs: "#28324e", arm: [[-4, -158], [2, -118], [32, -122]],
    hair: path("M-26 4Q-32 -32 2 -32Q24 -30 25 -12Q8 -12 -2 -18Q-12 -8 -16 6z", "#2a1b18") + dot(-24, -22, 13, "#2a1b18"),
    front: `<g transform="rotate(12 44 -134)">${box(30, -160, 34, 46, "#a9713f", 3)}${box(34, -153, 26, 35, "#fffaf0")}${line([[38, -146], [54, -146]], INK, 2)}${line([[38, -138], [54, -138]], INK, 2)}${line([[38, -130], [48, -130]], INK, 2)}</g>` }),

  suit: () => person({ skin: S.d, coat: "#39415c", hem: -84, legs: "#39415c", s: 1.05, arm: [[-6, -158], [-4, -122], [2, -92]],
    hair: path("M-26 2Q-28 -31 4 -31Q26 -30 25 -14Q2 -24 -14 -10L-18 4z", "#7c3f1d"),
    body: path("M2 -181L22 -176L18 -130z", "#fffaf0") + path("M13 -176l5 6l2 30l-5 8l-5 -10z", "#d5402b"),
    front: box(-24, -84, 54, 36, "#7a4a2c", 5) + `<path d="M-6 -84v-8h16v8" fill="none" stroke="#7a4a2c" stroke-width="5"/>` }),

  astronaut: () => person({ skin: S.b, coat: "#f2efe8", hem: -70, legs: "#f2efe8", shoes: "#8b93a3", s: 0.7, wide: 32,
    back: box(-50, -172, 28, 74, "#aab2c0", 8),
    hair: path("M-24 -4Q-26 -29 0 -29Q24 -28 24 -14Q0 -18 -24 -4z", "#2a1b18"),
    body: box(2, -146, 22, 16, "#d5402b", 3) + dot(8, -118, 4, "#2f7fb3") + dot(19, -118, 4, "#f6b92b"),
    hat: `<circle cx="2" cy="-2" r="43" fill="#d5eef5" fill-opacity=".35" stroke="#fffaf0" stroke-width="7"/><path d="M14 -34Q30 -28 34 -12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` }),

  gown: () => person({ skin: S.a, coat: "#8f5fb0", hem: -48, legs: "#a9c8e6", shoes: "#e58fae", wide: 38, s: 1.02,
    hair: path("M-25 2L-34 -12L-24 -18L-28 -34L-12 -30L-4 -44L6 -31L22 -38L24 -14Q4 -20 -14 -10z", "#e0a53a"),
    body: path("M2 -181L20 -177L10 -120z", "#a9c8e6") + box(-33, -122, 66, 11, "#5f3b80", 4) + line([[8, -112], [4, -76]], "#5f3b80", 7),
    arm: [[-4, -158], [-10, -122], [-8, -90]],
    front: `<g>${path("M-36 -92Q-6 -100 14 -88L22 -34Q-10 -20 -42 -36z", "#33363f")}${path("M-14 -94l6 -12l8 12z", "#33363f")}</g>` }),

  tortoise: () => person({ skin: S.c, coat: "#2f9e8f", hem: -58, legs: "#6b3f2a", wide: 40,
    hair: path("M-27 22Q-36 -33 2 -33Q27 -31 25 -13Q4 -18 -8 -14Q-14 4 -12 22z", "#b7b3ad"),
    under: `<g>${line([[62, -112], [72, -118]], "#9fb35a", 11)}${dot(74, -120, 8, "#9fb35a")}${dot(77, -122, 1.8, INK)}${line([[26, -106], [24, -98]], "#9fb35a", 9)}${line([[56, -106], [58, -98]], "#9fb35a", 9)}${path("M14 -106Q18 -142 42 -142Q66 -140 68 -106z", "#7a5a2e")}${path("M28 -108l4 -20h18l5 20z", "#a27c42")}</g>`,
    arm: [[-4, -158], [6, -108], [40, -98]] }),

  violin: () => person({ skin: S.e, coat: "#c23b32", hem: -40, legs: "#2b2233", wide: 44, s: 1.02,
    behind: path("M-20 -10Q-50 0 -38 30Q-24 40 -14 14z", "#1d1414"),
    hair: path("M-26 6Q-30 -32 2 -32Q26 -30 25 -12Q8 -12 -2 -18Q-10 -4 -14 6z", "#1d1414"),
    arm: [[-4, -158], [-2, -122], [4, -92]],
    front: path("M-34 -80Q-36 -92 -22 -92H46Q66 -92 66 -70Q66 -48 46 -48Q36 -54 26 -50H-22Q-36 -50 -34 -62z", "#232a3d") + `<path d="M-4 -92v-9h16v9" fill="none" stroke="#232a3d" stroke-width="5"/>` }),

  chair: () => `<g>${line([[-34, -66], [-40, 0]], "#b0672f", 7)}${line([[30, -66], [34, 0]], "#b0672f", 7)}${line([[-36, -66], [-46, -150]], "#b0672f", 7)}${box(-40, -74, 76, 10, "#c97a3d", 4)}
    ${line([[-8, -84], [40, -80], [42, -8]], "#5a6b3b", 18)}${path("M32 0v-9q10-6 19 0q9 1 10 9z", INK)}
    ${path("M-26 -172Q-10 -180 6 -172Q16 -164 17 -146L22 -76Q-6 -68 -34 -76L-38 -150Q-36 -168 -26 -172z", "#e07b39")}
    ${box(-18, -184, 17, 18, S.a, 6)}<g transform="translate(-8 -202)">${head({ skin: S.a,
      beard: path("M-22 6Q-20 34 4 34Q26 32 24 8Q14 14 4 8Q-8 8 -22 6z", "#a34a22"),
      hair: path("M-25 4Q-28 -14 -20 -18L-14 -8L-16 8z", "#a34a22"),
      hat: path("M-27 -10Q-26 -38 0 -38Q25 -37 26 -10z", "#3f7d5a") + dot(0, -40, 8, "#f6e7c1") })}</g>
    ${line([[-14, -152], [-2, -116], [28, -98]], "#e07b39", 15)}${dot(28, -98, 8.5, S.a)}${box(24, -118, 17, 21, "#fffaf0", 3)}</g>`,

  knitter: () => person({ skin: S.d, coat: "#4f79b8", hem: -50, legs: "#8a5a7a", wide: 42, glasses: true, s: 0.94,
    hair: path("M-26 2Q-30 -32 2 -32Q26 -30 25 -12Q4 -20 -16 -4z", "#d9d3c8") + dot(-6, -36, 13, "#d9d3c8"),
    under: path("M22 -112H62Q58 -70 66 -34Q46 -28 28 -34Q30 -72 22 -112z", "#e9587b") + [-98, -84, -70, -56, -44].map((y) => line([[29, y], [60, y]], "#f6b92b", 4)).join(""),
    arm: [[-4, -158], [2, -118], [30, -112]],
    front: line([[18, -122], [68, -108]], "#efe6d2", 4) + line([[70, -124], [20, -106]], "#efe6d2", 4) }),

  boy: () => person({ skin: S.a, coat: "#3f9b57", hem: -86, legs: "#33507a", shoes: "#d5402b", s: 0.66,
    hair: path("M-26 0Q-30 -34 0 -34Q26 -32 26 -10Q8 -24 -26 0z", "#c1541f"),
    arm: [[-4, -158], [16, -132], [26, -168]],
    back: `<g class="balloon">${line([[26, -168], [40, -300]], "#6b6577", 2.5)}${oval(42, -340, 32, 39, "#d5402b")}${path("M36 -302h12l-6 -9z", "#d5402b")}${oval(32, -354, 6, 11, "#fff", "opacity='.45'")}</g>` }),

  owner: () => person({ skin: S.c, coat: "#e2602c", hem: -56, legs: "#2b2233", wide: 40, scarf: "#f6e7c1",
    behind: path("M-22 -18Q-40 10 -26 32L0 26z", "#3d2418"),
    hair: path("M-27 14Q-32 -32 2 -32Q26 -30 25 -12Q6 -14 -4 -18Q-12 0 -14 14z", "#3d2418"),
    body: buttons(), arm: [[-4, -158], [8, -122], [30, -104]],
    front: `<path class="lead" d="M30 -104Q38 -50 54 -40Q66 -34 62 -22" fill="none" stroke="#2f7fb3" stroke-width="5" stroke-linecap="round"/><circle cx="61" cy="-15" r="7" fill="none" stroke="#2f7fb3" stroke-width="4"/>` }),

  ladder: () => person({ skin: S.e, coat: "#5a86a8", hem: -88, legs: "#31517a", s: 1.06,
    hair: path("M-26 0Q-28 -30 2 -30Q24 -29 25 -14Q0 -20 -26 0z", "#1d1414"),
    hat: path("M-28 -12Q-26 -37 2 -37Q24 -36 27 -12L38 -9Q36 -5 -28 -8z", "#f6b92b"),
    body: box(-16, -140, 32, 56, "#31517a", 4) + line([[-12, -140], [-14, -172]], "#31517a", 7) + line([[12, -140], [14, -172]], "#31517a", 7),
    arm: [[-4, -158], [4, -130], [28, -140]],
    under: `<g transform="rotate(6 34 0)">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => line([[24, -26 - i * 30], [52, -26 - i * 30]], "#d59a4f", 5)).join("")}${line([[23, 0], [23, -290]], "#b97b33", 7)}${line([[53, 0], [53, -290]], "#b97b33", 7)}</g>` }),

  newcomer: () => person({ skin: S.d, coat: "#6fae9e", hem: -54, legs: "#5d3b52", wide: 40, s: 0.98, scarf: "#d4548a",
    hair: path("M-26 10Q-32 -30 2 -31Q26 -30 25 -13Q8 -16 -6 -14Q-14 0 -12 10z", "#e8c15a"),
    hat: path("M-27 -12Q-26 -36 0 -37Q24 -36 26 -13z", "#a63d6b") + dot(-1, -39, 7, "#fffaf0"),
    arm: [[-4, -158], [-4, -122], [0, -92]],
    front: box(-28, -88, 62, 44, "#c97a3d", 6) + line([[-14, -88], [-14, -45]], "#8a4f2a", 4) + line([[20, -88], [20, -45]], "#8a4f2a", 4) + `<path d="M-6 -88v-8h16v8" fill="none" stroke="#8a4f2a" stroke-width="5"/>` }),

  dog: () => `<g>
    <g class="tail">${line([[-34, -14], [-54, -22], [-60, -40]], "#b9763a", 11)}</g>
    ${path("M-40 0Q-48 -46 -14 -72L12 -84Q34 -60 26 0z", "#cf8b48")}${path("M-40 0Q-46 -36 -18 -36Q4 -34 2 0z", "#b9763a")}
    ${line([[18, -46], [20, -6]], "#cf8b48", 14)}${path("M10 0v-7q10-6 17 0q7 1 8 7z", "#fff3dc")}${path("M-22 0v-7q10-6 17 0q7 1 8 7z", "#fff3dc")}
    ${path("M10 -80Q32 -70 28 -34Q14 -44 6 -64z", "#fff3dc")}
    <g class="head" transform="translate(12 -96)"><g class="face">
      ${path("M-22 6Q-24 -26 4 -28Q22 -26 24 -10L46 -4Q52 2 46 10Q30 18 10 20Q-16 22 -22 6z", "#cf8b48")}
      ${path("M22 -4L46 -4Q52 2 46 10Q30 17 20 14z", "#fff3dc")}${oval(47, -2, 6, 5, INK)}${dot(18, -10, 3.4, INK)}
      ${path("M-10 -24Q-34 -24 -30 12Q-22 22 -12 8Q-4 -8 -10 -24z", "#8a5226")}</g></g>
    ${line([[-4, -76], [22, -68]], "#2f7fb3", 7)}${dot(22, -58, 7, "#f6b92b")}</g>`,
};

// ---- The street ----
export const W = 2960, H = 640, FLOOR = 500;

const goods = [
  () => [0, 1, 2].map((i) => box(28 + i * 62, 130, 46, 60, ["#d5402b", "#f6b92b", "#2f9e8f"][i], 6) + box(36 + i * 62, 118, 30, 14, "#fffaf0", 3)).join(""),
  () => [0, 1, 2].map((i) => path(`M${24 + i * 66} 190q4 -50 24 -50q22 0 26 50z`, ["#8f5fb0", "#e07b39", "#4f79b8"][i]) + dot(48 + i * 66, 138, 6, "#fffaf0") + line([[74 + i * 66, 172], [84 + i * 66, 158]], ["#8f5fb0", "#e07b39", "#4f79b8"][i], 8)).join(""),
  () => dot(60, 142, 36, "#5a9bc4") + path("M40 130q16 -22 34 -6q-4 20 -18 18z", "#6fae5a") + line([[60, 178], [60, 190]], "#8a4f2a", 8) + box(120, 126, 70, 64, "#a9713f", 5) + dot(155, 158, 23, "#fffaf0") + line([[155, 158], [155, 143]], INK, 3) + line([[155, 158], [165, 163]], INK, 3),
  () => [0, 1, 2, 3].map((i) => line([[34 + i * 48, 190], [44 + i * 48, 92]], ["#d4548a", "#2f9e8f", "#e2602c", "#39415c"][i], 13) + `<path d="M${44 + i * 48} 90q2 -16 14 -12" fill="none" stroke="#8a4f2a" stroke-width="5" stroke-linecap="round"/>`).join(""),
  () => path("M30 190h54l-12 -36h-30z", "#c23b32") + line([[57, 154], [57, 112]], "#8a4f2a", 6) + path("M26 114h62l-16 -44h-30z", "#f6b92b") + [0, 1, 2, 3].map((i) => box(116, 176 - i * 17, 78 - i * 6, 14, ["#4f79b8", "#e9587b", "#2f9e8f", "#e07b39"][i], 3)).join(""),
  () => [0, 1].map((i) => path(`M${26 + i * 90} 190q-4 -14 10 -16l6 -36h34l6 36q14 2 10 16z`, ["#39415c", "#7a4a2c"][i])).join("") + path("M34 118q30 -56 60 0z", "#d5402b"),
];

function shopWindow(x, i) {
  return `<g transform="translate(${x} 200)">${box(-8, -8, 236, 226, "#17443d", 6)}${box(0, 0, 220, 210, "#f7e3b0", 2)}
    ${path("M0 0H220V44Q110 74 0 44z", "#fbeecb")}${goods[i % goods.length]()}${box(0, 190, 220, 20, "#d9b777")}
    <path d="M150 0L90 190M190 0L130 190" stroke="#fff" stroke-width="10" opacity=".28"/></g>`;
}

// The pickle window. There's a shelf, and a label, and that's all.
function pickleWindow(x) {
  const jar = (a, b) => box(a, b + 8, 34, 42, "#8fae4b", 7) + box(a + 4, b, 26, 10, "#d5402b", 2);
  return `<g transform="translate(${x} 200)">${box(-8, -8, 236, 226, "#17443d", 6)}${box(0, 0, 220, 210, "#f7e3b0", 2)}${box(0, 84, 220, 9, "#a9713f")}
    ${[14, 62, 110, 158].map((a) => box(a, 42, 34, 34, "#d4548a", 7) + box(a + 4, 34, 26, 10, "#fffaf0", 2)).join("")}
    ${box(70, 93, 80, 20, "#fffaf0", 2)}<text x="110" y="108" class="sign" font-size="15" fill="${INK}">JAM</text>
    ${box(0, 176, 220, 9, "#a9713f")}${box(62, 185, 96, 22, "#fffaf0", 2)}<text x="110" y="201" class="sign" font-size="16" fill="${INK}">PICKLE</text></g>`;
}

function door(x, words) {
  return `<g transform="translate(${x} 0)">${box(-68, 176, 136, 300, "#17443d", 4)}${box(-56, 226, 112, 250, "#d5402b", 3)}${box(-42, 242, 84, 124, "#f7e3b0", 3)}${dot(40, 390, 7, "#f6b92b")}
    ${box(-62, 182, 124, 36, "#fffaf0", 4)}<text x="0" y="208" class="sign" font-size="25" fill="#c23b32">${words}</text></g>`;
}

export function street() {
  const wins = [];
  for (let i = 0; i < 8; i++) { const x = 440 + i * 261; wins.push(i === 4 ? pickleWindow(x) : shopWindow(x, i)); }
  let slabs = "";
  for (let x = -600; x < W + 600; x += 120) slabs += `<path d="M${x} 474L${x - 40} 606" stroke="#d3c3a8" stroke-width="3"/>`;
  return `${box(-900, -400, W + 1800, 880, "#b7ddE4")}
    ${box(-900, -60, 1000, 540, "#d98e6d")}${box(W - 60, -60, 1000, 540, "#c9a27c")}
    ${[-700, -480, -260, -60].map((x) => box(x, 150, 100, 150, "#7fa9bd", 4) + box(x - 8, 300, 116, 10, "#fffaf0")).join("")}
    ${[W + 40, W + 260, W + 480].map((x) => box(x, 150, 100, 150, "#7fa9bd", 4) + box(x - 8, 300, 116, 10, "#fffaf0")).join("")}
    ${box(90, -400, W - 140, 880, "#24695e")}${[...Array(11)].map((_, i) => box(170 + i * 250, -330, 120, 190, "#fffaf0", 4) + box(180 + i * 250, -320, 100, 170, i % 4 === 2 ? "#f7e3b0" : "#9cc7d0") + box(180 + i * 250, -240, 100, 8, "#fffaf0")).join("")}${box(70, 20, W - 100, 16, "#17443d")}${box(90, 36, W - 140, 96, "#1c574d")}${box(70, 132, W - 100, 12, "#17443d")}
    ${[400, 1140, 1880, 2620].map((x) => `<text x="${x}" y="104" class="sign" font-size="56" fill="#f6d98a">HOBB &amp; DAUGHTERS</text>`).join("")}
    ${box(90, 440, W - 140, 40, "#17443d")}${wins.join("")}${door(300, "WAY OUT")}${door(2690, "WAY IN")}
    ${box(-900, 474, W + 1800, 132, "#e6d9c0")}${slabs}${box(-900, 606, W + 1800, 14, "#b9a98c")}${box(-900, 620, W + 1800, 600, "#6f6a78")}`;
}
