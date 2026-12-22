// All of the fridge diorama art: three shelves of labelled food, the hero
// rendang bowl, three door locks, keypad, thermometer and inventory bar.
// Systems on screen: 9 chained clues, warm meter (door opens only warm),
// dinner countdown, 4-digit keypad, 3 padlocks, 9-slot inventory.
import { PUZZLES, STICKY_NOTES } from "./puzzle-chain.js";

export const HOTSPOTS = {
  note:   { x: 118, y: 150, r: 44 },
  jam:    { x: 228, y: 196, r: 46 },
  chili:  { x: 742, y: 192, r: 48 },
  egg:    { x: 150, y: 356, r: 48 },
  milk:   { x: 262, y: 348, r: 46 },
  thermo: { x: 742, y: 350, r: 46 },
  ice:    { x: 150, y: 508, r: 48 },
  drawer: { x: 440, y: 556, r: 62 },
  cheese: { x: 728, y: 506, r: 52 },
};
export const KEYPAD = { x: 918, y: 392, w: 150, h: 196, cols: 3, rows: 4 };
export const DOOR = { x: 1096, y: 120, w: 150, h: 468 };

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function txt(c, s, x, y, size, color, align, weight) {
  c.fillStyle = color; c.font = (weight || 700) + " " + size + "px 'Trebuchet MS',Verdana,sans-serif";
  c.textAlign = align || "center"; c.textBaseline = "middle"; c.fillText(s, x, y);
}
function plaque(c, s, x, y, w, bg, fg, size) {
  rr(c, x - w / 2, y - 13, w, 26, 7); c.fillStyle = bg; c.fill();
  c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 2; c.stroke();
  txt(c, s, x, y + 1, size || 15, fg);
}
function jar(c, x, y, w, h, body, lid, label) {
  rr(c, x - w / 2, y - h, w, h, 9); c.fillStyle = body; c.fill();
  c.strokeStyle = "rgba(90,60,20,.35)"; c.lineWidth = 2; c.stroke();
  rr(c, x - w / 2 - 2, y - h - 13, w + 4, 15, 5); c.fillStyle = lid; c.fill();
  rr(c, x - w / 2 + 5, y - h + 16, w - 10, 30, 5); c.fillStyle = "#fff8e8"; c.fill();
  txt(c, label, x, y - h + 32, 13, "#5a3a14");
}
function bottle(c, x, y, h, body, label) {
  rr(c, x - 17, y - h, 34, h, 10); c.fillStyle = body; c.fill();
  rr(c, x - 8, y - h - 20, 16, 24, 4); c.fillStyle = body; c.fill();
  rr(c, x - 10, y - h - 30, 20, 12, 3); c.fillStyle = "#c0392b"; c.fill();
  rr(c, x - 14, y - h + 26, 28, 34, 4); c.fillStyle = "#fff8e8"; c.fill();
  txt(c, label, x, y - h + 44, label.length > 5 ? 8.5 : 11, "#5a3a14");
}
function can(c, x, y, body, label) {
  rr(c, x - 20, y - 56, 40, 56, 6); c.fillStyle = body; c.fill();
  c.fillStyle = "#dfe6ea"; c.fillRect(x - 20, y - 56, 40, 8);
  txt(c, label, x, y - 24, 12, "#ffffff");
}
function veg(c, x, y, kind) {
  if (kind === "carrot") {
    c.fillStyle = "#f07d1a"; c.beginPath(); c.moveTo(x - 11, y - 44); c.lineTo(x + 11, y - 44); c.lineTo(x, y); c.fill();
    c.strokeStyle = "#2e9e4f"; c.lineWidth = 5;
    for (const d of [-9, 0, 9]) { c.beginPath(); c.moveTo(x, y - 44); c.lineTo(x + d, y - 66); c.stroke(); }
  } else if (kind === "broccoli") {
    c.fillStyle = "#7ac74f"; c.fillRect(x - 6, y - 30, 12, 30);
    c.fillStyle = "#2e9e4f";
    for (const [dx, dy, r] of [[-18, -38, 17], [0, -50, 20], [18, -38, 17]]) {
      c.beginPath(); c.arc(x + dx, y + dy, r, 0, 7); c.fill();
    }
  } else {
    c.fillStyle = "#e33f2e"; c.beginPath(); c.arc(x, y - 22, 23, 0, 7); c.fill();
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.arc(x - 8, y - 32, 7, 0, 7); c.fill();
    c.strokeStyle = "#2e7d32"; c.lineWidth = 5;
    c.beginPath(); c.moveTo(x, y - 44); c.quadraticCurveTo(x + 6, y - 56, x + 14, y - 54); c.stroke();
  }
}
function sticky(c, x, y, s, rot, color) {
  c.save(); c.translate(x, y); c.rotate(rot || 0);
  c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(-41, -31, 86, 66);
  c.fillStyle = color || "#ffe45e"; c.fillRect(-44, -34, 86, 66);
  c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(-44, -34, 86, 12);
  const words = s.split(" "); let line = "", ly = -12;
  c.fillStyle = "#4a3410"; c.font = "700 14px 'Comic Sans MS','Trebuchet MS',sans-serif";
  c.textAlign = "center";
  for (const w of words) {
    if ((line + " " + w).trim().length > 11) { c.fillText(line.trim(), 0, ly); ly += 17; line = w; }
    else line += " " + w;
  }
  c.fillText(line.trim(), 0, ly); c.restore();
}
function padlock(c, x, y, open, label, scale) {
  const s = scale || 1; c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = "#8d99a6"; c.lineWidth = 9;
  c.beginPath(); c.arc(open ? 14 : 0, -18, 20, Math.PI, open ? Math.PI * 1.75 : Math.PI * 2); c.stroke();
  rr(c, -30, -16, 60, 52, 10);
  const g = c.createLinearGradient(0, -16, 0, 36);
  g.addColorStop(0, open ? "#7ed491" : "#f6c945"); g.addColorStop(1, open ? "#3d9e57" : "#d99a16");
  c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(0,0,0,.3)"; c.lineWidth = 2; c.stroke();
  c.fillStyle = "#3a2c10"; c.beginPath(); c.arc(0, 4, 8, 0, 7); c.fill();
  c.fillRect(-3.5, 4, 7, 15);
  rr(c, -50, 40, 100, 24, 7); c.fillStyle = "rgba(10,35,50,.78)"; c.fill();
  txt(c, open ? "OPEN" : label, 0, 53, label.length > 8 ? 12.5 : 14, open ? "#a8f0b8" : "#ffe9a8");
  c.restore();
}
function rendangBowl(c, x, y, t, warmFrac, won, squash) {
  const bob = Math.sin(t * 2.2) * 3;
  const sq = squash ? Math.sin(Math.min(1, squash / 0.45) * Math.PI) * 0.09 : 0;
  // warm halo behind the hero so the twist (a dish heating itself free)
  // reads at thumbnail size against the pale shelves
  const halo = c.createRadialGradient(x, y - 18, 30, x, y - 18, 168);
  halo.addColorStop(0, "rgba(255,150,30," + (0.42 + warmFrac * 0.32) + ")");
  halo.addColorStop(1, "rgba(255,150,30,0)");
  c.fillStyle = halo; c.beginPath(); c.arc(x, y - 18, 168, 0, 7); c.fill();
  c.save(); c.translate(x, y + bob); c.scale(1.22 + sq, 1.22 - sq);
  c.fillStyle = "rgba(0,0,0,.16)"; c.beginPath(); c.ellipse(0, 46, 92, 14, 0, 0, 7); c.fill();
  // steam grows with warmth
  c.strokeStyle = "rgba(255,130,30,.6)"; c.lineWidth = 6; c.lineCap = "round";
  const steam = 1 + Math.round(warmFrac * 3);
  for (let i = 0; i < steam; i++) {
    const sx = -42 + i * 28, ph = Math.sin(t * 3 + i * 1.7) * 7;
    c.beginPath(); c.moveTo(sx, -62);
    c.bezierCurveTo(sx + ph, -84, sx - ph, -98, sx + ph, -120); c.stroke();
  }
  // bowl
  c.beginPath(); c.moveTo(-96, -18); c.quadraticCurveTo(0, 74, 96, -18); c.closePath();
  const g = c.createLinearGradient(0, -18, 0, 56);
  g.addColorStop(0, "#2e86c9"); g.addColorStop(1, "#17517e"); c.fillStyle = g; c.fill();
  c.strokeStyle = "#0f3a5c"; c.lineWidth = 3; c.stroke();
  c.fillStyle = "#ffffff";
  for (let i = -3; i <= 3; i++) { c.beginPath(); c.arc(i * 26, 22 + Math.abs(i) * 3, 5, 0, 7); c.fill(); }
  // rendang mound
  c.beginPath(); c.ellipse(0, -22, 96, 30, 0, 0, 7); c.fillStyle = "#8a4a16"; c.fill();
  const chunks = [[-58, -30, 26], [-24, -44, 30], [14, -48, 32], [52, -32, 27], [-4, -26, 30], [34, -22, 24], [-40, -16, 22]];
  for (const [cx, cy, r] of chunks) {
    c.beginPath(); c.ellipse(cx, cy, r, r * 0.66, cx * 0.01, 0, 7);
    c.fillStyle = "#6e3510"; c.fill();
    c.beginPath(); c.ellipse(cx - r * 0.3, cy - r * 0.28, r * 0.42, r * 0.24, -0.4, 0, 7);
    c.fillStyle = "#c96a1e"; c.fill();
  }
  // chili + lime garnish, hero face
  c.strokeStyle = "#e33f2e"; c.lineWidth = 9;
  c.beginPath(); c.moveTo(-14, -66); c.quadraticCurveTo(16, -84, 40, -68); c.stroke();
  c.fillStyle = "#7ac74f"; c.beginPath(); c.arc(58, -58, 15, 0, 7); c.fill();
  c.fillStyle = "#d8f3b0"; c.beginPath(); c.arc(58, -58, 10, 0, 7); c.fill();
  const look = won ? 0 : Math.sin(t * 0.9) * 3;
  for (const dx of [-26, 26]) {
    c.fillStyle = "#fff"; c.beginPath(); c.arc(dx, -34, 13, 0, 7); c.fill();
    c.fillStyle = "#241407"; c.beginPath(); c.arc(dx + look, -33, 6, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(dx + look + 2, -36, 2.2, 0, 7); c.fill();
  }
  c.strokeStyle = "#2c1503"; c.lineWidth = 4;
  c.beginPath();
  if (won) c.arc(0, -16, 13, 0.15 * Math.PI, 0.85 * Math.PI);
  else c.arc(0, -8, 10, 1.15 * Math.PI, 1.85 * Math.PI);
  c.stroke();
  c.restore();
  plaque(c, won ? "FREE! NO DINNER TONIGHT" : "YOU: LEFTOVER RENDANG", x, y + 72, 272, won ? "#2e9e4f" : "#173f5f", "#fff", 17);
}

export function drawScene(c, st) {
  const t = st.t;
  c.fillStyle = "#1d5a73"; c.fillRect(0, 0, 1280, 720);
  c.save();
  if (st.shake > 0) c.translate(Math.sin(t * 70) * st.shake * 14, Math.cos(t * 83) * st.shake * 8);
  // kitchen wall + floor
  const wall = c.createLinearGradient(0, 0, 0, 720);
  wall.addColorStop(0, "#1d5a73"); wall.addColorStop(0.72, "#2b7d94"); wall.addColorStop(0.73, "#8a5a33"); wall.addColorStop(1, "#6e4525");
  c.fillStyle = wall; c.fillRect(0, 0, 1280, 720);
  c.strokeStyle = "rgba(255,255,255,.07)"; c.lineWidth = 2;
  for (let x = 0; x < 1280; x += 86) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 525); c.stroke(); }
  for (let y = 0; y < 525; y += 86) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }

  // title banner
  rr(c, 24, 12, 826, 52, 14); c.fillStyle = "#0f2f42"; c.fill();
  c.strokeStyle = "#f6c945"; c.lineWidth = 3; c.stroke();
  txt(c, "RENDANG RUN", 44, 39, 34, "#ffb02e", "left", 900);
  txt(c, "escape the fridge — door opens WARM", 336, 40, 20, "#eaf6fb", "left", 800);

  // fridge body
  rr(c, 30, 74, 820, 556, 26); c.fillStyle = "#eef4f6"; c.fill();
  c.strokeStyle = "#9fb6c0"; c.lineWidth = 4; c.stroke();
  rr(c, 48, 92, 784, 520, 18);
  const cold = c.createLinearGradient(0, 92, 0, 612);
  const wf = Math.min(1, st.warm / 12);
  cold.addColorStop(0, wf > 0.6 ? "#ffe9c4" : "#cdeffb");
  cold.addColorStop(1, wf > 0.6 ? "#ffc98a" : "#93d2ee");
  c.fillStyle = cold; c.fill();
  // frost sparkles fade as it warms
  c.fillStyle = "rgba(255,255,255," + (0.9 - wf * 0.75) + ")";
  for (let i = 0; i < 46; i++) {
    const fx = 70 + ((i * 167) % 740), fy = 108 + ((i * 113) % 480);
    c.beginPath(); c.arc(fx, fy, 2.4, 0, 7); c.fill();
  }
  // shelves
  for (const sy of [252, 414]) {
    rr(c, 56, sy, 768, 16, 6); c.fillStyle = "#eaf6fb"; c.fill();
    c.strokeStyle = "#5d8aa0"; c.lineWidth = 3; c.stroke();
  }
  // counts ribbon straddling the fridge top edge: completeness at a glance
  plaque(c, "9 CLUES · 3 LOCKS · 1 WARM DOOR", 440, 76, 410, "#c22e20", "#fff", 19);
  plaque(c, "SHELF 1 · SAUCES & SECRETS", 440, 114, 300, "#2e86c9", "#fff", 15);
  plaque(c, "SHELF 2 · LEFTOVERS ROW", 218, 274, 290, "#2e86c9", "#fff", 15);
  plaque(c, "SHELF 3 · THE COLD VAULT", 218, 436, 290, "#2e86c9", "#fff", 15);

  const has = (id) => st.inventory.includes(id);
  const stepId = st.step < PUZZLES.length ? PUZZLES[st.step].id : null;

  // --- shelf 1 deco + items
  jar(c, 330, 252, 56, 86, "#e8a13a", "#b03a2e", "PEANUT");
  jar(c, 404, 252, 50, 74, "#7ac74f", "#2e7d32", "PICKLE");
  bottle(c, 478, 252, 104, "#c0392b", "HOT!");
  bottle(c, 540, 252, 96, "#f2c14e", "MUST");
  can(c, 606, 252, "#2e86c9", "TUNA");
  can(c, 656, 252, "#e67e22", "BEANS");
  // lemons + lime wedge fill the gap before the chilis
  for (const [lx, ly] of [[692, 232], [716, 238]]) {
    c.beginPath(); c.ellipse(lx, ly, 17, 13, -0.4, 0, 7); c.fillStyle = "#ffe45e"; c.fill();
    c.strokeStyle = "#d9b81c"; c.lineWidth = 2; c.stroke();
  }
  veg(c, 120, 252, "tomato");
  if (!has("jam")) jar(c, HOTSPOTS.jam.x, 252, 66, 96, "#c2185b", "#7b1fa2", "JAM");
  else plaque(c, "carved: 9", HOTSPOTS.jam.x, 214, 110, "#7b1fa2", "#fff", 17);
  // chili bunch
  c.save(); c.translate(HOTSPOTS.chili.x, 206);
  for (let i = -2; i <= 2; i++) {
    c.save(); c.rotate(i * 0.32);
    c.strokeStyle = i === 0 ? "#e33f2e" : "#c22e20"; c.lineWidth = 15; c.lineCap = "round";
    c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(16, 4, 2, 42); c.stroke();
    c.strokeStyle = "#2e7d32"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(0, -34); c.lineTo(-4, -48); c.stroke(); c.restore();
  }
  c.restore();
  plaque(c, has("chili") ? "chili: taken" : "RED CHILIS", 700, 132, 130, "#c22e20", "#fff", 15);
  sticky(c, HOTSPOTS.note.x, HOTSPOTS.note.y, has("note") ? "3-1-2" : "DO NOT EAT!!", -0.09);
  sticky(c, 812, 140, "warm = freedom", 0.1, "#ffd1e8");

  // --- shelf 2
  bottle(c, 356, 414, 100, "#fdfdfd", "YOGURT");
  jar(c, 640, 414, 54, 80, "#f6c945", "#8a5a14", "HONEY");
  veg(c, 580, 414, "broccoli"); veg(c, 120, 414, "carrot");
  can(c, 806, 414, "#16a085", "SOUP");
  // egg in bowl
  c.beginPath(); c.ellipse(HOTSPOTS.egg.x, 392, 52, 18, 0, 0, 7); c.fillStyle = "#f39c12"; c.fill();
  if (!has("egg")) {
    c.beginPath(); c.ellipse(HOTSPOTS.egg.x, 356, 30, 40, 0, 0, 7); c.fillStyle = "#fff6e0"; c.fill();
    c.strokeStyle = "#d9c9a3"; c.lineWidth = 3; c.stroke();
    txt(c, "CRACK", HOTSPOTS.egg.x, 348, 14, "#b03a2e"); txt(c, "ME", HOTSPOTS.egg.x, 366, 14, "#b03a2e");
  } else {
    c.beginPath(); c.arc(HOTSPOTS.egg.x, 378, 21, 0, 7); c.fillStyle = "#ffb02e"; c.fill();
    txt(c, "7", HOTSPOTS.egg.x + 46, 380, 36, "#b03a2e");
  }
  plaque(c, "EGG", HOTSPOTS.egg.x, 300, 76, "#b03a2e", "#fff", 15);
  // milk carton
  c.save(); c.translate(HOTSPOTS.milk.x, 414);
  rr(c, -30, -92, 60, 92, 6); c.fillStyle = "#ffffff"; c.fill();
  c.strokeStyle = "#b9cdd6"; c.lineWidth = 2; c.stroke();
  c.fillStyle = "#2e86c9"; c.beginPath(); c.moveTo(-30, -92); c.lineTo(0, -118); c.lineTo(30, -92); c.fill();
  rr(c, -30, -64, 60, 40, 4); c.fillStyle = "#2e86c9"; c.fill();
  txt(c, "MILK", 0, -50, 17, "#fff"); txt(c, "exp 19:00", 0, -33, 12, "#dff2fb");
  c.restore();
  plaque(c, has("milk") ? "EGG·HEAT·JAM·CHEESE" : "MILK", HOTSPOTS.milk.x, 300, has("milk") ? 196 : 84, "#17517e", "#fff", 14);
  // thermometer stand
  c.save(); c.translate(HOTSPOTS.thermo.x, 414);
  rr(c, -13, -104, 26, 104, 13); c.fillStyle = "#ffffff"; c.fill();
  c.strokeStyle = "#9fb6c0"; c.lineWidth = 3; c.stroke();
  const lvl = 14 + wf * 78;
  rr(c, -6, -lvl, 12, lvl, 6); c.fillStyle = "#e33f2e"; c.fill();
  c.beginPath(); c.arc(0, -8, 15, 0, 7); c.fillStyle = "#e33f2e"; c.fill();
  c.strokeStyle = "#5a6b74"; c.lineWidth = 2;
  for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(15, -20 - i * 15); c.lineTo(27, -20 - i * 15); c.stroke(); }
  c.restore();
  plaque(c, has("thermo") ? "climbed: 3 marks" : "THERMOMETER", HOTSPOTS.thermo.x, 300, has("thermo") ? 168 : 152, "#c22e20", "#fff", 14);

  rendangBowl(c, 448, 344, t, wf, st.won, st.squash);

  // --- shelf 3
  jar(c, 262, 576, 54, 82, "#a8d8ea", "#2e86c9", "JELLY");
  bottle(c, 330, 576, 98, "#27ae60", "SODA");
  veg(c, 596, 576, "tomato"); veg(c, 648, 576, "broccoli");
  // cabbage + garlic braid densify the cold vault's empty corners
  c.beginPath(); c.arc(84, 544, 30, 0, 7); c.fillStyle = "#a8d97a"; c.fill();
  c.strokeStyle = "#6aa84f"; c.lineWidth = 3;
  for (const r of [20, 11]) { c.beginPath(); c.arc(84, 544, r, 0.4, 5.6); c.stroke(); }
  txt(c, "CABBAGE", 84, 586, 11, "#2e7d32");
  can(c, 810, 576, "#8e44ad", "PLUM");
  // ice cube with key
  c.save(); c.translate(HOTSPOTS.ice.x, 522);
  if (!has("ice")) {
    rr(c, -44, -44, 88, 88, 14); c.fillStyle = "rgba(168,216,234,.88)"; c.fill();
    c.strokeStyle = "#7fb8cf"; c.lineWidth = 3; c.stroke();
    c.strokeStyle = "#b8860b"; c.lineWidth = 7;
    c.beginPath(); c.arc(-12, -8, 13, 0, 7); c.stroke();
    c.beginPath(); c.moveTo(-2, 2); c.lineTo(26, 26); c.stroke();
    c.beginPath(); c.moveTo(18, 18); c.lineTo(28, 10); c.stroke();
    txt(c, "?", 26, -26, 26, "#17517e");
  } else {
    c.fillStyle = "rgba(168,216,234,.7)";
    c.beginPath(); c.ellipse(0, 34, 52, 13, 0, 0, 7); c.fill();
    txt(c, "melted!", 0, 6, 18, "#17517e");
  }
  c.restore();
  plaque(c, has("ice") ? "key: taken" : "ICE — something inside", HOTSPOTS.ice.x, 458, has("ice") ? 120 : 210, "#2e86c9", "#fff", 14);
  // crisper drawer
  rr(c, 352, 500, 196, 104, 14);
  c.fillStyle = has("drawer") ? "#d9f2e2" : "#cfe8f2"; c.fill();
  c.strokeStyle = "#7fb8cf"; c.lineWidth = 3; c.stroke();
  rr(c, 412, 514, 76, 14, 7); c.fillStyle = "#7fb8cf"; c.fill();
  veg(c, 398, 596, "carrot"); veg(c, 500, 596, "tomato");
  if (!has("drawer")) padlock(c, 450, 556, false, "LOCKED", 0.82);
  else plaque(c, "thermometer: taken", 450, 556, 196, "#1e7a38", "#fff", 15);
  plaque(c, "CRISPER DRAWER", 450, 486, 176, "#17517e", "#fff", 14);
  // cheese wedge with 4 holes
  c.save(); c.translate(HOTSPOTS.cheese.x, 540);
  c.beginPath(); c.moveTo(-62, 36); c.lineTo(62, 36); c.lineTo(62, -34); c.closePath();
  c.fillStyle = "#f6c945"; c.fill(); c.strokeStyle = "#d99a16"; c.lineWidth = 3; c.stroke();
  c.fillStyle = "#e0a81c";
  for (const [hx, hy, hr] of [[34, 14, 13], [6, 22, 10], [48, -12, 9], [-16, 28, 8]]) {
    c.beginPath(); c.arc(hx, hy, hr, 0, 7); c.fill();
  }
  c.restore();
  plaque(c, has("cheese") ? "holes counted: 4" : "CHEESE — count me", 656, 458, has("cheese") ? 176 : 164, "#b8860b", "#fff", 14);
  sticky(c, 806, 462, "dinner is watching", -0.08, "#c8f2c8");

  // pulse ring + bouncing NEXT CLUE tag on the current target, so the
  // click-chain gameplay reads instantly in a still screenshot
  if (stepId && !st.won) {
    const h = HOTSPOTS[stepId];
    const pr = h.r + 6 + Math.sin(t * 4) * 5;
    c.strokeStyle = "rgba(255,176,46,.95)"; c.lineWidth = 5;
    c.setLineDash([12, 9]); c.beginPath(); c.arc(h.x, h.y, pr, t * 1.4, t * 1.4 + 7); c.stroke();
    c.setLineDash([]);
    const bounce = Math.abs(Math.sin(t * 3.2)) * 7;
    const tagY = Math.max(104, h.y - h.r - 46 - bounce);
    const tagX = Math.max(140, Math.min(742, h.x + 112));
    plaque(c, "▼ NEXT CLUE", tagX, tagY, 142, "#e33f2e", "#fff", 16);
  }
  if (st.hover && st.hover !== stepId && !st.won) {
    const h = HOTSPOTS[st.hover];
    c.strokeStyle = "rgba(126,226,255,.9)"; c.lineWidth = 3;
    c.beginPath(); c.arc(h.x, h.y, h.r + 3, 0, 7); c.stroke();
  }

  // warm glow creeps in from the edges as the meter fills
  if (wf > 0.25) {
    const glow = c.createRadialGradient(448, 344, 260, 448, 344, 760);
    glow.addColorStop(0, "rgba(255,140,30,0)");
    glow.addColorStop(1, "rgba(255,110,20," + (0.22 * wf) + ")");
    c.fillStyle = glow; c.fillRect(0, 0, 1280, 720);
  }
  drawSidePanel(c, st, wf);
  drawInventory(c, st);
  // spark bursts + floating warm gains (game feel, still-frame readable)
  for (const p of st.fx || []) {
    c.globalAlpha = Math.max(0, Math.min(1, p.life / p.max));
    c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
    c.strokeStyle = p.color; c.lineWidth = 2;
    c.beginPath(); c.moveTo(p.x - p.r * 1.5, p.y); c.lineTo(p.x + p.r * 1.5, p.y);
    c.moveTo(p.x, p.y - p.r * 1.5); c.lineTo(p.x, p.y + p.r * 1.5); c.stroke();
  }
  c.globalAlpha = 1;
  for (const f of st.floaters || []) {
    c.globalAlpha = Math.max(0, Math.min(1, f.life));
    plaque(c, f.s, f.x, f.y, Math.max(110, f.s.length * 11), "#173f5f", f.color, 17);
  }
  c.globalAlpha = 1;
  c.restore();
}

function drawSidePanel(c, st, wf) {
  // dinner timer
  rr(c, 870, 12, 386, 52, 14); c.fillStyle = "#3d0f0f"; c.fill();
  c.strokeStyle = "#e33f2e"; c.lineWidth = 3; c.stroke();
  const left = Math.max(0, st.timeLeft);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(Math.floor(left % 60)).padStart(2, "0");
  txt(c, "DINNER 19:00", 892, 39, 21, "#ffb3a7", "left", 900);
  txt(c, mm + ":" + ss, 1236, 39, 32, left < 60 ? "#ff5a3c" : "#ffffff", "right", 900);

  // warm meter
  rr(c, 870, 74, 218, 96, 14); c.fillStyle = "#0f2f42"; c.fill();
  c.strokeStyle = "#f6c945"; c.lineWidth = 3; c.stroke();
  txt(c, "WARM METER", 979, 96, 17, "#ffd97a", "center", 900);
  rr(c, 890, 112, 178, 26, 13); c.fillStyle = "#274b5e"; c.fill();
  if (wf > 0) {
    rr(c, 890, 112, Math.max(26, 178 * wf), 26, 13);
    const g = c.createLinearGradient(890, 0, 1068, 0);
    g.addColorStop(0, "#2e86c9"); g.addColorStop(0.55, "#f6c945"); g.addColorStop(1, "#e33f2e");
    c.fillStyle = g; c.fill();
  }
  txt(c, Math.round(wf * 100) + "%" + (wf >= 1 ? " — DOOR CAN OPEN" : " warm"), 979, 154, 16, "#fff");

  // keypad
  rr(c, 870, 182, 218, 448, 14); c.fillStyle = "#173f5f"; c.fill();
  c.strokeStyle = "#9fb6c0"; c.lineWidth = 3; c.stroke();
  txt(c, "DOOR KEYPAD", 979, 206, 18, "#fff", "center", 900);
  rr(c, 892, 224, 174, 46, 9); c.fillStyle = "#0b2233"; c.fill();
  const shown = (st.code + "____").slice(0, 4).split("").join(" ");
  txt(c, st.codeOpen ? "OPEN!" : shown, 979, 248, 30, st.codeOpen ? "#7ed491" : "#7ee2ff", "center", 900);
  txt(c, "clue order: egg·heat·jam·cheese", 979, 288, 12.5, "#bcd9e8");
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"];
  keys.forEach((k, i) => {
    const kx = KEYPAD.x + (i % 3) * 54, ky = 306 + Math.floor(i / 3) * 56;
    const flash = st.keyFlash && st.keyFlash.k === k && st.t < st.keyFlash.until;
    rr(c, kx, ky + (flash ? 3 : 0), 46, 48 - (flash ? 3 : 0), 10);
    c.fillStyle = flash ? "#ffd97a" : k === "OK" ? "#2e9e4f" : k === "C" ? "#c0392b" : "#eef4f6"; c.fill();
    c.strokeStyle = "rgba(0,0,0,.3)"; c.lineWidth = 2; c.stroke();
    txt(c, k, kx + 23, ky + 25, k.length > 1 ? 17 : 24, k === "OK" || k === "C" ? "#fff" : "#173f5f", "center", 900);
  });
  rr(c, 892, 540, 174, 44, 10); c.fillStyle = "#f6c945"; c.fill();
  txt(c, "HINT (H)", 979, 563, 19, "#5a3a00", "center", 900);
  txt(c, "click food · keys 0-9 · R restart", 979, 608, 13.5, "#bcd9e8");

  // door with three locks
  rr(c, DOOR.x, 74, DOOR.w, 556, 16);
  const dg = c.createLinearGradient(DOOR.x, 0, DOOR.x + DOOR.w, 0);
  dg.addColorStop(0, st.won ? "#ffe9b8" : "#5d7d8c"); dg.addColorStop(1, st.won ? "#ffb02e" : "#3d5a68");
  c.fillStyle = dg; c.fill(); c.strokeStyle = "#0f2f42"; c.lineWidth = 4; c.stroke();
  txt(c, "FRIDGE", DOOR.x + 75, 104, 20, "#fff", "center", 900);
  txt(c, "DOOR", DOOR.x + 75, 128, 20, "#fff", "center", 900);
  padlock(c, DOOR.x + 75, 198, st.step >= 4, "ICE LOCK", 1.22);
  padlock(c, DOOR.x + 75, 332, st.step >= 8, "JAM LOCK", 1.22);
  padlock(c, DOOR.x + 75, 466, st.codeOpen, "WARM LOCK", 1.34);
  if (st.won) {
    txt(c, "YOU'RE", DOOR.x + 75, 556, 24, "#7a3a00", "center", 900);
    txt(c, "OUT!", DOOR.x + 75, 584, 30, "#7a3a00", "center", 900);
  } else {
    txt(c, "3 locks", DOOR.x + 75, 560, 16, "#dff2fb");
    txt(c, "1 warm door", DOOR.x + 75, 584, 16, "#dff2fb");
  }
}

const ITEM_ICONS = {
  note: ["NOTE", "#ffe45e"], egg: ["EGG 7", "#fff6e0"], chili: ["CHILI", "#ffb3a7"],
  ice: ["KEY", "#ffe9a8"], drawer: ["THERMO", "#ffd1d1"], thermo: ["HEAT 3", "#ffb02e"],
  milk: ["MILK", "#cfe8f2"], jam: ["JAM 9", "#f8bbd0"], cheese: ["CHEESE 4", "#f6c945"],
};
function drawInventory(c, st) {
  rr(c, 24, 640, 1232, 68, 14); c.fillStyle = "#0f2f42"; c.fill();
  c.strokeStyle = "#f6c945"; c.lineWidth = 3; c.stroke();
  txt(c, "INVENTORY", 44, 664, 16, "#ffd97a", "left", 900);
  txt(c, st.inventory.length + " / 9 clues", 44, 690, 14, "#bcd9e8", "left");
  PUZZLES.forEach((p, i) => {
    const x = 196 + i * 82, got = st.inventory.includes(p.id);
    rr(c, x, 652, 72, 44, 10);
    c.fillStyle = got ? ITEM_ICONS[p.id][1] : "#274b5e"; c.fill();
    c.strokeStyle = got ? "#fff" : "#3d6478"; c.lineWidth = 2; c.stroke();
    txt(c, got ? ITEM_ICONS[p.id][0] : "?", x + 36, 675, got ? 14.5 : 20, got ? "#3a2c10" : "#7fa3b5", "center", 900);
  });
  txt(c, st.message, 952, 675, 16.5, "#ffffff", "left", 700);
}
