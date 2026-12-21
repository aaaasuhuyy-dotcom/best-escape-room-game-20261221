// RENDANG RUN — game state, clicking the shelves, keypad and win check.
// You are last night's leftover rendang. Chain nine clues, warm the
// fridge, punch the code, and slip out before the 19:00 dinner hand.
import { PUZZLES, KEYPAD_CODE, hintFor } from "./puzzle-chain.js";
import { drawScene, HOTSPOTS, KEYPAD } from "./fridge-art.js";
import { sfx } from "./sound.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);

function freshState() {
  return {
    step: 0, inventory: [], warm: 0, code: "", codeOpen: false,
    won: false, lost: false, timeLeft: 600, t: 0,
    fx: [], floaters: [], shake: 0, squash: 0, hover: null, keyFlash: null,
    message: "Click the glowing clue!",
  };
}
let st = freshState();

// Juice: deterministic-ish spark bursts + floating score text, so a
// solved clue visibly pops and the warm twist reads in a still frame.
function burst(x, y, color, n) {
  for (let i = 0; i < (n || 14); i++) {
    const a = (i / (n || 14)) * Math.PI * 2 + (i % 3) * 0.35;
    const sp = 55 + (i % 5) * 26;
    const spread = 12 + (i % 5) * 15;
    st.fx.push({ x: x + Math.cos(a) * spread, y: y + Math.sin(a) * spread, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 42, life: 0.85, max: 0.85, color, r: 4.2 + (i % 3) * 2.2 });
  }
}
function floater(x, y, s, color) { st.floaters.push({ x, y, s, life: 1.35, color: color || "#ffb02e" }); }

// Screenshot presets: real game states, reached the same way a player
// reaches them, so every shot is an honest render of play.
function preset(name) {
  const solve = (n) => {
    for (let i = 0; i < n; i++) {
      st.inventory.push(PUZZLES[i].id);
      st.warm += PUZZLES[i].warm;
    }
    st.step = n;
  };
  if (name === "cover") { solve(6); st.code = "73"; st.message = "Two digits found. Keep warming!"; st.timeLeft = 412; burst(262, 330, "#7ee2ff", 9); burst(448, 286, "#ffb02e", 7); st.floaters.push({ x: 742, y: 268, s: "+2 WARM", life: 1.4, color: "#ffb02e" }); }
  if (name === "win") { burst(448, 262, "#f6c945", 12); burst(1171, 320, "#7ed491", 12); }
  if (name === "keypad") { solve(9); st.code = "739"; st.message = "Meter full! Last digit..."; st.timeLeft = 268; }
  if (name === "win") { solve(9); st.code = KEYPAD_CODE; st.codeOpen = true; st.won = true; st.message = "Out before dinner!"; st.timeLeft = 231; }
  if (name === "start") { st.message = "Dinner at 19:00. Escape!"; }
}
if (params.get("shot")) preset(params.get("shot"));

function shortMsg(s) { st.message = s.length > 34 ? s.slice(0, 34) : s; }

function clickHotspot(id) {
  if (st.won || st.lost) return;
  const idx = PUZZLES.findIndex((p) => p.id === id);
  if (idx < st.step) { shortMsg("Already solved: " + PUZZLES[idx].item); sfx.click(); return; }
  if (idx > st.step) {
    shortMsg("Not yet — " + PUZZLES[st.step].clue.split(".")[0].slice(0, 30));
    st.shake = 0.32; sfx.wrong(); return;
  }
  const p = PUZZLES[idx];
  st.inventory.push(p.id);
  st.warm += p.warm;
  st.step += 1;
  const h = HOTSPOTS[id];
  burst(h.x, h.y, p.warm >= 2 ? "#ff7a1a" : "#ffd97a", p.warm >= 2 ? 22 : 15);
  floater(h.x, h.y - h.r - 16, "+" + p.warm + " WARM");
  st.squash = 0.45;
  shortMsg(p.done.split(".")[0]);
  sfx.pickup(); setTimeout(() => sfx.warm(), 160);
  if (st.step === 4 || st.step === 8) setTimeout(() => sfx.unlock(), 320);
  if (st.step >= PUZZLES.length) shortMsg("WARM! Punch the 4-digit code!");
}

function pressKey(k) {
  if (st.won || st.lost || st.codeOpen) return;
  st.keyFlash = { k, until: st.t + 0.22 };
  if (k === "C") { st.code = ""; sfx.click(); return; }
  if (k === "OK") {
    if (st.code !== KEYPAD_CODE) { shortMsg("Wrong code. Read the clues!"); st.shake = 0.4; sfx.wrong(); st.code = ""; return; }
    if (st.warm < 12) { shortMsg("Code right, door still COLD!"); st.shake = 0.4; sfx.wrong(); return; }
    st.codeOpen = true; st.won = true;
    burst(448, 300, "#f6c945", 30); burst(1171, 320, "#7ed491", 26); burst(979, 300, "#7ee2ff", 20);
    floater(640, 180, "FREE BEFORE DINNER!", "#7ed491");
    shortMsg("Out before dinner! You win!");
    sfx.unlock(); setTimeout(() => sfx.win(), 250);
    return;
  }
  if (st.code.length < 4) { st.code += k; sfx.keypad(); }
}

function canvasPos(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (1280 / r.width),
    y: (ev.clientY - r.top) * (720 / r.height),
  };
}
canvas.addEventListener("click", (ev) => {
  const { x, y } = canvasPos(ev);
  if (st.won || st.lost) { st = freshState(); return; }
  // hint button
  if (x >= 892 && x <= 1066 && y >= 540 && y <= 584) { shortMsg(hintFor(st.step).slice(0, 34)); sfx.click(); return; }
  // keypad
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"];
  for (let i = 0; i < keys.length; i++) {
    const kx = KEYPAD.x + (i % 3) * 54, ky = 306 + Math.floor(i / 3) * 56;
    if (x >= kx && x <= kx + 46 && y >= ky && y <= ky + 48) { pressKey(keys[i]); return; }
  }
  for (const [id, h] of Object.entries(HOTSPOTS)) {
    if (Math.hypot(x - h.x, y - h.y) <= h.r + 8) { clickHotspot(id); return; }
  }
  sfx.click();
});
canvas.addEventListener("mousemove", (ev) => {
  const { x, y } = canvasPos(ev);
  st.hover = null;
  for (const [id, h] of Object.entries(HOTSPOTS)) {
    if (Math.hypot(x - h.x, y - h.y) <= h.r + 8) { st.hover = id; break; }
  }
  canvas.style.cursor = st.hover ? "pointer" : "default";
});
window.addEventListener("keydown", (ev) => {
  if (/^[0-9]$/.test(ev.key)) pressKey(ev.key);
  else if (ev.key === "Enter") pressKey("OK");
  else if (ev.key === "Backspace") { st.code = st.code.slice(0, -1); }
  else if (ev.key.toLowerCase() === "h") shortMsg(hintFor(st.step).slice(0, 34));
  else if (ev.key.toLowerCase() === "r") st = freshState();
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  st.t += dt;
  if (!params.get("shot")) {
    for (const p of st.fx) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 190 * dt; p.life -= dt; }
    st.fx = st.fx.filter((p) => p.life > 0);
    for (const f of st.floaters) { f.y -= 34 * dt; f.life -= dt; }
    st.floaters = st.floaters.filter((f) => f.life > 0);
    st.shake = Math.max(0, st.shake - dt);
    st.squash = Math.max(0, st.squash - dt);
  }
  if (!params.get("shot") && !st.won && !st.lost) {
    st.timeLeft -= dt;
    if (st.timeLeft <= 0) {
      st.timeLeft = 0; st.lost = true;
      shortMsg("19:00! The hand takes you. Click to retry.");
      sfx.wrong();
    }
  }
  drawScene(ctx, st);
  if (st.lost) {
    ctx.fillStyle = "rgba(20,8,4,.55)"; ctx.fillRect(0, 0, 1280, 720);
    ctx.fillStyle = "#ffb02e"; ctx.font = "900 64px 'Trebuchet MS',sans-serif";
    ctx.textAlign = "center"; ctx.fillText("DINNER IS SERVED", 640, 330);
    ctx.fillStyle = "#fff"; ctx.font = "700 28px 'Trebuchet MS',sans-serif";
    ctx.fillText("The rendang did not escape. Click to try again.", 640, 386);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
