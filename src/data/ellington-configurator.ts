// Options and prices copied from the live Ellington configurator (WooCommerce plugin) on 1 Dec 2026.
// Percentage surcharges (upholstery, two-tone) apply to the chosen size's price.
export const ELLINGTON_REGULAR_FROM = 2580.3;

export type EllSize = "poltrona" | "gemellare" | "100" | "120" | "140" | "160" | "180";
export type Mattress = "deluxe" | "supreme" | "grisu" | "taac";
export type Arm = "ultraslim" | "slim" | "midi" | "space" | "chic" | "regular" | "soft";
export type Peninsula = "none" | "A" | "B" | "C" | "P1" | "P2";
export type Fabric = "A" | "B" | "C" | "leather";
export type Feet = "standard" | "chrome" | "wenge";
export type Headboard = "none" | "squadrata" | "dueCuscini" | "morgana" | "hiphop" | "nataly" | "quadrotti";
export type Pouf = "none" | "f60" | "f90" | "f60p" | "f90p" | "c60" | "c6090";
export type Cushions = "none" | "s1" | "s2" | "p1" | "p2";
export type Pillows = "none" | "sap1" | "sap2" | "onda1" | "onda2";

export type EllingtonConfig = {
  size: EllSize; mattress: Mattress; arm: Arm; peninsula: Peninsula; fabric: Fabric; feet: Feet;
  headboard: Headboard; pouf: Pouf; cushions: Cushions; pillows: Pillows;
  rigidSeat: boolean; fireproof: boolean; roller: boolean; slats: boolean; twoTone: boolean; headrests: 0 | 1 | 2;
};

export const defaultEllingtonConfig: EllingtonConfig = {
  size: "160", mattress: "deluxe", arm: "regular", peninsula: "none", fabric: "A", feet: "standard",
  headboard: "none", pouf: "none", cushions: "none", pillows: "none",
  rigidSeat: false, fireproof: false, roller: false, slats: false, twoTone: false, headrests: 0,
};

export const ellSizes: { id: EllSize; label: string; sub: string; price: number; regular: number }[] = [
  { id: "poltrona", label: "Poltrona letto", sub: "L 102 cm seduta + braccioli", price: 1878.8, regular: 2653.5 },
  { id: "gemellare", label: "Doppia poltrona gemellare", sub: "L 204 cm seduta + braccioli", price: 3757.6, regular: 5316.76 },
  { id: "100", label: "2 posti mini", sub: "Materasso 100 · L 122 cm", price: 2125.24, regular: 2829.18 },
  { id: "120", label: "Piazza e mezza", sub: "Materasso 120 · L 142 cm", price: 1843.42, regular: 2580.3 },
  { id: "140", label: "Matrimoniale francese", sub: "Materasso 140 · L 162 cm", price: 1908.08, regular: 2670.58 },
  { id: "160", label: "Matrimoniale standard", sub: "Materasso 160 · L 182 cm", price: 2037.4, regular: 2851.14 },
  { id: "180", label: "King size", sub: "Materasso 180 · L 202 cm", price: 2562, regular: 3458.7 },
];
export const ELLINGTON_FROM = Math.min(...ellSizes.map((s) => s.price));

export const mattresses: { id: Mattress; label: string; sub: string; price: number }[] = [
  { id: "deluxe", label: "De Luxe H 21", sub: "Poliuretano, di serie", price: 0 },
  { id: "supreme", label: "Supreme H 21", sub: "Molle indipendenti + memory", price: 183 },
  { id: "grisu", label: "Grisù H 21", sub: "Ignifugo, altissima densità", price: 158.6 },
  { id: "taac", label: "Taac H 25", sub: "Molle indipendenti, versione Soft", price: 799.1 },
];

export const arms: { id: Arm; label: string; cm: number; price: number }[] = [
  { id: "ultraslim", label: "Ultraslim", cm: 4, price: 0 },
  { id: "slim", label: "Slim", cm: 8, price: 0 },
  { id: "midi", label: "Midi", cm: 14, price: 0 },
  { id: "space", label: "Space", cm: 17, price: 0 },
  { id: "chic", label: "Chic", cm: 18, price: 0 },
  { id: "regular", label: "Regular", cm: 20, price: 0 },
  { id: "soft", label: "Soft / Cuscinetto", cm: 20, price: 183 },
];

export const peninsulas: { id: Peninsula; label: string; price: number }[] = [
  { id: "none", label: "Nessuna penisola", price: 0 },
  { id: "A", label: "Tessuto cat. A", price: 1573.8 },
  { id: "B", label: "Tessuto cat. B", price: 1647 },
  { id: "C", label: "Tessuto cat. C", price: 1720.2 },
  { id: "P1", label: "Pelle cat. 1", price: 2293.6 },
  { id: "P2", label: "Pelle cat. 2", price: 2623 },
];

export const fabrics: { id: Fabric; label: string; pct: number }[] = [
  { id: "A", label: "Tessuto cat. A", pct: 0 },
  { id: "B", label: "Tessuto cat. B", pct: 8 },
  { id: "C", label: "Tessuto cat. C", pct: 16 },
  { id: "leather", label: "Pelle", pct: 50 },
];

export const feetOptions: { id: Feet; label: string; price: number }[] = [
  { id: "standard", label: "Standard neri", price: 0 },
  { id: "chrome", label: "Cromati", price: 61 },
  { id: "wenge", label: "Legno wengè", price: 61 },
];

// Prices per sofa width: 3 posti (140), 3 posti maxi (160), 4 posti (180).
export const headboards: { id: Headboard; label: string; prices: [number, number, number] }[] = [
  { id: "none", label: "Nessuna", prices: [0, 0, 0] },
  { id: "squadrata", label: "Monotestata squadrata", prices: [305, 341.6, 378.2] },
  { id: "dueCuscini", label: "Due cuscini squadrata", prices: [451.4, 488, 524.6] },
  { id: "morgana", label: "Morgana con pizzicata", prices: [561.2, 597.8, 634.4] },
  { id: "hiphop", label: "Saponetta Hip-Hop", prices: [378.2, 414.8, 451.4] },
  { id: "nataly", label: "Nataly con 2 cuscini", prices: [475.8, 512.4, 549] },
  { id: "quadrotti", label: "Quadrotti", prices: [610, 646.6, 683.2] },
];

export const poufs: { id: Pouf; label: string; price: number }[] = [
  { id: "none", label: "Nessun pouf", price: 0 },
  { id: "f60", label: "Fisso 60×60 · cat. A", price: 341.6 },
  { id: "f90", label: "Fisso 90×90 · cat. A", price: 463.6 },
  { id: "f60p", label: "Fisso 60×60 · pelle", price: 561.2 },
  { id: "f90p", label: "Fisso 90×90 · pelle", price: 683.2 },
  { id: "c60", label: "Contenitore 60×60 · cat. A", price: 451.4 },
  { id: "c6090", label: "Contenitore 60×90 · cat. A", price: 488 },
];

export const cushionOptions: { id: Cushions; label: string; price: number }[] = [
  { id: "none", label: "Nessuno", price: 0 },
  { id: "s1", label: "1 semplice", price: 48.8 },
  { id: "s2", label: "2 semplici", price: 85.4 },
  { id: "p1", label: "1 in piuma", price: 85.4 },
  { id: "p2", label: "2 in piuma", price: 158.6 },
];

export const pillowOptions: { id: Pillows; label: string; price: number }[] = [
  { id: "none", label: "Nessuno", price: 0 },
  { id: "sap1", label: "1 saponetta", price: 73.2 },
  { id: "sap2", label: "2 saponetta", price: 122 },
  { id: "onda1", label: "1 onda cervicale", price: 73.2 },
  { id: "onda2", label: "2 onda cervicale", price: 122 },
];

export const extras = { rigidSeat: 122, fireproof: 183, roller: 183, slats: 183, twoTonePct: 7, headrest: 207.4 } as const;

const HEAD_INDEX: Partial<Record<EllSize, 0 | 1 | 2>> = { "140": 0, "160": 1, "180": 2 };

export const taacAllowed = (s: EllSize) => s === "140" || s === "160" || s === "180";
export const headboardAllowed = (s: EllSize) => HEAD_INDEX[s] !== undefined;
export const peninsulaAllowed = (s: EllSize) => s !== "poltrona" && s !== "gemellare";
export const feetAllowed = (a: Arm) => (arms.find((x) => x.id === a)?.cm ?? 0) >= 14;

/** Taac only on 3/3 maxi/4 posti and never with slats; headboard only on those widths; feet need arms ≥ 14 cm. */
export function normalizeEllington(c: EllingtonConfig): EllingtonConfig {
  const n = { ...c };
  if (n.mattress === "taac" && !taacAllowed(n.size)) n.mattress = "deluxe";
  if (n.mattress === "taac") n.slats = false;
  if (!headboardAllowed(n.size)) n.headboard = "none";
  if (!peninsulaAllowed(n.size)) n.peninsula = "none";
  if (!feetAllowed(n.arm)) n.feet = "standard";
  return n;
}

const round = (v: number) => Math.round(v * 100) / 100;

export function ellingtonLines(input: EllingtonConfig): { label: string; price: number }[] {
  const c = normalizeEllington(input);
  const size = ellSizes.find((s) => s.id === c.size);
  const base = size?.price ?? 0;
  const lines: { label: string; price: number }[] = [];
  const add = (label: string, price: number) => price > 0 && lines.push({ label, price: round(price) });
  const m = mattresses.find((x) => x.id === c.mattress);
  if (m) add(`Materasso ${m.label}`, m.price);
  const a = arms.find((x) => x.id === c.arm);
  if (a) add(`Bracciolo ${a.label}`, a.price);
  const p = peninsulas.find((x) => x.id === c.peninsula);
  if (p) add(`Penisola contenitore 80×150 · ${p.label}`, p.price);
  const f = fabrics.find((x) => x.id === c.fabric);
  if (f) add(`Rivestimento ${f.label} (+${f.pct}%)`, (base * f.pct) / 100);
  const ft = feetOptions.find((x) => x.id === c.feet);
  if (ft) add(`Piedini ${ft.label}`, ft.price);
  const hi = HEAD_INDEX[c.size];
  const h = headboards.find((x) => x.id === c.headboard);
  if (h && hi !== undefined) add(`Testata ${h.label}`, h.prices[hi]);
  const pf = poufs.find((x) => x.id === c.pouf);
  if (pf) add(`Pouf ${pf.label}`, pf.price);
  const cu = cushionOptions.find((x) => x.id === c.cushions);
  if (cu) add(`Cuscini arredo: ${cu.label}`, cu.price);
  const pi = pillowOptions.find((x) => x.id === c.pillows);
  if (pi) add(`Guanciali memory: ${pi.label}`, pi.price);
  if (c.rigidSeat) add("Imbottitura seduta rigida", extras.rigidSeat);
  if (c.fireproof) add("Imbottitura ignifuga", extras.fireproof);
  if (c.roller) add("Kit Roller System", extras.roller);
  if (c.slats) add("Rete a doghe in legno", extras.slats);
  if (c.twoTone) add(`Rivestimento bicolore (+${extras.twoTonePct}%)`, (base * extras.twoTonePct) / 100);
  if (c.headrests > 0) add(c.headrests === 1 ? "Poggiatesta" : "2 poggiatesta", extras.headrest * c.headrests);
  return lines;
}

export function ellingtonBase(c: EllingtonConfig): number {
  return ellSizes.find((s) => s.id === c.size)?.price ?? 0;
}

export function ellingtonTotal(c: EllingtonConfig): number {
  return round(ellingtonLines(c).reduce((t, l) => t + l.price, ellingtonBase(c)));
}
