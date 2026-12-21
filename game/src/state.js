// Pure puzzle state for Sunrise Bakery: three locks chained in one room.
// Lock 1 keypad: the sunrise order board shows 4 croissants, 1 loaf, 7 rolls -> 417.
// Lock 2 oven dial: the recipe card says bake at 180 degrees; the pantry holds the crank.
// Lock 3 sun door: the oven holds the golden sun key.

export const ORDER_CODE = "417";
export const BAKE_TEMP = 180;
export const DIAL_MIN = 60;
export const DIAL_MAX = 270;
export const DIAL_STEP = 15;

export function createGameState() {
  return {
    pantryOpen: false,
    crankTaken: false,
    crankAttached: false,
    recipeTaken: false,
    ovenTemp: 90,
    ovenOpen: false,
    sunKeyTaken: false,
    doorOpen: false,
    won: false,
    mistakes: 0,
    hintsUsed: 0,
    startedAt: Date.now(),
    lastProgressAt: Date.now(),
    message:
      "Locked in the bakery at 4:17. Count the sunrise order, crack the pantry, wake the oven, open the sun door.",
  };
}

export function inventoryOf(state) {
  const items = [];
  if (state.recipeTaken) items.push({ id: "recipe", icon: "▤", label: "RECIPE 180°" });
  if (state.crankTaken && !state.crankAttached) items.push({ id: "crank", icon: "⚙", label: "BRASS CRANK" });
  if (state.crankAttached) items.push({ id: "crank-on", icon: "⚙", label: "CRANK ON OVEN" });
  if (state.sunKeyTaken) items.push({ id: "sunkey", icon: "☀", label: state.won ? "SUN KEY ✓" : "SUN KEY" });
  return items;
}

export function locksOpened(state) {
  return {
    keypad: state.pantryOpen,
    oven: state.ovenOpen,
    door: state.doorOpen,
    count: [state.pantryOpen, state.ovenOpen, state.doorOpen].filter(Boolean).length,
  };
}

function progress(state, message) {
  state.message = message;
  state.lastProgressAt = Date.now();
  return { ok: true, message };
}
function refuse(state, message) {
  state.message = message;
  state.mistakes += 1;
  return { ok: false, message };
}

export function inspectBoard(state) {
  return progress(
    state,
    "Sunrise order, in plain sight: 4 croissants, 1 big loaf, 7 rolls. Three counts… three digits.",
  );
}

export function inspectClock(state) {
  state.message = "The clock stopped at 4:17 — the minute the door clicked shut. Someone likes that number.";
  return { ok: true, message: state.message };
}

export function takeRecipe(state) {
  if (!state.recipeTaken) {
    state.recipeTaken = true;
    return progress(state, "Recipe card taken: “Wake the oven at 180°. The sun key sleeps inside.”");
  }
  state.message = "Recipe card: “Wake the oven at 180°. The sun key sleeps inside.”";
  return { ok: true, message: state.message };
}

export function tryKeypadCode(state, code) {
  if (state.pantryOpen) {
    state.message = "The pantry is already open, smelling of flour and cinnamon.";
    return { ok: true, message: state.message };
  }
  if (code === ORDER_CODE) {
    state.pantryOpen = true;
    return progress(state, "CLICK! 4·1·7 — the pantry swings open. Something brass glints on the shelf.");
  }
  return refuse(state, `The keypad buzzes: ${code} is not the order. Count the board again — croissants, loaf, rolls.`);
}

export function takeCrank(state) {
  if (!state.pantryOpen) return refuse(state, "The pantry is locked by its keypad. The order board holds the digits.");
  if (state.crankTaken) {
    state.message = "Only flour sacks and cinnamon jars left in the pantry.";
    return { ok: true, message: state.message };
  }
  state.crankTaken = true;
  return progress(state, "Brass crank taken! It fits the oven dial that would not turn by hand.");
}

export function attachCrank(state) {
  if (state.crankAttached) {
    state.message = "The crank is on the oven. Turn it to the recipe heat, then pull.";
    return { ok: true, message: state.message };
  }
  if (!state.crankTaken) return refuse(state, "The oven dial is a bare square peg — it needs a crank handle. Where would a baker keep one?");
  state.crankAttached = true;
  return progress(state, "The brass crank clicks onto the oven dial. Now set the recipe heat.");
}

export function turnDial(state, delta) {
  if (!state.crankAttached) return refuse(state, "The dial will not turn without its crank.");
  state.ovenTemp = Math.min(DIAL_MAX, Math.max(DIAL_MIN, state.ovenTemp + delta));
  state.message = `Oven dial: ${state.ovenTemp}°. ${state.ovenTemp === BAKE_TEMP ? "That is the recipe heat — pull it open!" : "The recipe card knows the right heat."}`;
  return { ok: true, message: state.message };
}

export function pullOven(state) {
  if (state.ovenOpen) {
    state.message = "The oven breathes warm air. The sun key waits inside.";
    return { ok: true, message: state.message };
  }
  if (!state.crankAttached) return refuse(state, "The oven door is sealed by its dial lock. It needs the crank first.");
  if (state.ovenTemp !== BAKE_TEMP) {
    return refuse(
      state,
      state.ovenTemp < BAKE_TEMP
        ? `${state.ovenTemp}° is too cold — the seal stays shut. The recipe asks for more heat.`
        : `${state.ovenTemp}° is too hot — the seal slams tighter. Ease the dial back.`,
    );
  }
  state.ovenOpen = true;
  return progress(state, "180° exactly! The oven sighs open — a golden SUN KEY glows on the rack.");
}

export function takeSunKey(state) {
  if (!state.ovenOpen) return refuse(state, "Something golden sleeps in the oven, behind the dial seal.");
  if (state.sunKeyTaken) {
    state.message = "The oven is empty now, just warm bricks and a smell of toast.";
    return { ok: true, message: state.message };
  }
  state.sunKeyTaken = true;
  return progress(state, "SUN KEY taken! Its teeth are sunbeams. One lock left: the exit door.");
}

export function tryDoor(state) {
  if (state.won) return { ok: true, message: state.message };
  if (!state.sunKeyTaken) {
    return refuse(state, "The exit door has a sun-shaped keyhole and no handle. It wants the sun key.");
  }
  state.doorOpen = true;
  state.won = true;
  return progress(state, "The sun key turns like morning itself. You are out — and the first bake is saved!");
}

const HINTS = [
  (s) => (!s.pantryOpen ? "Hint: count the order board left to right — croissants, then the loaf, then the rolls. That is the keypad code." : null),
  (s) => (s.pantryOpen && !s.crankTaken ? "Hint: click the open pantry again and take the brass crank off the shelf." : null),
  (s) => (s.crankTaken && !s.crankAttached ? "Hint: click the oven to fit the crank onto its dial." : null),
  (s) => (s.crankAttached && !s.ovenOpen ? "Hint: read the recipe card by the clock, set the dial to exactly that heat, then pull the oven open." : null),
  (s) => (s.ovenOpen && !s.sunKeyTaken ? "Hint: click the open oven and take the golden sun key." : null),
  (s) => (s.sunKeyTaken && !s.won ? "Hint: click the exit door — the sun key fits its sun-shaped keyhole." : null),
];

export function nextHint(state) {
  for (const hint of HINTS) {
    const text = hint(state);
    if (text) {
      state.hintsUsed += 1;
      state.message = text;
      state.lastProgressAt = Date.now();
      return text;
    }
  }
  return "You are already out. Enjoy the sunrise.";
}

// A hint is offered only once the room has stalled: 40 quiet seconds or 3 mistakes.
export function hintAvailable(state, now = Date.now()) {
  if (state.won) return false;
  return now - state.lastProgressAt >= 40000 || state.mistakes >= 3;
}
