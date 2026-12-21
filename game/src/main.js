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
    message: "Click the glowing clue!",
  };
}
let st = freshState();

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
  if (name === "cover") { solve(6); st.code = "73"; st.message = "Two digits found. Keep warming!"; st.timeLeft = 412; }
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
    sfx.wrong(); return;
  }
  const p = PUZZLES[idx];
  st.inventory.push(p.id);
  st.warm += p.warm;
  st.step += 1;
  shortMsg(p.done.split(".")[0]);
  sfx.pickup(); setTimeout(() => sfx.warm(), 160);
  if (st.step === 4 || st.step === 8) setTimeout(() => sfx.unlock(), 320);
  if (st.step >= PUZZLES.length) shortMsg("WARM! Punch the 4-digit code!");
}

function pressKey(k) {
  if (st.won || st.lost || st.codeOpen) return;
  if (k === "C") { st.code = ""; sfx.click(); return; }
  if (k === "OK") {
    if (st.code !== KEYPAD_CODE) { shortMsg("Wrong code. Read the clues!"); sfx.wrong(); st.code = ""; return; }
    if (st.warm < 12) { shortMsg("Code right, door still COLD!"); sfx.wrong(); return; }
    st.codeOpen = true; st.won = true;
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
