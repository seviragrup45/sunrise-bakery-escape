// Clickable places in the one bakery room, in canvas coordinates (1280x560).
// Keyboard shortcuts mirror the same hotspots: 1 board, 2 pantry, 3 oven, 4 door, 5 recipe.

export const HOTSPOTS = [
  { id: "board", label: "Sunrise order board", key: "1", x: 430, y: 18, w: 420, h: 112 },
  { id: "pantry", label: "Pantry · keypad lock", key: "2", x: 36, y: 104, w: 272, h: 368 },
  { id: "window", label: "Sunrise window", key: null, x: 330, y: 150, w: 128, h: 150 },
  { id: "oven", label: "Oven · dial lock", key: "3", x: 486, y: 196, w: 330, h: 276 },
  { id: "recipe", label: "Recipe card", key: "5", x: 842, y: 196, w: 150, h: 118 },
  { id: "clock", label: "Stopped clock 4:17", key: null, x: 856, y: 36, w: 118, h: 118 },
  { id: "door", label: "Exit door · sun lock", key: "4", x: 1024, y: 84, w: 216, h: 388 },
  { id: "sacks", label: "Flour sacks", key: null, x: 330, y: 392, w: 140, h: 80 },
];

export function hotspotAt(x, y) {
  // Later hotspots win ties so small cards beat the wall behind them.
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function hotspotByKey(key) {
  return HOTSPOTS.find((h) => h.key === key) ?? null;
}
