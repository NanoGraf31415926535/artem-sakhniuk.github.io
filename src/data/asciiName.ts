// Block letters for the first name, built from characters like a pixel banner.
const glyphs: Record<string, string[]> = {
  A: [
    " ███ ",
    "█   █",
    "█   █",
    "█████",
    "█   █",
    "█   █",
    "█   █",
  ],
  R: [
    "████ ",
    "█   █",
    "█   █",
    "████ ",
    "█  █ ",
    "█   █",
    "█   █",
  ],
  T: [
    "█████",
    "  █  ",
    "  █  ",
    "  █  ",
    "  █  ",
    "  █  ",
    "  █  ",
  ],
  E: [
    "█████",
    "█    ",
    "█    ",
    "████ ",
    "█    ",
    "█    ",
    "█████",
  ],
  M: [
    "█   █",
    "██ ██",
    "█ █ █",
    "█ █ █",
    "█   █",
    "█   █",
    "█   █",
  ],
};

export const asciiName: string = Array.from({ length: 7 }, (_, row) =>
  "ARTEM"
    .split("")
    .map((letter) => glyphs[letter]?.[row] ?? "     ")
    .join(" ")
).join("\n");
