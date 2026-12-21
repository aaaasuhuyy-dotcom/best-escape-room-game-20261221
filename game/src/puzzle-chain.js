// The nine-link cause-and-effect chain that locks the fridge door.
// Every clue is hidden in plain sight on a shelf; each solved link
// warms the fridge, and the final lock only opens warm.
export const KEYPAD_CODE = "7394";

export const PUZZLES = [
  { id: "note",    shelf: 1, item: "Sticky note",  warm: 1,
    clue: "Do NOT open shelf 1 first. Trust me, I'm a note. Read me: 3-1-2.",
    done: "Note pocketed. Shelf order 3-1-2 scratched on its back." },
  { id: "egg",     shelf: 2, item: "Cracked egg",  warm: 1,
    clue: "The egg is labelled CRACK ME. Something is written under the yolk...",
    done: "Yolk slides aside: a big 7 painted in the bowl. First digit?" },
  { id: "chili",   shelf: 1, item: "Red chili",    warm: 2,
    clue: "Spicy = hot. Science? No. Vibes? Yes.",
    done: "Chili taken. The rendang already feels braver." },
  { id: "ice",     shelf: 3, item: "Brass key",    warm: 1,
    clue: "I'm cold, but I hold the key. Literally. Warm me up.",
    done: "Chili heat melts the ice cube — a brass key drops out!" },
  { id: "drawer",  shelf: 3, item: "Thermometer",  warm: 1,
    clue: "A locked crisper drawer. Something small and brass would fit.",
    done: "Drawer open: a thermometer, still shivering at 2 degrees." },
  { id: "thermo",  shelf: 2, item: "Warm reading", warm: 2,
    clue: "Rub the chili on the thermometer. Watch the red line climb.",
    done: "The red line climbs exactly 3 marks and stops. Digit two: 3." },
  { id: "milk",    shelf: 2, item: "Milk carton",  warm: 1,
    clue: "Expires at 19:00. So do you. Hurry.",
    done: "Milk splashed on the blank label — writing appears: EGG, HEAT, JAM, CHEESE." },
  { id: "jam",     shelf: 1, item: "Jam jar",      warm: 1,
    clue: "Sweet but slippery. Like your excuses. The shelf lock is stuck fast...",
    done: "Jam smeared on the sticky lock — it slides, revealing a carved 9." },
  { id: "cheese",  shelf: 3, item: "Cheese wedge", warm: 2,
    clue: "Count my holes, dinner. Count them slowly.",
    done: "Four holes, no more, no less. Last digit: 4. The fridge is WARM." },
];

export const STICKY_NOTES = [
  "DO NOT EAT!!",
  "leftovers = mine",
  "warm = freedom",
  "dinner is watching",
];

export function hintFor(step) {
  if (step >= PUZZLES.length) return "Meter full, code known: punch 7-3-9-4 on the keypad, then push the door!";
  const p = PUZZLES[step];
  return "Hint: look on shelf " + p.shelf + " — " + p.clue;
}
