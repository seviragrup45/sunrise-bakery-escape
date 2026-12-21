// Sunrise Bakery entry point: input, panels, inventory, timer and rendering.
// Puzzle rules live in state.js, drawing in room-art.js, clicks in hotspots.js.

import {
  createGameState, inventoryOf, locksOpened, inspectBoard, inspectClock, takeRecipe,
  tryKeypadCode, takeCrank, attachCrank, turnDial, pullOven, takeSunKey, tryDoor,
  nextHint, hintAvailable, DIAL_STEP,
} from "./state.js";
import { drawRoom } from "./room-art.js";
import { hotspotAt, hotspotByKey } from "./hotspots.js";
import { clickSound, keySound, buzzSound, unlockSound, bellSound, setSoundEnabled, soundEnabled } from "./sound.js";

const canvas = document.getElementById("room");
const ctx = canvas.getContext("2d");
const messageEl = document.getElementById("message");
const inventoryEl = document.getElementById("inventory");
const timerEl = document.getElementById("timer");
const hintBtn = document.getElementById("hintBtn");
const keypadPanel = document.getElementById("keypadPanel");
const keypadDisplay = document.getElementById("keypadDisplay");
const dialPanel = document.getElementById("dialPanel");
const dialReadout = document.getElementById("dialReadout");
const dialNeedle = document.getElementById("dialNeedle");
const winPanel = document.getElementById("winPanel");
const winText = document.getElementById("winText");

let state = createGameState();
let hover = null;
let keypadEntry = "";
let panel = null; // "keypad" | "dial" | null
let frozenAt = null; // screenshot presets freeze the clock and animation

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

function fmtTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function renderInventory(popId = null) {
  const items = inventoryOf(state);
  inventoryEl.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    const slot = document.createElement("div");
    const item = items[i];
    slot.className = "slot" + (item ? " full" : "") + (item && item.id === popId ? " pop" : "");
    slot.innerHTML = item
      ? `<div class="icon">${item.icon}</div><div>${item.label}</div>`
      : `<div class="icon">·</div><div>EMPTY</div>`;
    inventoryEl.appendChild(slot);
  }
}

function renderHud() {
  const locks = locksOpened(state);
  document.getElementById("chip-keypad").classList.toggle("done", locks.keypad);
  document.getElementById("chip-oven").classList.toggle("done", locks.oven);
  document.getElementById("chip-door").classList.toggle("done", locks.door);
  messageEl.textContent = state.message;
  hintBtn.disabled = !hintAvailable(state);
  hintBtn.textContent = hintBtn.disabled ? "HINT (when stuck)" : "HINT";
  dialReadout.textContent = `${state.ovenTemp}°`;
  dialNeedle.style.left = `calc(${((state.ovenTemp - 60) / 210) * 100}% - 4px)`;
  document.getElementById("dialTarget").style.left = `calc(${((180 - 60) / 210) * 100}% - 2px)`;
  keypadDisplay.textContent = (keypadEntry + "___").slice(0, 3).split("").join(" ");
}

function act(result, popId = null) {
  if (result.ok) unlockSound();
  else {
    buzzSound();
    canvas.classList.remove("shake");
    void canvas.offsetWidth;
    canvas.classList.add("shake");
  }
  renderInventory(popId);
  renderHud();
  return result;
}

function openPanel(name) {
  panel = name;
  keypadPanel.classList.toggle("hidden", name !== "keypad");
  dialPanel.classList.toggle("hidden", name !== "dial");
  renderHud();
}
function closePanels() {
  openPanel(null);
}

function pressHotspot(id) {
  if (state.won) return;
  clickSound();
  if (id === "board") act(inspectBoard(state));
  else if (id === "clock") act(inspectClock(state));
  else if (id === "recipe") act(takeRecipe(state), "recipe");
  else if (id === "window") {
    state.message = "Sunrise is coming up over the rooftops. The first customers arrive at six — escape before then!";
    renderHud();
  } else if (id === "sacks") {
    state.message = "Flour sacks, soft and heavy. No key hidden here — the baker is tidier than that.";
    renderHud();
  } else if (id === "pantry") {
    if (!state.pantryOpen) {
      keypadEntry = "";
      openPanel("keypad");
      state.message = "Pantry keypad: three digits. The sunrise order board is in plain sight…";
      renderHud();
    } else if (!state.crankTaken) act(takeCrank(state), "crank");
    else act(takeCrank(state));
  } else if (id === "oven") {
    if (state.ovenOpen && !state.sunKeyTaken) act(takeSunKey(state), "sunkey");
    else if (!state.crankAttached) {
      const r = attachCrank(state);
      act(r, "crank-on");
      if (r.ok) openPanel("dial");
    } else if (!state.ovenOpen) {
      openPanel("dial");
      state.message = "The crank is on. Set the recipe heat, then pull the oven open.";
      renderHud();
    } else act(takeSunKey(state));
  } else if (id === "door") {
    const r = tryDoor(state);
    act(r);
    if (r.ok && state.won) {
      bellSound();
      closePanels();
      winText.textContent = `Out in ${fmtTime(Date.now() - state.startedAt)} with ${state.hintsUsed} hint${state.hintsUsed === 1 ? "" : "s"}. The croissants can still make the sunrise rush.`;
      winPanel.classList.remove("hidden");
    }
  }
}

function pressKeypadDigit(d) {
  if (panel !== "keypad" || state.pantryOpen) return;
  keySound();
  if (d === "C") keypadEntry = "";
  else if (d === "⌫") keypadEntry = keypadEntry.slice(0, -1);
  else if (keypadEntry.length < 3) keypadEntry += d;
  renderHud();
  if (keypadEntry.length === 3) {
    const code = keypadEntry;
    keypadEntry = "";
    const r = tryKeypadCode(state, code);
    act(r);
    if (r.ok) closePanels();
  }
}

// Keypad buttons 1-9, C, 0, backspace.
const grid = document.getElementById("keypadGrid");
for (const d of ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "⌫"]) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = d;
  b.addEventListener("click", () => pressKeypadDigit(d));
  grid.appendChild(b);
}
document.getElementById("keypadClose").addEventListener("click", closePanels);
document.getElementById("dialClose").addEventListener("click", closePanels);
document.getElementById("dialDown").addEventListener("click", () => { keySound(); act(turnDial(state, -DIAL_STEP)); });
document.getElementById("dialUp").addEventListener("click", () => { keySound(); act(turnDial(state, DIAL_STEP)); });
document.getElementById("dialOpen").addEventListener("click", () => {
  const r = pullOven(state);
  act(r);
  if (r.ok && state.ovenOpen) closePanels();
});
hintBtn.addEventListener("click", () => {
  if (hintBtn.disabled) return;
  clickSound();
  nextHint(state);
  renderHud();
});

function restart() {
  state = createGameState();
  keypadEntry = "";
  closePanels();
  winPanel.classList.add("hidden");
  renderInventory();
  renderHud();
}
document.getElementById("restartBtn").addEventListener("click", restart);
document.getElementById("playAgainBtn").addEventListener("click", restart);
const soundBtn = document.getElementById("soundBtn");
soundBtn.addEventListener("click", () => {
  setSoundEnabled(!soundEnabled());
  soundBtn.textContent = soundEnabled() ? "SOUND ON" : "SOUND OFF";
  clickSound();
});

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}
canvas.addEventListener("mousemove", (event) => {
  const p = canvasPos(event);
  hover = hotspotAt(p.x, p.y);
  canvas.style.cursor = hover ? "pointer" : "default";
});
canvas.addEventListener("mouseleave", () => { hover = null; });
canvas.addEventListener("click", (event) => {
  const p = canvasPos(event);
  const hit = hotspotAt(p.x, p.y);
  if (hit) pressHotspot(hit.id);
});

window.addEventListener("keydown", (event) => {
  const k = event.key;
  if (panel === "keypad" && /^[0-9]$/.test(k)) return pressKeypadDigit(k);
  if (panel === "keypad" && k === "Backspace") return pressKeypadDigit("⌫");
  if (panel === "dial" && k === "ArrowLeft") return act(turnDial(state, -DIAL_STEP));
  if (panel === "dial" && k === "ArrowRight") return act(turnDial(state, DIAL_STEP));
  if (k === "Escape") return closePanels();
  if (k === "h" || k === "H") { if (!hintBtn.disabled) hintBtn.click(); return; }
  if (k === "r" || k === "R") return restart();
  const hit = hotspotByKey(k);
  if (hit) pressHotspot(hit.id);
});

// Screenshot presets (?shot=cover|keypad|oven|win): real game states, frozen clock,
// so the maker's screenshots show the room at its most complete.
function applyShotPreset(name) {
  frozenAt = 4200;
  state.startedAt = Date.now() - 75400;
  if (name === "keypad") {
    takeRecipe(state);
    keypadEntry = "41";
    openPanel("keypad");
    state.message = "Pantry keypad: three digits. Count the sunrise order — 4 croissants, 1 loaf, 7 rolls.";
  } else if (name === "cover" || name === "oven" || name === "win") {
    takeRecipe(state);
    tryKeypadCode(state, "417");
    takeCrank(state);
    if (name === "cover") {
      state.message = "Pantry cracked with the order counts. Brass crank in hand — now wake the oven at the recipe heat.";
    }
    if (name === "oven" || name === "win") {
      attachCrank(state);
      state.ovenTemp = 180;
      if (name === "oven") {
        openPanel("dial");
        state.message = "Dial at exactly 180°, the recipe heat. Pull the oven open — the sun key sleeps inside.";
      }
    }
    if (name === "win") {
      pullOven(state);
      takeSunKey(state);
      tryDoor(state);
      winText.textContent = "Out in 01:15 with 0 hints. The croissants can still make the sunrise rush.";
      winPanel.classList.remove("hidden");
    }
  }
  renderInventory();
  renderHud();
}
if (shot) applyShotPreset(shot);
else {
  renderInventory();
  renderHud();
}

function frame(now) {
  const t = frozenAt ?? now;
  drawRoom(ctx, state, t, frozenAt === null ? hover : null);
  timerEl.textContent = frozenAt === null ? fmtTime(Date.now() - state.startedAt) : "01:15";
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// The hint button wakes up once the room has stalled.
setInterval(() => { if (frozenAt === null) renderHud(); }, 1000);
