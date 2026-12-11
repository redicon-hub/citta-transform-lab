import subcategories from "./letti-subcategories.json";

const SITE = "https://artigianiincitta.it";

export type WallBedProduct = {
  name: string;
  url: string;
  image: string | null;
  price: number | null;
  regular: number | null;
};
export type WallBedSubcategory = {
  slug: string;
  name: string;
  count: number;
  products: WallBedProduct[];
};

export const wallBedSubcategories = subcategories as WallBedSubcategory[];

export const wallBedCategoryUrl = (slug: string) => `${SITE}/milano/letti-a-scomparsa/${slug}/`;

/** Path of the parent category page on this site. */
export const WALL_BED_PATH = "/milano/letti-a-scomparsa/";

/** Cover photo of each subcategory, as published on the store's category pages. */
const UP = `${SITE}/wp-content/uploads`;
export const wallBedSubcategoryImages: Record<string, string> = {
  "letto-a-scomparsa-verticale": `${UP}/2024/10/letto-a-scomparsa-verticale.jpg`,
  "letto-a-scomparsa-orizzontale": `${UP}/2024/10/letto-a-scomparsa-orizzontale.jpg`,
  "letti-a-scomparsa-con-divano": `${UP}/2024/09/letti-a-scomparsa-con-divano.jpg`,
  "letti-a-scomparsa-con-scrivania": `${UP}/2024/09/letti-a-scomparsa-con-scrivania.jpg`,
  "letti-a-scomparsa-con-tavolo": `${UP}/2024/09/letti-a-scomparsa-con-tavolo.jpeg`,
  "letto-con-tv-a-scomparsa": `${UP}/2024/10/Letto-con-TV-a-Scomparsa-salvaspazio-trasformabile-con-mobile-soggiorno-moderno-su-misura-armadio-e-mensole-con-libreria.jpg`,
  castello: `${UP}/2017/04/Letto-a-Castello-a-Scomparsa-Polar-Doppio-Singolo-orizzontale-con-scrivania-foto-laterale-con-letto-aperto-sopra-e-letto-aperto-sotto-jpg-e1584205938702.jpg`,
  "letti-a-scomparsa-elettrici-motorizzati": `${UP}/2020/11/letti-a-scomparsa-elettrici-con-motore-componibli-con-divano-librerie-armadi-a-progetto.jpg`,
  "letto-a-scomparsa-girevole": `${UP}/2021/10/letti-a-scomparsa-girevoli-matrimoniali-e-singoli-su-misura-personalizzabile-con-materasso-libreria.jpg`,
  "letti-per-bambini-a-scomparsa": `${UP}/2021/02/letti-a-scomparsa-per-bambini-su-misura-personalizzabili-componibili-foto-singolo-aperto-con-materasso-comodo-alto-e1612871048221.jpg`,
  "prezzi-economici": `${UP}/2017/04/composizione-con-armadi-e-librerie-letto-a-scomparsa-abacus-ante-verticali-finitura-rovere-moro-e-sahara-foto-letto-in-apertura-secondo-step-scaled.jpg`,
};

/** Event used by menu and hero to pick a subcategory in the on-page catalog. */
export const SELECT_SUBCATEGORY_EVENT = "wallbed:select-subcategory";
export function selectWallBedSubcategory(slug: string) {
  window.dispatchEvent(new CustomEvent(SELECT_SUBCATEGORY_EVENT, { detail: slug }));
  document.getElementById("modelli")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export const megaMenuGroups: { title: string; href: string; items: [string, string][] }[] = [
  {
    title: "Divani letto",
    href: "/milano/divani-letto/",
    items: [
      ["Divani letto con materasso alto", `${SITE}/milano/divani-letto/divani-letto-con-materasso-alto/`],
      ["Divani letto comodissimi", `${SITE}/milano/divani-letto/divani-letto-comodissimi/`],
      ["Con secondo letto estraibile", `${SITE}/milano/divani-letto/divani-letto-con-letto-estraibile/`],
      ["Divani letto a castello", `${SITE}/milano/divani-letto/divani-letto-a-castello/`],
      ["Divani letto gemellari", `${SITE}/milano/divani-letto/divani-letto-gemellare/`],
      ["Divani letto elettrici", `${SITE}/milano/divani-letto/divani-letto-elettrico/`],
      ["Divani relax", `${SITE}/milano/divani-letto/divani-relax/`],
      ["Divani componibili", `${SITE}/milano/divani-letto/divani-componibili/`],
    ],
  },
  {
    title: "Cucine",
    href: `${SITE}/milano/cucine/`,
    items: [
      ["Cucina a scomparsa", `${SITE}/milano/cucine/cucina-a-scomparsa/`],
      ["Mini cucina monoblocco", `${SITE}/milano/cucine/mini-cucina-monoblocco/`],
      ["Cucina su misura", `${SITE}/milano/cucine/cucina-su-misura/`],
      ["Cucina moderna", `${SITE}/milano/cucine/cucina-moderna/`],
      ["Cucina lineare", `${SITE}/milano/cucine/cucina-lineare/`],
      ["Cucina classica", `${SITE}/milano/cucine/cucina-classica/`],
    ],
  },
  {
    title: "Zona notte",
    href: `${SITE}/milano/zona-notte/`,
    items: [
      ["Camerette bambini", `${SITE}/milano/zona-notte/camerette-bambini/`],
      ["Armadi su misura", `${SITE}/milano/zona-notte/armadi-su-misura/`],
      ["Letti imbottiti", `${SITE}/milano/zona-notte/letti-imbottiti/`],
      ["Letti in legno", `${SITE}/milano/zona-notte/letti-in-legno/`],
      ["Materassi e cuscini", `${SITE}/milano/zona-notte/materassi-e-cuscini/`],
    ],
  },
  {
    title: "Altri ambienti",
    href: `${SITE}/shop/`,
    items: [
      ["Tavoli trasformabili", `${SITE}/milano/tavoli-trasformabili/`],
      ["Consolle allungabili", `${SITE}/milano/tavoli-trasformabili/tavolo-trasformabile-consolle-allungabile/`],
      ["Bagni e lavanderie", `${SITE}/milano/bagni-e-lavanderie/`],
      ["Shop online", `${SITE}/shop/`],
    ],
  },
];
