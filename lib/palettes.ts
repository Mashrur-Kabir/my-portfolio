export const palettes = [
  { id: "ember", label: "Ember", swatch: ["#E4502A", "#3F6B57"] },
  { id: "moss", label: "Moss", swatch: ["#3E7D32", "#B9770E"] },
  { id: "iris", label: "Iris", swatch: ["#5B3FE0", "#D63A74"] },
  { id: "tide", label: "Tide", swatch: ["#0B7A85", "#D9591F"] },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];
