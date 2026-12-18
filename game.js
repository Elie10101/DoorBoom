"use strict";
const $ = (id) => document.getElementById(id),
  world = $("world"),
  ctx = world.getContext("2d");
let pen = ctx;
const box = (x, y, w, h, color) => {
  pen.fillStyle = color;
  pen.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};
const ink = "#110c1e",
  gold = "#ffbf29",
  light = "#fff59a",
  red = "#f04436";
function disc(x, y, r, c) {
  for (let a = -r; a <= r; a++) {
    let b = Math.round(Math.sqrt(r * r - a * a));
    box(x - b, y + a, 2 * b + 1, 1, c);
  }
}
function star(x, y, c) {
  box(x - 2, y, 5, 1, c);
  box(x, y - 2, 1, 5, c);
}
function coin(x, y, r = 6) {
  disc(x, y, r + 1, ink);
  disc(x, y, r, "#de7024");
  disc(x, y - 1, r - 1, gold);
  disc(x, y - 1, r - 3, "#e99119");
  box(x - 1, y - r + 2, 2, r * 2 - 5, light);
  box(x - r + 2, y - 3, 2, 3, light);
}
function tnt(x, y) {
  for (let i = -1; i <= 1; i++) {
    let a = x + 5 * i,
      b = y + Math.abs(i) * 2;
    box(a - 3, b - 7, 7, 15, ink);
    box(a - 2, b - 6, 5, 13, "#ad2434");
    box(a - 2, b - 6, 3, 12, red);
    box(a - 2, b - 5, 1, 10, "#ff9970");
  }
  box(x - 8, y - 1, 17, 5, ink);
  box(x - 7, y, 15, 3, "#67657b");
  box(x - 3, y - 1, 7, 5, ink);
  box(x - 2, y, 5, 3, light);
  box(x, y - 10, 2, 4, ink);
  star(x + 2, y - 10, gold);
}
function art(canvas) {
  canvas.width = canvas.height = 26;
  pen = canvas.getContext("2d");
  switch (canvas.dataset.art) {
    case "bomb":
      disc(11, 15, 10, ink);
      disc(11, 15, 9, "#302940");
      disc(10, 13, 7, "#544e70");
      disc(12, 15, 6, "#302940");
      box(5, 10, 3, 4, "#fff");
      box(7, 9, 3, 2, "#fff");
      box(12, 4, 7, 5, ink);
      box(13, 5, 5, 2, "#9286a3");
      box(16, 2, 5, 2, "#cd8151");
      disc(21, 4, 3, red);
      star(21, 4, light);
      box(24, 0, 2, 2, gold);
      box(24, 8, 2, 2, gold);
      break;
    case "coin":
      coin(13, 13, 10);
      break;
    case "cash":
      coin(9, 16, 7);
      coin(16, 10, 7);
      star(5, 4, light);
      break;
    case "tnt":
      tnt(12, 13);
      break;
    case "bolt":
    case "up":
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 7; j++) {
          if (canvas.dataset.art === "bolt") {
            box(11 - j + i * 3, 2 + i * 10 + j * 1.6, 9 - j * i, 3, "#ee903b");
            box(10 - j + i * 3, 1 + i * 10 + j * 1.6, 8 - j * i, 2, light);
          } else {
            box(11 - j, 2 + i * 10 + j, 4, 5, "#61e3a3");
            box(11 + j, 2 + i * 10 + j, 4, 5, "#61e3a3");
          }
        }
      break;
    case "bot":
      box(2, 8, 22, 15, ink);
      box(5, 6, 16, 17, ink);
      box(12, 3, 2, 6, "#9eaadc");
      disc(13, 3, 2, red);
      box(4, 10, 18, 10, "#8391b9");
      box(6, 8, 14, 13, "#d8e8ff");
      box(6, 11, 14, 7, ink);
      for (let j of [8, 15]) box(j, 12, 3, 4, "#3ef6ff");
      break;
    case "cup":
      for (let i of [6, 19]) {
        disc(i, 9, 5, gold);
        disc(i, 9, 3, "#302942");
      }
      box(11, 14, 4, 7, gold);
      box(7, 20, 12, 3, "#cb732a");
      box(8, 20, 10, 1, light);
      disc(13, 10, 6, "#ed9222");
      box(6, 4, 15, 8, gold);
      box(5, 3, 17, 2, light);
      box(8, 6, 2, 5, light);
      star(21, 16, light);
      break;
    case "chain":
      for (let [x, y] of [
        [6, 17],
        [19, 17],
        [13, 8],
      ]) {
        disc(x, y, 6, ink);
        disc(x, y, 5, "#8a4fc0");
        disc(x - 1, y - 1, 3, "#cc8cff");
        star(x - 2, y - 2, "white");
      }
      break;
  }
  pen = ctx;
}
const upgrades = [
  ["Blast power", "tnt", 25, (i) => damage() + " damage"],
  [
    "Auto bomber",
    "bot",
    60,
    (i) => (i + permanent(2) ? (i + permanent(2)) + " blasts/sec total" : "Unlock auto fire"),
  ],
  ["Cash boost", "cash", 40, (i) => "+" + i * 25 + "% payout"],
  [
    "Chain blast",
    "chain",
    100,
    (i) => (i ? i * 20 + "% carryover" : "Hit the next door"),
  ],
];
$("list").innerHTML = upgrades
  .map(
    ([title, icon], i) =>
      '<div class="row"><canvas data-art="' +
      icon +
      '"></canvas><div><strong>' +
      title +
      '</strong><span id="desc' +
      i +
      '"></span></div><button aria-label="Upgrade ' +
      title +
      '" id="buy' +
      i +
      '"></button></div>',
  )
  .join("");
document.querySelectorAll("[data-art]").forEach(art);
const zones = [
  [
    "Oak Door",
    "Timber King",
    "#49405e",
    "#674f75",
    "#912f19",
    "#cb6128",
    "#ffac52",
    "#ff8426",
  ],
  [
    "Iron Gate",
    "The Foundry",
    "#304056",
    "#516273",
    "#2d394e",
    "#667899",
    "#bddbef",
    "#38ceff",
  ],
  [
    "Jade Temple",
    "Serpent King",
    "#21404a",
    "#356359",
    "#145445",
    "#239271",
    "#7de888",
    "#44ffd2",
  ],
  [
    "Void Portal",
    "Void Lord",
    "#342852",
    "#624586",
    "#592480",
    "#9244cb",
    "#ed90ff",
    "#ce4fff",
  ],
  [
    "Golden Vault",
    "Final Vault",
    "#503142",
    "#82504d",
    "#a54e1a",
    "#e59a28",
    "#fff280",
    "#ff4536",
  ],
];
let s = {
  level: 1,
  money: 0,
  lv: [0, 0, 0, 0],
  charge: 0,
  mission: 0,
  count: 0,
  mute: false,
  hp: 40,
  layers: [],
};
const key = "doorBoomV1";
try {
  Object.assign(s, JSON.parse(localStorage.getItem(key)));
  $("save").textContent = "Progress saves in this browser.";
} catch {
  $("save").textContent = "Saving unavailable in this browser.";
}
// Old saves have no layers; keep their current run completely intact.
if (!Array.isArray(s.layers)) s.layers = [];
s.layers = s.layers.map((layer) => ({
  currency: Math.max(0, Number.isFinite(layer?.currency) ? Math.floor(layer.currency) : 0),
  resets: Math.max(1, Number.isFinite(layer?.resets) ? Math.floor(layer.resets) : 1),
  levels: Array.from({ length: 3 }, (_, i) =>
    Math.max(0, Math.min(20, Math.floor(Number(layer?.levels?.[i]) || 0)))),
}));
let upgradePage = -1, pendingReset = null, pageCount = -1, prestigeShopState = "";
const layerNames = ["Ember", "Crystal", "Void", "Celestial", "Infinity"],
  currencyNames = ["Embers", "Crystals", "Void shards", "Star cores", "Infinity sparks"],
  layerName = (i) => layerNames[i % 5] + (i >= 5 ? " " + (Math.floor(i / 5) + 1) : ""),
  currencyName = (i) => currencyNames[i % 5] + (i >= 5 ? " (tier " + (i + 1) + ")" : ""),
  requirement = (i) => (i + 1) * 25,
  cleared = () => s.level - 1,
  prestigeGain = (i) => cleared() < requirement(i) ? 0 : 3 + Math.floor((cleared() - requirement(i)) / 5),
  permanent = (perk) => s.layers.reduce((sum, layer, i) => sum + layer.levels[perk] * (i + 1), 0),
  prestigeCost = (level) => 2 ** (level + 1),
  resetTarget = () => upgradePage < 0
    ? (prestigeGain(s.layers.length) ? s.layers.length : Math.max(0, s.layers.length - 1))
    : upgradePage;
function showUpgradePage(page) {
  upgradePage = page;
  renderPrestige();
}
function renderPrestige() {
  const nextAvailable = prestigeGain(s.layers.length) > 0;
  const visibleLayers = s.layers.length + Number(nextAvailable);
  const pagesState = s.layers.length + ":" + nextAvailable;
  if (upgradePage >= visibleLayers) upgradePage = -1;
  $("upgrade-pages").hidden = visibleLayers === 0;
  $("prestige-card").hidden = visibleLayers === 0;
  $("prestige-help").hidden = visibleLayers === 0;
  $("prestige-erase-warning").hidden = visibleLayers === 0;
  if (pageCount !== pagesState) {
    pageCount = pagesState;
    $("upgrade-pages").replaceChildren();
    for (let i = -1; i < visibleLayers; i++) {
      const button = document.createElement("button");
      button.textContent = i < 0 ? "Cash" : layerName(i) + (i === s.layers.length ? " · NEW" : "");
      button.onclick = () => showUpgradePage(i);
      $("upgrade-pages").append(button);
    }
  }
  [...$("upgrade-pages").children].forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i - 1 === upgradePage));
  });
  $("list").hidden = upgradePage !== -1;
  $("prestige-shop").hidden = upgradePage === -1;
  const target = resetTarget(), required = requirement(target), gain = prestigeGain(target);
  $("reset-progress").textContent = layerName(target) + " · " + Math.min(cleared(), required) + "/" + required + " doors cleared this run";
  $("reset-meter").max = required;
  $("reset-meter").value = Math.min(cleared(), required);
  $("prestige-open").disabled = gain === 0;
  $("prestige-open").textContent = gain ? "RESET: +" + gain + " " + currencyName(target).toUpperCase() : "CLEAR DOOR " + required;
  if (upgradePage < 0) return;
  const layer = s.layers[upgradePage];
  const shopState = JSON.stringify([upgradePage, layer]);
  if (shopState === prestigeShopState) return;
  prestigeShopState = shopState;
  $("prestige-wallet").textContent = (layer?.currency || 0) + " " + currencyName(upgradePage);
  $("prestige-description").textContent = layer
    ? "Permanent across every reset. " + layer.resets + " resets collected. Replay this layer to earn more currency."
    : "Clear " + required + " doors in one run, then reset to unlock this page. First reset earns at least 3 " + currencyName(upgradePage) + ".";
  $("prestige-list").replaceChildren();
  ["Eternal blast", "Golden legacy", "Ghost bombers"].forEach((name, perk) => {
    const level = layer?.levels[perk] || 0, weight = upgradePage + 1;
    const row = document.createElement("div");
    row.className = "row";
    const description = document.createElement("div"), title = document.createElement("strong"), detail = document.createElement("span");
    title.textContent = name;
    detail.textContent = "Lv. " + level + "/20 · " + (perk === 0 ? "×" + 2 ** weight + " damage per level" : perk === 1 ? "×" + (1.75 ** weight).toFixed(2) + " door cash per level" : "+" + weight + " auto blasts/sec per level");
    description.append(title, detail);
    const buy = document.createElement("button");
    buy.textContent = !layer ? "LOCKED" : level === 20 ? "MAX" : prestigeCost(level).toLocaleString();
    buy.setAttribute("aria-label", "Upgrade " + name + " for " + prestigeCost(level) + " " + currencyName(upgradePage));
    buy.disabled = !layer || level >= 20 || layer.currency < prestigeCost(level);
    buy.onclick = () => {
      if (!layer || layer.levels[perk] >= 20 || layer.currency < prestigeCost(layer.levels[perk])) return;
      layer.currency -= prestigeCost(layer.levels[perk]);
      layer.levels[perk]++;
      sound(600, 0.2);
      update();
    };
    row.append(description, buy);
    $("prestige-list").append(row);
  });
}
$("prestige-open").onclick = () => {
  const target = resetTarget();
  if (!prestigeGain(target)) return;
  release();
  pendingReset = target;
  $("prestige-gain").textContent = "+" + prestigeGain(target) + " " + currencyName(target) +
    (target === s.layers.length ? " and a new permanent upgrade page: " + layerName(target) + "." : ". Spend them on " + layerName(target) + " upgrades.") +
    " Each extra 5 doors cleared earns +1 currency.";
  $("prestige-dialog").showModal();
};
$("prestige-cancel").onclick = () => $("prestige-dialog").close();
$("prestige-dialog").onclose = () => { pendingReset = null; };
$("prestige-confirm").onclick = () => {
  const target = pendingReset;
  if (target === null || target > s.layers.length || !prestigeGain(target)) return;
  const gain = prestigeGain(target);
  if (!s.layers[target]) s.layers.push({ currency: 0, resets: 0, levels: [0, 0, 0] });
  s.layers[target].currency += gain;
  s.layers[target].resets++;
  Object.assign(s, { level: 1, money: 0, lv: [0, 0, 0, 0], charge: 0, mission: 0, count: 0, hp: 40 });
  pendingReset = null;
  release();
  auto = 0;
  particles = [];
  shake = flash = 0;
  upgradePage = target;
  $("prestige-dialog").close();
  scenery();
  update();
  tell("+" + gain + " " + currencyName(target).toUpperCase());
};
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    $("save").textContent = "Saving unavailable in this browser.";
  }
}
const boss = () => s.level % 5 === 0,
  zone = () => zones[Math.floor((s.level - 1) / 5) % 5],
  maxHp = () =>
    Math.round((40 * 1.24 ** (s.level - 1) * (boss() ? 2 : 1)) / 5) * 5,
  reward = () =>
    Math.round(
      25 * 1.18 ** (s.level - 1) * (boss() ? 3 : 1) * (1 + s.lv[2] * 0.25) * 1.75 ** permanent(1),
    ),
  damage = () => Math.round(10 * 1.57 ** s.lv[0] * 2 ** permanent(0)),
  goal = () => 3 + (s.mission % 3),
  bonus = () => Math.round(35 * 1.75 ** s.mission),
  money = (n) =>
    "$" +
    (n < 10000
      ? n
      : n < 1e6
        ? (n / 1000).toFixed(1) + "K"
        : n < 1e9
          ? (n / 1e6).toFixed(1) + "M"
          : n.toExponential(1)),
  cost = (i) => Math.round(upgrades[i][2] * [1.98, 2.6, 2.1, 2][i] ** s.lv[i]),
  limit = [100, 5, 12, 5];
function update() {
  $("cash").textContent = money(s.money);
  $("stage").textContent = "DOOR " + String(s.level).padStart(2, "0");
  $("loot").textContent = "+" + money(reward());
  $("name").textContent = zone()[+boss()].toUpperCase();
  $("life").style.width = (100 * s.hp) / maxHp() + "%";
  $("health").textContent = s.hp + " / " + maxHp() + " HP";
  $("charge").style.width = s.charge * 10 + "%";
  $("mega").disabled = s.charge < 10;
  $("pct").textContent = s.charge === 10 ? "READY!" : s.charge * 10 + "%";
  upgrades.forEach((u, i) => {
    let btn = $("buy" + i),
      max = s.lv[i] >= limit[i];
    $("desc" + i).textContent =
      "Lv. " + (s.lv[i] + (i === 0 ? 1 : 0)) + " · " + u[3](s.lv[i]);
    btn.disabled = max || s.money < cost(i);
    btn.textContent = max ? "MAX" : money(cost(i));
  });
  $("goal").textContent =
    "Break " +
    goal() +
    " doors (" +
    Math.min(s.count, goal()) +
    "/" +
    goal() +
    ")";
  $("claim").disabled = s.count < goal();
  $("claim").textContent = s.count < goal() ? "+" + money(bonus()) : "CLAIM";
  $("sound").innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3Z"/><path d="' +
    (s.mute ? "M16 9l6 6m0-6-6 6" : "M16 8q4 4 0 8M19 5q7 7 0 14") +
    '"/></svg>';
  renderPrestige();
  save();
}
// Cache masonry and floor between blasts.
const bg = document.createElement("canvas");
bg.width = 360;
bg.height = 224;
let seed = 1;
function random(n) {
  seed = (seed * 16807) % 2147483647;
  return Math.floor((seed / 2147483647) * n);
}
function scenery() {
  pen = bg.getContext("2d");
  seed = 56;
  const [, , wall, rim] = zone();
  box(0, 0, 360, 224, "#211a30");
  for (let j = 0; j < 13; j++)
    for (let x = -random(30); x < 360;) {
      let w = 25 + random(17),
        y = j * 15;
      box(x, y, w - 1, 14, wall);
      box(x + 1, y, w - 3, 1, rim);
      box(x, y + 1, 1, 11, rim);
      box(x, y + 12, w - 1, 2, "#130e213d");
      for (let k = 0; k < 6; k++)
        box(
          x + random(w - 6),
          y + random(10) + 2,
          random(5) + 1,
          2,
          "#110b1b25",
        );
      box(x, y, w - 1, 14, "rgba(10,4,28," + random(32) / 100 + ")");
      x += w;
    }
  for (let x of [21, 75, 267, 321]) {
    box(x - 4, 0, 26, 190, "#160f2477");
    for (let y = 0; y < 190; y += 26) {
      box(x, y, 18, 25, wall);
      box(x, y, 3, 24, rim);
      box(x + 14, y, 4, 25, "#100a1b55");
      box(x, y, 18, 2, rim);
    }
    for (let y of [39, 166, 179]) {
      box(x - 4, y, 26, 10, ink);
      box(x - 3, y, 24, 7, wall);
      box(x - 3, y, 24, 2, rim);
    }
  }
  for (let j = 0; j < 4; j++)
    for (let x = -random(55); x < 360; x += 54) {
      let y = 189 + j * 10;
      box(x, y, 53, 9, wall);
      box(x, y, 53, 1, rim);
      for (let a = 0; a < 9; a++)
        box(x + random(45), y + random(8), random(9), 1, "#15112555");
    }
  for (let i = 0; i < 170; i++) {
    let x = random(360),
      y = 184 + random(32);
    box(x, y, random(6) + 1, 2, ink);
    box(x, y - 1, 3, 1, rim);
  }
  for (let x of [47, 103, 250, 296, 309])
    for (let y = -5; y < 54 + (Math.abs(x - 180) % 47); y += 8) {
      box(x, y, 5, 9, ink);
      box(x + 1, y + 1, 1, 6, "#73667e");
      box(x + 2, y + 2, 1, 4, wall);
      box(x + 1, y + 6, 3, 5, ink);
    }
  const shade = pen.createRadialGradient(180, 126, 64, 180, 126, 185);
  shade.addColorStop(0, "#12082211");
  shade.addColorStop(1, "#080518db");
  box(0, 0, 360, 224, shade);
  for (let [x, y, w] of [
    [15, 155, 42],
    [49, 175, 30],
    [296, 162, 39],
    [320, 184, 35],
  ]) {
    box(x - 2, y - 2, w + 4, w + 4, ink);
    box(x, y, w, w, "#482431");
    for (let a = 2; a < w; a += 6) box(x + a, y, 4, w, "#713634");
    for (let i = 0; i < w - 4; i++) {
      box(x + i, y + i, 5, 4, "#a25438");
      box(x + w - i - 4, y + i, 4, 4, "#8d493a");
    }
    for (let a of [0, w - 5]) {
      box(x + a, y, 5, w, "#844333");
      box(x, y + a, w, 5, "#995035");
      box(x, y + a, w, 1, "#d17b47");
      for (let b of [2, w - 3]) box(x + a + 2, y + b, 2, 2, ink);
    }
  }
  pen = ctx;
}
function glow(x, y, r, c) {
  let g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, c);
  g.addColorStop(1, c + "00");
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  box(x - r, y - r, r * 2, r * 2, g);
  ctx.restore();
}
function torch(x, t) {
  let c = zone()[7];
  box(x - 6, 111, 12, 16, ink);
  box(x - 2, 106, 4, 24, "#934027");
  box(x - 8, 103, 16, 8, ink);
  box(x - 7, 105, 14, 2, "#968097");
  glow(x, 96, 49, c);
  for (let i = -6; i < 7; i++) {
    let h =
      12 - Math.abs(i) + Math.sin(t * 14 + i) * 3 + Math.sin(i * 2 + t * 9) * 3;
    box(x + i, 104 - h, 1, h, c);
    box(x + i, 104 - h * 0.66, 1, h * 0.66, gold);
    if (Math.abs(i) < 4) box(x + i, 104 - h * 0.42, 1, h * 0.42, "#fff9bb");
  }
}
function door() {
  seed = s.level + 10;
  const [, , wall, rim, dark, mid, hi] = zone(),
    steel = boss() ? gold : "#8890ac";
  box(117, 191, 126, 6, "#130b21aa");
  box(121, 47, 118, 146, ink);
  for (let x of [124, 220])
    for (let y = 55; y < 188; y += 19) {
      box(x, y, 16, 18, wall);
      box(x, y, 16, 2, rim);
      box(x, y, 2, 17, rim);
      box(x + 13, y, 3, 18, "#241b36");
    }
  for (let i = 0; i < 6; i++) {
    let x = 123 + i * 19;
    box(x, 49, 18, 14, wall);
    box(x, 49, 18, 2, rim);
    box(x, 51, 2, 10, rim);
  }
  box(113, 189, 134, 5, ink);
  box(115, 189, 130, 3, rim);
  for (let i = 0; i < 7; i++) {
    let x = 142 + i * 11;
    box(x, 66, 10, 122, dark);
    box(x + 1, 67, 8, 119, mid);
    box(x + 1, 67, 1, 117, hi);
    for (let j = 0; j < 11; j++)
      box(
        x + 2 + random(7),
        68 + random(95),
        1,
        4 + random(20),
        random(2) ? "#210c2240" : "#fff9a529",
      );
  }
  for (let y of [73, 167]) {
    box(138, y, 84, 13, ink);
    box(139, y + 1, 82, 9, "#454059");
    box(140, y + 1, 80, 2, steel);
    box(140, y + 9, 80, 1, "#68617a");
    for (let x of [144, 157, 178, 199, 213]) {
      box(x, y + 4, 4, 5, ink);
      box(x, y + 4, 3, 3, steel);
      box(x, y + 4, 2, 1, "#fff");
    }
  }
  if (zone() !== zones[0] || boss()) {
    for (let r of [30, 25, 21]) disc(180, 126, r, r === 25 ? steel : ink);
    disc(180, 126, 19, dark);
    for (let j = 0; j < 8; j++) {
      let x = 180 + Math.cos((j * Math.PI) / 4) * 16,
        y = 126 + Math.sin((j * Math.PI) / 4) * 16;
      disc(x, y, 2, hi);
    }
    disc(180, 125, 6, ink);
    box(177, 125, 7, 11, ink);
  } else {
    box(200, 115, 14, 25, ink);
    box(202, 117, 10, 21, "#ac5927");
    disc(207, 124, 6, ink);
    disc(207, 123, 5, gold);
    box(204, 120, 4, 3, light);
    box(206, 131, 3, 5, ink);
  }
  if (boss()) {
    box(166, 49, 28, 12, gold);
    for (let x of [166, 178, 190]) box(x, 42, 4, 9, gold);
    disc(180, 54, 3, red);
  }
  for (let j = 0; j < Math.floor(9 * (1 - s.hp / maxHp())); j++) {
    let x = 148 + random(60),
      y = 80 + random(78);
    for (let k = 0; k < 10; k++) {
      x += random(5) - 2;
      box(x, y, 3, 3, ink);
      y += 2;
    }
  }
}
let audio;
function sound(freq, duration, boom = false) {
  if (s.mute || !window.AudioContext) return;
  audio ??= new AudioContext();
  let a = audio,
    t = a.currentTime,
    g = a.createGain(),
    o = a.createOscillator();
  g.connect(a.destination);
  g.gain.setValueAtTime(0.12, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + duration);
  o.frequency.value = freq;
  o.frequency.exponentialRampToValueAtTime(
    boom ? 30 : freq * 1.7,
    t + duration,
  );
  o.type = boom ? "triangle" : "square";
  o.connect(g);
  o.start();
  o.stop(t + duration);
  if (boom) {
    let b = a.createBuffer(
        1,
        Math.floor(a.sampleRate * duration),
        a.sampleRate,
      ),
      data = b.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    let noise = a.createBufferSource(),
      f = a.createBiquadFilter();
    noise.buffer = b;
    f.frequency.value = 1400;
    noise.connect(f);
    f.connect(g);
    noise.start();
  }
}
let particles = [],
  shake = 0,
  flash = 0,
  timer,
  aim = [180, 128],
  held = false,
  next = 0,
  auto = 0,
  point = null;
function tell(msg) {
  clearTimeout(timer);
  $("notice").textContent = msg;
  timer = setTimeout(() => ($("notice").textContent = ""), 1700);
}
function burst(x, y, n) {
  for (let i = 0; i < n; i++) {
    let angle = Math.random() * Math.PI * 2,
      v = 30 + Math.random() * 145;
    particles.push({
      x,
      y,
      vx: Math.sin(angle) * v,
      vy: Math.cos(angle) * v - 55,
      time: 0.25 + Math.random() * 0.55,
      c: [red, gold, light, zone()[4], zone()[6]][i % 5],
      size: 2 + Math.random() * 5,
      coin: n > 40 && i % 8 === 0,
    });
  }
}
function hit(type = "manual") {
  if (document.querySelector("dialog[open]")) return;
  let mega = type === "mega",
    manual = type === "manual",
    crit =
      manual && point && Math.hypot(point[0] - aim[0], point[1] - aim[1]) < 13;
  if (mega && s.charge < 10) return;
  if (manual) s.charge = Math.min(10, s.charge + 1);
  if (mega) s.charge = 0;
  let power = damage() * (mega ? 8 : crit ? 2 : 1),
    total = 0,
    broken = 0,
    win = false;
  let [x, y] = crit
    ? aim
    : [180 + Math.random() * 44 - 22, 98 + Math.random() * 55];
  burst(x, y, mega ? 120 : 18);
  shake = mega ? 8 : 2;
  flash = 0.11;
  particles.push({
    x,
    y: y - 10,
    vy: -47,
    vx: 0,
    time: 0.57,
    text: (crit ? "CRIT! " : "-") + power,
    c: crit ? gold : "white",
  });
  while (power >= s.hp) {
    power -= s.hp;
    total += reward();
    broken++;
    burst(180, 127, 75);
    shake = 6;
    if (s.level === 25) win = true;
    s.level++;
    s.count++;
    s.hp = maxHp();
    if (!mega) power = Math.floor(power * s.lv[3] * 0.2);
  }
  s.hp -= power;
  s.money += total;
  if (win) {
    release();
    $("victory").showModal();
  }
  if (broken) {
    scenery();
    tell(
      win
        ? "YOU WIN!  ENDLESS MODE"
        : (broken > 1 ? broken + "X CHAIN!  " : "") + "+" + money(total),
    );
    setTimeout(() => sound(550, 0.18), 120);
  } else if (crit) tell("DOUBLE DAMAGE!");
  sound(mega ? 240 : 145, broken || mega ? 0.52 : 0.23, true);
  update();
}
upgrades.forEach(
  (u, i) =>
    ($("buy" + i).onclick = () => {
      if (s.money < cost(i) || s.lv[i] >= limit[i]) return;
      s.money -= cost(i);
      s.lv[i]++;
      sound(430, 0.22);
      update();
    }),
);
$("claim").onclick = () => {
  if (s.count < goal()) return;
  s.money += bonus();
  tell("MISSION +" + money(bonus()));
  s.count = 0;
  s.mission++;
  sound(710, 0.3);
  update();
};
$("sound").onclick = () => {
  s.mute = !s.mute;
  update();
  sound(400, 0.13);
};
$("mega").onclick = () => hit("mega");
$("continue").onclick = () => $("victory").close();
const modal = document.querySelector("dialog");
modal.id = "helpBox";
$("help").onclick = () => {
  release();
  modal.showModal();
};
$("close").onclick = () => modal.close();
$("reset").onclick = () => {
  if ($("reset").textContent === "CONFIRM RESET") {
    try {
      localStorage.removeItem(key);
    } catch {}
    location.reload();
  } else $("reset").textContent = "CONFIRM RESET";
};
modal.onclose = () => ($("reset").textContent = "ERASE ALL PROGRESS");
function position(e) {
  let r = world.getBoundingClientRect(),
    scale = Math.max(r.width / 360, r.height / 224);
  point = [
    180 + (e.clientX - r.left - r.width / 2) / scale,
    112 + (e.clientY - r.top - r.height / 2) / scale,
  ];
}
function press() {
  if (held) return;
  held = true;
  $("blast").classList.add("held");
  next = performance.now() + 265;
  hit();
}
function release() {
  held = false;
  point = null;
  $("blast").classList.remove("held");
}
for (let el of [$("arena"), $("blast")]) {
  el.onpointerdown = (e) => {
    if (e.button !== 0) return;
    el.setPointerCapture(e.pointerId);
    if (el === $("arena")) position(e);
    press();
  };
  el.onpointermove = (e) => {
    if (held && point) position(e);
  };
}
$("blast").onclick = (e) => {
  if (e.detail === 0) hit();
};
window.onpointerup = window.onpointercancel = window.onblur = release;
window.onkeydown = (e) => {
  if (document.querySelector("dialog[open]")) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) press();
  }
  if (e.code === "KeyM" && !e.repeat) hit("mega");
};
window.onkeyup = (e) => {
  if (e.code === "Space") release();
};
let last = performance.now();
function frame(now) {
  let t = now / 1000,
    dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!document.querySelector("dialog[open]") && !document.hidden) {
    if (held && now >= next) {
      hit();
      next = now + 265;
    }
    auto += dt * (s.lv[1] + permanent(2));
    while (auto >= 1 && !document.querySelector("dialog[open]")) {
      hit("auto");
      auto--;
    }
  }
  ctx.save();
  ctx.translate(
    Math.round((Math.random() - 0.5) * shake),
    Math.round((Math.random() - 0.5) * shake),
  );
  ctx.drawImage(bg, 0, 0);
  door();
  torch(96, t);
  torch(264, t);
  for (let i = 0; i < 32; i++) {
    let x = (i % 2 ? 96 : 264) + Math.sin(i * 56 + t) * 11,
      y = 102 - ((t * 14 + i * 13) % 60);
    box(x, y, 1, 2, i % 3 ? gold : red);
  }
  aim = [
    Math.round(177 + 21 * Math.sin(t * 1.8)),
    Math.round(127 + 25 * Math.cos(t * 1.27)),
  ];
  let [x, y] = aim;
  glow(x, y, 17, "#ff961c");
  for (let r of [8, 6, 4, 2])
    disc(x, y, r, r === 8 ? ink : r === 4 ? "#b14c1e" : gold);
  star(x, y, light);
  for (let i of [-1, 1]) {
    box(x - 1, y + i * 10 - 1, 3, 3, light);
    box(x + i * 10 - 1, y - 1, 3, 3, light);
  }
  if (flash > 0) {
    let radius = Math.ceil(flash * 170);
    glow(180, 128, 4 * radius, "#ffac39");
    for (let i = 0; i < 9; i++) {
      let a = i * 2.4,
        dx = 180 + Math.cos(a) * (23 - radius) * 1.6,
        dy = 128 + Math.sin(a) * (23 - radius) * 1.6;
      disc(dx, dy, radius, red);
      disc(dx, dy, Math.floor(radius * 0.8), gold);
      disc(dx, dy, Math.floor(radius * 0.55), light);
    }
  }
  flash -= dt;
  shake = Math.max(0, shake - 23 * dt);
  for (let p of particles) {
    p.time -= dt;
    p.x += dt * p.vx;
    p.y += dt * p.vy;
    if (p.text) {
      ctx.font = "13px Boom, monospace";
      ctx.textAlign = "center";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3;
      ctx.strokeText(p.text, p.x, p.y);
      ctx.fillStyle = p.c;
      ctx.fillText(p.text, p.x, p.y);
    } else {
      p.vy += 330 * dt;
      if (p.coin) coin(p.x, p.y, 4);
      else box(p.x, p.y, p.size, p.size, p.c);
    }
  }
  particles = particles.filter((p) => p.time > 0);
  ctx.restore();
  requestAnimationFrame(frame);
}
scenery();
update();
requestAnimationFrame(frame);
