// Canvas art for the one bakery room: cream tiles, teal wood, oven orange.
// Everything is drawn from code — no images, no network, no living beings.

const INK = "#2b1a12";
const CREAM = "#fff3d9";
const TEAL = "#0f766e";
const TEAL_DARK = "#0b4f4a";
const ORANGE = "#f97316";
const GOLD = "#ffb340";
const BREAD = "#e8a34c";
const BREAD_DARK = "#b96f24";

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function box(ctx, x, y, w, h, fill, r = 10, line = 5) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = line;
  ctx.strokeStyle = INK;
  ctx.stroke();
}
function text(ctx, s, x, y, size, color = INK, align = "center", weight = 900) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(s, x, y);
}
function label(ctx, s, x, y, fill = INK) {
  ctx.font = `900 21px "Trebuchet MS", Verdana, sans-serif`;
  const w = ctx.measureText(s).width + 26;
  box(ctx, x - w / 2, y - 17, w, 34, fill, 999, 3);
  text(ctx, s, x, y + 1, 21, "#fff7e8");
}
function croissant(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = BREAD;
  ctx.strokeStyle = BREAD_DARK;
  ctx.lineWidth = 4.5;
  for (const [dx, w] of [[-26, 20], [-9, 24], [9, 24], [26, 20]]) {
    ctx.beginPath();
    ctx.ellipse(dx, Math.abs(dx) * 0.22, w / 2, 13 - Math.abs(dx) * 0.12, dx * 0.012, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
function loaf(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 22, 0, Math.PI, 0);
  ctx.lineTo(34, 14);
  ctx.lineTo(-34, 14);
  ctx.closePath();
  ctx.fillStyle = BREAD;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = BREAD_DARK;
  ctx.stroke();
  ctx.strokeStyle = "#fff0d0";
  ctx.lineWidth = 4;
  for (const dx of [-18, 0, 18]) {
    ctx.beginPath();
    ctx.moveTo(dx - 6, -12);
    ctx.lineTo(dx + 6, -4);
    ctx.stroke();
  }
  ctx.restore();
}
function roll(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fillStyle = "#f2bc72";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = BREAD_DARK;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 6, 0.4, Math.PI * 1.7);
  ctx.stroke();
  ctx.restore();
}
function sunKey(ctx, x, y, s = 1, glow = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 58);
    g.addColorStop(0, "rgba(255,210,90,.85)");
    g.addColorStop(1, "rgba(255,210,90,0)");
    ctx.fillStyle = g;
    ctx.fillRect(-60, -60, 120, 120);
  }
  ctx.strokeStyle = "#d97706";
  ctx.fillStyle = "#fbbf24";
  ctx.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 17, Math.sin(a) * 17);
    ctx.lineTo(Math.cos(a) * 27, Math.sin(a) * 27);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fff7e8";
  ctx.beginPath();
  ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(15, 10);
  ctx.lineTo(48, 34);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(38, 27);
  ctx.lineTo(46, 18);
  ctx.moveTo(47, 34);
  ctx.lineTo(56, 26);
  ctx.stroke();
  ctx.restore();
}
function crank(ctx, x, y, s = 1, angle = -0.6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.rotate(angle);
  ctx.strokeStyle = "#92400e";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(34, 24);
  ctx.stroke();
  ctx.fillStyle = "#b45309";
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  box(ctx, 24, 18, 20, 15, "#7c2d12", 6, 3);
  ctx.restore();
}
function padlock(ctx, x, y, s = 1, open = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  if (open) ctx.arc(10, -12, 15, Math.PI * 0.95, Math.PI * 2.05);
  else ctx.arc(0, -12, 15, Math.PI, 0);
  ctx.stroke();
  box(ctx, -21, -12, 42, 36, GOLD, 8, 4);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(0, 4, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-3, 4, 6, 11);
  ctx.restore();
}

export function drawRoom(ctx, state, t, hover) {
  // Wall tiles and floor.
  ctx.fillStyle = "#ffe8c2";
  ctx.fillRect(0, 0, 1280, 472);
  ctx.strokeStyle = "rgba(185,111,36,.28)";
  ctx.lineWidth = 2;
  for (let x = 0; x <= 1280; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 472); ctx.stroke(); }
  for (let y = 40; y <= 472; y += 72) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  ctx.fillStyle = "#8a4b21";
  ctx.fillRect(0, 472, 1280, 88);
  ctx.strokeStyle = "rgba(43,26,18,.55)";
  ctx.lineWidth = 3;
  for (let x = -80; x < 1280; x += 128) { ctx.beginPath(); ctx.moveTo(x, 560); ctx.lineTo(x + 60, 472); ctx.stroke(); }
  // Rug.
  box(ctx, 400, 496, 480, 46, "#0f766e", 999, 4);
  ctx.save();
  rr(ctx, 412, 503, 456, 32, 999);
  ctx.clip();
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = i % 2 ? "#f59e0b" : "#dc2626";
    ctx.beginPath();
    ctx.moveTo(412 + i * 40, 535);
    ctx.lineTo(432 + i * 40, 503);
    ctx.lineTo(452 + i * 40, 503);
    ctx.lineTo(432 + i * 40, 535);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  drawLamps(ctx, t);
  drawWindow(ctx, t);
  drawOrderBoard(ctx);
  drawClock(ctx);
  drawRecipeCard(ctx, state);
  drawPantry(ctx, state, t);
  drawOven(ctx, state, t);
  drawDoor(ctx, state, t);
  drawSacksAndShelf(ctx);

  if (hover) {
    ctx.save();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 7;
    rr(ctx, hover.x + 3, hover.y + 3, hover.w - 6, hover.h - 6, 16);
    ctx.stroke();
    ctx.strokeStyle = ORANGE;
    ctx.lineWidth = 3.5;
    rr(ctx, hover.x + 3, hover.y + 3, hover.w - 6, hover.h - 6, 16);
    ctx.stroke();
    label(ctx, hover.label.toUpperCase(), hover.x + hover.w / 2, Math.max(24, hover.y - 4), ORANGE);
    ctx.restore();
  }
}

function drawLamps(ctx, t) {
  for (const x of [210, 640, 1120]) {
    const sway = Math.sin(t / 900 + x) * 3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + sway, 34);
    ctx.stroke();
    const g = ctx.createRadialGradient(x + sway, 58, 4, x + sway, 58, 74);
    g.addColorStop(0, "rgba(255,214,120,.75)");
    g.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 80, -10, 160, 150);
    ctx.beginPath();
    ctx.moveTo(x + sway - 30, 58);
    ctx.lineTo(x + sway + 30, 58);
    ctx.lineTo(x + sway + 13, 32);
    ctx.lineTo(x + sway - 13, 32);
    ctx.closePath();
    ctx.fillStyle = TEAL_DARK;
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = "#ffd97a";
    ctx.beginPath();
    ctx.arc(x + sway, 62, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function drawWindow(ctx, t) {
  box(ctx, 330, 150, 128, 150, "#fde68a", 14, 6);
  const g = ctx.createLinearGradient(0, 150, 0, 300);
  g.addColorStop(0, "#7dd3fc");
  g.addColorStop(0.65, "#fde68a");
  g.addColorStop(1, "#fb923c");
  ctx.save();
  rr(ctx, 338, 158, 112, 134, 10);
  ctx.clip();
  ctx.fillStyle = g;
  ctx.fillRect(338, 158, 112, 134);
  ctx.fillStyle = "#fff7cc";
  ctx.beginPath();
  ctx.arc(394, 262 + Math.sin(t / 1400) * 2, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#0f766e";
  ctx.beginPath();
  ctx.ellipse(360, 300, 70, 26, 0, Math.PI, 0);
  ctx.ellipse(438, 302, 66, 30, 0, Math.PI, 0);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(394, 150); ctx.lineTo(394, 300);
  ctx.moveTo(330, 225); ctx.lineTo(458, 225);
  ctx.stroke();
}

function drawOrderBoard(ctx) {
  box(ctx, 430, 18, 420, 112, "#123c36", 14, 6);
  text(ctx, "☀ SUNRISE ORDER", 640, 42, 27, "#ffd97a");
  // The clue in plain sight: 4 croissants, 1 loaf, 7 rolls.
  for (let i = 0; i < 4; i++) croissant(ctx, 472 + i * 56, 88, 0.68);
  loaf(ctx, 712, 86, 0.95);
  for (let i = 0; i < 7; i++) roll(ctx, 770 + (i % 4) * 25, 73 + Math.floor(i / 4) * 28, 0.92);
  ctx.strokeStyle = "rgba(255,247,232,.5)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(672, 60); ctx.lineTo(672, 116);
  ctx.moveTo(748, 60); ctx.lineTo(748, 116);
  ctx.stroke();
  text(ctx, "count them", 640, 121, 15, "#a7f3d0");
}

function drawClock(ctx) {
  ctx.beginPath();
  ctx.arc(915, 95, 56, 0, Math.PI * 2);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = INK;
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(915 + Math.cos(a) * 45, 95 + Math.sin(a) * 45, i % 3 === 0 ? 4.5 : 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Stopped at 4:17.
  const hourA = ((4 + 17 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = (17 / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = INK;
  ctx.lineCap = "round";
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(915, 95); ctx.lineTo(915 + Math.cos(hourA) * 30, 95 + Math.sin(hourA) * 30); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(915, 95); ctx.lineTo(915 + Math.cos(minA) * 44, 95 + Math.sin(minA) * 44); ctx.stroke();
  ctx.fillStyle = ORANGE;
  ctx.beginPath(); ctx.arc(915, 95, 7, 0, Math.PI * 2); ctx.fill();
  text(ctx, "4:17", 915, 166, 22, "#7c2d12");
}

function drawRecipeCard(ctx, state) {
  ctx.save();
  ctx.translate(917, 255);
  ctx.rotate(-0.035);
  box(ctx, -75, -59, 150, 118, state.recipeTaken ? "#ffe9bd" : "#fffdf4", 8, 4);
  ctx.fillStyle = "#dc2626";
  ctx.beginPath(); ctx.arc(0, -50, 8, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  text(ctx, "RECIPE", 0, -28, 21, "#0f5f56");
  text(ctx, "BAKE AT", 0, -2, 18, "#7c2d12");
  text(ctx, "180°", 0, 30, 42, "#c2410c");
  ctx.restore();
}

function drawPantry(ctx, state, t) {
  box(ctx, 36, 104, 272, 368, TEAL_DARK, 16, 7);
  if (!state.pantryOpen) {
    box(ctx, 56, 124, 232, 292, TEAL, 12, 5);
    ctx.strokeStyle = "rgba(255,247,232,.55)";
    ctx.lineWidth = 4;
    rr(ctx, 78, 146, 188, 110, 10); ctx.stroke();
    rr(ctx, 78, 276, 188, 110, 10); ctx.stroke();
    // Keypad on the door, big enough to read at thumbnail size.
    box(ctx, 126, 196, 92, 128, "#123c36", 12, 4);
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = r === 3 && c === 1 ? GOLD : "#a7f3d0";
        ctx.beginPath();
        ctx.arc(148 + c * 24, 224 + r * 25, 8, 0, Math.PI * 2);
        ctx.fill();
      }
    padlock(ctx, 246, 178, 0.9, false);
    label(ctx, "PANTRY · KEYPAD", 172, 442, TEAL_DARK);
  } else {
    box(ctx, 56, 124, 232, 292, "#5a3a20", 12, 5);
    for (const y of [196, 276, 356]) {
      box(ctx, 66, y, 212, 13, "#8a5a2b", 4, 3);
    }
    for (let i = 0; i < 4; i++) {
      box(ctx, 80 + i * 52, 148, 34, 48, ["#f59e0b", "#dc2626", "#0f766e", "#facc15"][i], 7, 3);
      box(ctx, 86 + i * 52, 140, 22, 10, INK, 3, 2);
    }
    for (let i = 0; i < 3; i++) loaf(ctx, 104 + i * 66, 252, 0.72);
    if (!state.crankTaken) {
      const bob = Math.sin(t / 320) * 4;
      const g = ctx.createRadialGradient(172, 326 + bob, 4, 172, 326 + bob, 66);
      g.addColorStop(0, "rgba(255,214,120,.9)");
      g.addColorStop(1, "rgba(255,214,120,0)");
      ctx.fillStyle = g;
      ctx.fillRect(100, 256, 144, 140);
      crank(ctx, 150, 326 + bob, 1.35);
      label(ctx, "BRASS CRANK", 172, 386, "#b45309");
    } else {
      for (let i = 0; i < 4; i++) roll(ctx, 96 + i * 50, 332, 1);
    }
    // Open door leaf swung to the side.
    ctx.save();
    ctx.translate(36, 104);
    ctx.transform(0.32, 0.06, 0, 1, 0, 0);
    box(ctx, -86, 20, 86, 292, TEAL, 10, 5);
    ctx.restore();
    label(ctx, "PANTRY OPEN ✓", 172, 442, "#1d7a5f");
  }
}

function drawOven(ctx, state, t) {
  // Brick body.
  box(ctx, 486, 196, 330, 276, "#b45309", 20, 7);
  ctx.strokeStyle = "rgba(43,26,18,.4)";
  ctx.lineWidth = 3;
  for (let y = 232; y < 472; y += 36) { ctx.beginPath(); ctx.moveTo(492, y); ctx.lineTo(810, y); ctx.stroke(); }
  for (let row = 0; row < 8; row++)
    for (let x = 530 + (row % 2) * 42; x < 810; x += 84) {
      ctx.beginPath(); ctx.moveTo(x, 200 + row * 36); ctx.lineTo(x, 232 + row * 36); ctx.stroke();
    }
  // Arched mouth.
  ctx.beginPath();
  ctx.moveTo(548, 420);
  ctx.lineTo(548, 322);
  ctx.arc(642, 322, 94, Math.PI, 0);
  ctx.lineTo(736, 420);
  ctx.closePath();
  const fire = ctx.createLinearGradient(0, 240, 0, 420);
  if (state.ovenOpen) { fire.addColorStop(0, "#7c2d12"); fire.addColorStop(1, "#f97316"); }
  else { fire.addColorStop(0, "#1c0f08"); fire.addColorStop(1, "#572a0d"); }
  ctx.fillStyle = fire;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.stroke();
  if (state.ovenOpen) {
    for (let i = 0; i < 5; i++) {
      const fx = 580 + i * 32;
      const fh = 34 + Math.sin(t / 180 + i * 1.7) * 10;
      ctx.fillStyle = i % 2 ? "#fbbf24" : "#f97316";
      ctx.beginPath();
      ctx.ellipse(fx, 414 - fh / 2, 15, fh / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!state.sunKeyTaken) sunKey(ctx, 612, 318 + Math.sin(t / 380) * 4, 1.25, 1);
    else loaf(ctx, 642, 352, 1.15);
  } else {
    ctx.fillStyle = "rgba(249,115,22,.5)";
    ctx.beginPath();
    ctx.ellipse(642, 404, 74, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    text(ctx, "SEALED", 642, 330, 30, "#ffb340");
  }
  // Chimney and steam.
  box(ctx, 612, 150, 60, 52, "#92400e", 8, 5);
  for (let i = 0; i < 3; i++) {
    const sy = 138 - ((t / 26 + i * 34) % 76);
    ctx.fillStyle = `rgba(255,255,255,${0.5 - (138 - sy) / 220})`;
    ctx.beginPath();
    ctx.arc(642 + Math.sin(t / 500 + i * 2) * 10, sy, 11 + (138 - sy) / 6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Dial with crank.
  const dx = 764, dy = 300;
  ctx.beginPath();
  ctx.arc(dx, dy, 43, 0, Math.PI * 2);
  ctx.fillStyle = CREAM;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  ctx.stroke();
  for (let temp = 60; temp <= 270; temp += 30) {
    const a = Math.PI * 0.75 + ((temp - 60) / 210) * Math.PI * 1.5;
    ctx.strokeStyle = temp === 180 ? "#dc2626" : INK;
    ctx.lineWidth = temp === 180 ? 6 : 3.5;
    ctx.beginPath();
    ctx.moveTo(dx + Math.cos(a) * 31, dy + Math.sin(a) * 31);
    ctx.lineTo(dx + Math.cos(a) * 40, dy + Math.sin(a) * 40);
    ctx.stroke();
  }
  const na = Math.PI * 0.75 + ((state.ovenTemp - 60) / 210) * Math.PI * 1.5;
  ctx.strokeStyle = "#c2410c";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(dx, dy);
  ctx.lineTo(dx + Math.cos(na) * 32, dy + Math.sin(na) * 32);
  ctx.stroke();
  if (state.crankAttached) crank(ctx, dx, dy, 0.85, na + 0.5);
  else {
    box(ctx, dx - 10, dy - 10, 20, 20, "#92400e", 4, 3);
  }
  text(ctx, `${state.ovenTemp}°`, dx, dy + 62, 27, "#fff7e8");
  label(ctx, state.ovenOpen ? "OVEN OPEN ✓" : "OVEN · DIAL LOCK", 642, 442, "#9a3412");
}

function drawDoor(ctx, state, t) {
  box(ctx, 1024, 84, 216, 388, "#5a3a20", 18, 7);
  if (state.doorOpen) {
    const g = ctx.createLinearGradient(0, 84, 0, 472);
    g.addColorStop(0, "#7dd3fc");
    g.addColorStop(0.55, "#fde68a");
    g.addColorStop(1, "#86efac");
    ctx.fillStyle = g;
    rr(ctx, 1042, 100, 180, 356, 12);
    ctx.fill();
    ctx.fillStyle = "#fff7cc";
    ctx.beginPath(); ctx.arc(1132, 210, 52, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 7;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t / 2600;
      ctx.beginPath();
      ctx.moveTo(1132 + Math.cos(a) * 62, 210 + Math.sin(a) * 62);
      ctx.lineTo(1132 + Math.cos(a) * 80, 210 + Math.sin(a) * 80);
      ctx.stroke();
    }
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.ellipse(1090, 470, 110, 52, 0, Math.PI, 0);
    ctx.ellipse(1190, 472, 90, 62, 0, Math.PI, 0);
    ctx.fill();
    ctx.save();
    ctx.translate(1024, 84);
    ctx.transform(0.3, -0.04, 0, 1, 0, 0);
    box(ctx, -120, 16, 120, 356, TEAL, 12, 6);
    ctx.restore();
    label(ctx, "EXIT OPEN ✓", 1132, 442, "#1d7a5f");
  } else {
    box(ctx, 1042, 100, 180, 356, TEAL, 12, 5);
    // Sun window in the door.
    ctx.beginPath();
    ctx.arc(1132, 196, 58, 0, Math.PI * 2);
    ctx.fillStyle = "#fde68a";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(1132 + Math.cos(a) * 24, 196 + Math.sin(a) * 24);
      ctx.lineTo(1132 + Math.cos(a) * 44, 196 + Math.sin(a) * 44);
      ctx.stroke();
    }
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath(); ctx.arc(1132, 196, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = "rgba(255,247,232,.55)";
    ctx.lineWidth = 4;
    rr(ctx, 1066, 286, 132, 130, 10); ctx.stroke();
    // Sun keyhole plate.
    ctx.beginPath();
    ctx.arc(1082, 356, 27, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(1082, 348, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1076, 352); ctx.lineTo(1088, 352); ctx.lineTo(1091, 372); ctx.lineTo(1073, 372);
    ctx.closePath(); ctx.fill();
    padlock(ctx, 1186, 344, 1.05, false);
    label(ctx, "EXIT · SUN LOCK", 1132, 442, TEAL_DARK);
  }
}

function drawSacksAndShelf(ctx) {
  // Flour sacks.
  for (const [x, y, s] of [[356, 438, 1], [414, 444, 0.86]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-34, 34);
    ctx.quadraticCurveTo(-40, -16, -14, -30);
    ctx.lineTo(14, -30);
    ctx.quadraticCurveTo(40, -16, 34, 34);
    ctx.closePath();
    ctx.fillStyle = "#f5deb3";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    box(ctx, -16, -42, 32, 15, "#d9b77c", 5, 3);
    text(ctx, "FLOUR", 0, 8, 17, "#7c2d12");
    ctx.restore();
  }
  // Bread shelf under the recipe card.
  box(ctx, 836, 356, 168, 14, "#8a5a2b", 5, 3);
  croissant(ctx, 872, 338, 0.8);
  loaf(ctx, 928, 334, 0.8);
  roll(ctx, 976, 340, 1.1);
  // Potted herb (no living beings — just leaves in a pot).
  box(ctx, 884, 420, 54, 46, "#c2410c", 8, 4);
  ctx.strokeStyle = "#15803d";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  for (const [dx, dy] of [[-22, -34], [-8, -48], [8, -52], [22, -36], [0, -30]]) {
    ctx.beginPath();
    ctx.moveTo(911, 422);
    ctx.quadraticCurveTo(911 + dx * 0.6, 422 + dy * 0.6, 911 + dx, 422 + dy);
    ctx.stroke();
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.ellipse(911 + dx, 422 + dy, 11, 6, dx * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
}
