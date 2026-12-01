// Options and prices copied from the live product's configurator (WooCommerce plugin) on 1 Dec 2026.
export const ROMA_BASE_PRICE = 2560.78;
export const ROMA_REGULAR_PRICE = 3534.34;

export type Size = "85" | "110" | "140" | "160" | "180";
export type Height = "210" | "236";
export type LibraryChoice = "none" | "open50" | "closed50" | "open100" | "closed100";
export type WardrobeChoice = "none" | "w50" | "w100";
export type SofaChoice = "none" | "fixed" | "storage" | "fixedLux" | "storageLux";

export type RomaConfig = {
  motor: boolean;
  size: Size;
  height: Height;
  deep: boolean;
  finish: string;
  backFinish: string;
  anchorInside: boolean;
  led: boolean;
  base: "none" | "band" | "drawers";
  splitNet: boolean;
  mattress: "none" | "spring" | "memory";
  sofa: SofaChoice;
  leather: boolean;
  wheels: boolean;
  libraryLeft: LibraryChoice;
  libraryRight: LibraryChoice;
  wardrobeLeft: WardrobeChoice;
  wardrobeRight: WardrobeChoice;
};

export const defaultRomaConfig: RomaConfig = {
  motor: false,
  size: "160",
  height: "236",
  deep: false,
  finish: "Bianco",
  backFinish: "Bianco",
  anchorInside: false,
  led: false,
  base: "none",
  splitNet: false,
  mattress: "none",
  sofa: "none",
  leather: false,
  wheels: false,
  libraryLeft: "none",
  libraryRight: "none",
  wardrobeLeft: "none",
  wardrobeRight: "none",
};

export const sizes: { id: Size; label: string; width: string; price: number }[] = [
  { id: "85", label: "Singolo", width: "85 × 200 · L 100,5 cm", price: 0 },
  { id: "110", label: "Piazza e mezza", width: "110 × 200 · L 126 cm", price: 348.92 },
  { id: "140", label: "Francese", width: "140 × 200 · L 159 cm", price: 562.42 },
  { id: "160", label: "Matrimoniale", width: "160 × 200 · L 179 cm", price: 588.04 },
  { id: "180", label: "King size", width: "180 × 200 · L 199 cm", price: 1130.94 },
];

export const finishes: { name: string; color: string }[] = [
  { name: "Bianco", color: "#f4f2ee" },
  { name: "Perla", color: "#e4ddd2" },
  { name: "Grigio", color: "#a7a5a1" },
  { name: "Sabbia", color: "#cdbb9f" },
  { name: "Fango", color: "#8c7b68" },
  { name: "Ardesia", color: "#4b4d4f" },
  { name: "Olmo Chiaro", color: "#c9a77d" },
  { name: "Rovere Naturale", color: "#b98d5c" },
  { name: "Rovere Cognac", color: "#8a5a35" },
  { name: "Bianco Frassinato", color: "#ebe6dc" },
];

const MATTRESS: Record<Size, number> = { "85": 366, "110": 549, "140": 671, "160": 732, "180": 854 };

export const sofas: { id: SofaChoice; label: string; price: number; king: number }[] = [
  { id: "none", label: "Senza divano", price: 0, king: 0 },
  { id: "fixed", label: "Christian fisso", price: 1720.2, king: 2208.2 },
  { id: "storage", label: "Christian contenitore", price: 1781.2, king: 2269.2 },
  { id: "fixedLux", label: "Christian Lusso fisso", price: 2751.1, king: 3239.1 },
  { id: "storageLux", label: "Christian Lusso contenitore", price: 2812.1, king: 3300.1 },
];

export const libraries: { id: LibraryChoice; label: string }[] = [
  { id: "none", label: "Nessuna" },
  { id: "open50", label: "Aperta L 50" },
  { id: "closed50", label: "Con anta L 50" },
  { id: "open100", label: "Aperta L 100" },
  { id: "closed100", label: "Con ante L 100" },
];

// [height][deep ? 1 : 0]
const LIBRARY: Record<Height, Record<Exclude<LibraryChoice, "none">, [number, number]>> = {
  "210": { open50: [628.3, 674.66], open100: [800.32, 845.46], closed50: [833.26, 880.84], closed100: [1211.46, 1256.6] },
  "236": { open50: [712.48, 786.9], open100: [971.12, 1043.1], closed50: [938.18, 1012.6], closed100: [1422.52, 1442.04] },
};
const WARDROBE: Record<Height, Record<Exclude<WardrobeChoice, "none">, number>> = {
  "210": { w50: 786.9, w100: 1090.68 },
  "236": { w50: 929.64, w100: 1299.3 },
};

/** The motor is offered only on 140 and 160 nets; sofa and base need the 236,8 cm cabinet. */
export function normalizeRomaConfig(c: RomaConfig): RomaConfig {
  const next = { ...c };
  if (next.motor && next.size !== "140" && next.size !== "160") next.motor = false;
  if (next.height === "210") {
    next.sofa = "none";
    next.base = "none";
  }
  if (next.sofa === "none") {
    next.leather = false;
    next.wheels = false;
  }
  return next;
}

export function romaLines(input: RomaConfig): { label: string; price: number }[] {
  const c = normalizeRomaConfig(input);
  const lines: { label: string; price: number }[] = [];
  const add = (label: string, price: number) => price > 0 && lines.push({ label, price });
  const size = sizes.find((s) => s.id === c.size);
  if (c.motor) add("Versione motorizzata", 1037);
  if (size) add(`Misura ${size.label}`, size.price);
  if (c.deep) add("Profondità 44,6 cm con porta guanciali", c.motor ? 855.22 : 416.02);
  if (c.backFinish !== "Bianco") add(`Schienale ${c.backFinish}`, 141.52);
  if (c.anchorInside) add("Ancoraggio interno al mobile", 218.38);
  if (c.led) add("Luci interne LED", 464.82);
  if (c.base === "band") add("Fascia di chiusura", 169.58);
  if (c.base === "drawers") add("Cassettoni contenitore", 436.76);
  if (c.splitNet) add("Rete sdoppiabile", 444.08);
  if (c.mattress !== "none") add(`Materasso ${c.mattress === "memory" ? "memory foam" : "a molle"}`, MATTRESS[c.size]);
  const sofa = sofas.find((s) => s.id === c.sofa);
  if (sofa && sofa.id !== "none") add(`Divano ${sofa.label}`, c.size === "180" ? sofa.king : sofa.price);
  if (c.leather) add("Rivestimento pelle o tessuto Sirtori", 793);
  if (c.wheels) add("Ruote per il divano", 73.2);
  const d = c.deep ? 1 : 0;
  for (const [side, choice] of [["sinistra", c.libraryLeft], ["destra", c.libraryRight]] as const) {
    if (choice !== "none") add(`Libreria ${side} ${libraries.find((l) => l.id === choice)?.label ?? ""}`, LIBRARY[c.height][choice][d]);
  }
  for (const [side, choice] of [["sinistra", c.wardrobeLeft], ["destra", c.wardrobeRight]] as const) {
    if (choice !== "none") add(`Armadio ${side} ${choice === "w50" ? "L 50" : "L 100"}`, WARDROBE[c.height][choice]);
  }
  return lines;
}

export function romaTotal(c: RomaConfig): number {
  const sum = romaLines(c).reduce((t, l) => t + l.price, ROMA_BASE_PRICE);
  return Math.round(sum * 100) / 100;
}
