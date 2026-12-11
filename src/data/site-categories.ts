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

export type MegaMenuEntry = {
  title: string;
  href: string;
  items?: [string, string][];
};

export type MegaMenuGroup = {
  id: string;
  title: string;
  href: string;
  /** Wall-bed entries use slugs so the parent-page catalog can react in place. */
  items: [string, string][];
  /** Nested categories, where the live store has a third navigation level. */
  entries?: MegaMenuEntry[];
  featured?: boolean;
};

export type MegaMenuVisual = {
  image: string;
  tagline: string;
  description: string;
};

const wallBedMenuItems: [string, string][] = [
  ["Letto a scomparsa verticale", "letto-a-scomparsa-verticale"],
  ["Letto a scomparsa orizzontale", "letto-a-scomparsa-orizzontale"],
  ["Letti a scomparsa con divano", "letti-a-scomparsa-con-divano"],
  ["Letti a scomparsa con scrivania", "letti-a-scomparsa-con-scrivania"],
  ["Letti a scomparsa con tavolo", "letti-a-scomparsa-con-tavolo"],
  ["Letto con tv a scomparsa", "letto-con-tv-a-scomparsa"],
  ["Letti a scomparsa a castello", "castello"],
  ["Letto a scomparsa motorizzato", "letti-a-scomparsa-elettrici-motorizzati"],
  ["Letto a scomparsa girevole", "letto-a-scomparsa-girevole"],
  ["Letti per bambini a scomparsa", "letti-per-bambini-a-scomparsa"],
  ["Letti a scomparsa prezzi economici", "prezzi-economici"],
];

/** Category hierarchy read from the live store menu; local pages keep their new URLs. */
export const megaMenuGroups: MegaMenuGroup[] = [
  {
    id: "letti",
    title: "Letti a scomparsa",
    href: WALL_BED_PATH,
    featured: true,
    items: wallBedMenuItems,
  },
  {
    id: "divani-letto",
    title: "Divani letto",
    href: "/milano/divani-letto/",
    featured: true,
    items: [
      ["Con materasso alto 17–25 cm", `${SITE}/milano/divani-letto/divani-letto-con-materasso-alto/`],
      ["Con materasso alto 6–16 cm", `${SITE}/milano/divano-letto-con-materasso-alto-16-cm/`],
      ["Con meccanismo relax insieme", `${SITE}/milano/divani-letto/divani-letto-meccanismo-relax/`],
      ["Con meccanismo elettrico", `${SITE}/milano/divani-letto/divani-letto-elettrico/`],
      ["Con secondo letto estraibile", `${SITE}/milano/divani-letto/divani-letto-con-letto-estraibile/`],
      ["Con sollevamento a castello", `${SITE}/milano/divani-letto/divani-letto-a-castello/`],
      ["Con doppio singolo gemellare", `${SITE}/milano/divani-letto/divani-letto-gemellare/`],
    ],
  },
  {
    id: "tavoli-consolle",
    title: "Tavoli e consolle",
    href: `${SITE}/milano/tavoli-trasformabili/`,
    featured: true,
    items: [
      ["Consolle", `${SITE}/milano/tavoli-trasformabili/tavolo-trasformabile-consolle-allungabile/`],
      ["Tavolino da salotto", `${SITE}/milano/tavoli-trasformabili/tavolo-trasformabile-tavolino-da-salotto/`],
      ["Tavolo saliscendi", `${SITE}/milano/tavolo-saliscendi/`],
      ["Tavolo da pranzo", `${SITE}/milano/tavolo-da-pranzo/`],
      ["Tavolo da pranzo fisso", `${SITE}/milano/tavolo-da-pranzo-fisso/`],
      ["Tavolo da pranzo allungabile", `${SITE}/milano/tavoli-trasformabili/tavolo-trasformabile-tavolo-allungabile/`],
    ],
  },
  {
    id: "bagni-lavanderie",
    title: "Bagni e lavanderie",
    href: `${SITE}/milano/bagni-e-lavanderie/`,
    featured: true,
    items: [
      ["Bagno", `${SITE}/milano/altro/bagni-su-misura/`],
      ["Lavanderia", `${SITE}/milano/altro/bagni-su-misura/mobile-per-lavatrice/`],
    ],
  },
  {
    id: "divani-poltrone-pouf",
    title: "Divani, poltrone e pouf",
    href: `${SITE}/milano/divani-poltrone-e-pouf/`,
    items: [
      ["Divani", `${SITE}/milano/divani/`],
      ["Divano con sedute scorrevoli", `${SITE}/milano/divani-letto/divani-con-sedute-scorrevoli/`],
      ["Divano con meccanismo relax", `${SITE}/milano/divani-letto/divani-relax/`],
      ["Divano con profondità ridotta", `${SITE}/milano/divano-con-profondita-ridotta/`],
      ["Divano fisso senza meccanismi", `${SITE}/milano/divani-letto/divano-fisso-su-misura-artigianale/`],
      ["Poltrone", `${SITE}/milano/poltrone-trasformabili/`],
      ["Poltrone letto", `${SITE}/milano/poltrone-trasformabili/letto/`],
      ["Poltrone relax", `${SITE}/milano/poltrone-trasformabili/relax/`],
      ["Poltrone bergère", `${SITE}/milano/poltrone-trasformabili/bergere/`],
      ["Poltrone fisse", `${SITE}/milano/poltrone-trasformabili/fisse/`],
      ["Pouf", `${SITE}/milano/pouf/`],
      ["Pouf letto", `${SITE}/milano/pouf/pouf-letto/`],
      ["Pouf contenitore", `${SITE}/milano/pouf/pouf-contenitore/`],
      ["Pouf design", `${SITE}/milano/pouf/pouf-design/`],
    ],
  },
  {
    id: "cucine",
    title: "Cucine",
    href: `${SITE}/milano/cucine/`,
    items: [
      ["Cucina a scomparsa", `${SITE}/milano/cucine/cucina-a-scomparsa/`],
      ["Cucina su misura", `${SITE}/milano/cucine/cucina-su-misura/`],
      ["Cucina lineare", `${SITE}/milano/cucine/cucina-lineare/`],
      ["Cucina moderna", `${SITE}/milano/cucine/cucina-moderna/`],
      ["Cucina classica", `${SITE}/milano/cucine/cucina-classica/`],
      ["Mini cucina monoblocco a scomparsa", `${SITE}/milano/cucine/mini-cucina-monoblocco/`],
    ],
  },
  {
    id: "zona-giorno",
    title: "Zona giorno",
    href: `${SITE}/milano/altro/mobili-per-soggiorno/`,
    items: [
      ["Parete attrezzata", `${SITE}/milano/parete-attrezzata/`],
      ["Libreria e boiserie", `${SITE}/milano/altro/librerie-a-parete/`],
      ["Mobile TV", `${SITE}/milano/mobile-tv/`],
      ["Madia e credenza", `${SITE}/milano/madia-e-credenza/`],
      ["Mobili ingresso", `${SITE}/milano/mobili-ingresso/`],
      ["Scarpiere", `${SITE}/milano/altro/scarpiere/`],
      ["Complementi d’arredo", `${SITE}/milano/complementi-arredo/`],
    ],
  },
  {
    id: "sedute",
    title: "Sedute",
    href: `${SITE}/milano/altro/sedute/`,
    items: [
      ["Sedie", `${SITE}/milano/sedie/`],
      ["Sgabelli", `${SITE}/milano/sgabelli/`],
      ["Poltroncine", `${SITE}/milano/poltroncine/`],
    ],
  },
  {
    id: "complementi",
    title: "Complementi d’arredo",
    href: `${SITE}/milano/complementi-arredo/`,
    items: [
      ["Caminetti bioetanolo", `${SITE}/milano/altro/caminetti-bioetanolo/`],
      ["Quadri dipinti a mano", `${SITE}/milano/altro/quadri-dipinti-a-mano/`],
      ["Lampadari moderni", `${SITE}/milano/altro/lampadari-moderni/`],
      ["Specchiere e cornici", `${SITE}/milano/altro/specchiere/`],
      ["Tappeti artigianali", `${SITE}/milano/altro/tappeti-artigianali/`],
    ],
  },
  {
    id: "zona-notte",
    title: "Zona notte",
    href: `${SITE}/milano/zona-notte/`,
    items: [],
    entries: [
      { title: "Camere", href: `${SITE}/milano/zona-notte/camere/` },
      {
        title: "Gruppo letto",
        href: `${SITE}/milano/gruppo-letto/`,
        items: [
          ["Comò e comodini", `${SITE}/milano/como-e-comodini/`],
          ["Cassettiere e settimini", `${SITE}/milano/cassettiere-e-settimini/`],
        ],
      },
      { title: "Panca fondo letto", href: `${SITE}/milano/zona-notte/panca-fondo-letto/` },
      { title: "Camerette", href: `${SITE}/milano/zona-notte/camerette/` },
      {
        title: "Armadi su misura a Milano",
        href: `${SITE}/milano/zona-notte/armadi-su-misura/`,
        items: [
          ["Armadio anta battente", `${SITE}/milano/zona-notte/armadi-su-misura/armadio-anta-battente/`],
          ["Armadio anta scorrevole", `${SITE}/milano/zona-notte/armadi-su-misura/armadio-anta-scorrevole/`],
          ["Cabina armadio su misura", `${SITE}/milano/zona-notte/armadi-su-misura/cabina-armadio-su-misura/`],
        ],
      },
      {
        title: "Letti",
        href: `${SITE}/milano/zona-notte/letti/`,
        items: [
          ["Letti imbottiti", `${SITE}/milano/zona-notte/letti-imbottiti/`],
          ["Letti in ferro battuto", `${SITE}/milano/zona-notte/letti-in-ferro-battuto/`],
          ["Letti in legno", `${SITE}/milano/zona-notte/letti-in-legno/`],
        ],
      },
      {
        title: "Materassi e cuscini",
        href: `${SITE}/milano/zona-notte/materassi-e-cuscini/`,
        items: [["Materasso", `${SITE}/milano/materasso/`]],
      },
      {
        title: "Reti ortopediche",
        href: `${SITE}/milano/zona-notte/reti-ortopediche/`,
        items: [
          ["Rete ortopedica fissa", `${SITE}/milano/rete-ortopedica-fissa/`],
          ["Rete ortopedica con movimento", `${SITE}/milano/rete-ortopedica-con-movimento/`],
        ],
      },
    ],
  },
  {
    id: "offerte",
    title: "Offerte",
    href: `${SITE}/offerte-letti-a-scomparsa-e-mobili-salvaspazio/`,
    items: [],
  },
];

/** Presentation order from the approved prototype; Sedute and Complementi remain available too. */
export const megaMenuCategoryOrder = [
  "letti",
  "divani-letto",
  "divani-poltrone-pouf",
  "tavoli-consolle",
  "cucine",
  "zona-giorno",
  "zona-notte",
  "bagni-lavanderie",
  "sedute",
  "complementi",
  "offerte",
];

export const orderedMegaMenuGroups = megaMenuCategoryOrder.flatMap((id) => {
  const group = megaMenuGroups.find((candidate) => candidate.id === id);
  return group ? [group] : [];
});

/** Authentic store photography and editorial copy for the megamenu's visual area. */
export const megaMenuVisuals: Record<string, MegaMenuVisual> = {
  letti: {
    image: `${UP}/2020/02/letto-a-scomparsa-con-divano-penelope-parete-aperto-e1605201307619.jpg`,
    tagline: "Una stanza, infinite possibilità.",
    description: "Il letto c’è solo quando serve. Il resto del giorno, lo spazio torna a essere tuo.",
  },
  "divani-letto": {
    image: `${UP}/2024/09/divano-letto-flap-aperto-materasso-17cm-vista-manhattan.jpg`,
    tagline: "Il comfort di un vero letto.",
    description: "Accoglienza quotidiana e riposo senza compromessi, progettati sulle tue misure.",
  },
  "tavoli-consolle": {
    image: `${UP}/2019/02/catalogo-dei-tavoli-consolle-multi-funzione-trasformabili-35-1.jpg`,
    tagline: "Più spazio, quando serve.",
    description: "Piccoli ogni giorno, generosi quando arrivano gli ospiti: tu decidi la dimensione.",
  },
  "bagni-lavanderie": {
    image: `${UP}/2025/08/bagni-lavanderie-su-misura-artigianiincitta.jpg`,
    tagline: "Ordine e funzionalità.",
    description: "Ogni centimetro lavora per te, con soluzioni su misura anche negli spazi più tecnici.",
  },
  "divani-poltrone-pouf": {
    image: `${UP}/2019/01/harry-large-pouf-tondo-foto-in-velluto-rosso-con-vassoio-sopra-ad-utilizzo-tavolo-ambientato-con-poltrone-e-divani.jpg`,
    tagline: "Il comfort, su misura.",
    description: "Sedute, rivestimenti e meccanismi scelti intorno al tuo modo di vivere la casa.",
  },
  cucine: {
    image: `${UP}/2025/03/Cucine-su-misura.jpg`,
    tagline: "Ogni centimetro conta.",
    description: "Cucine complete o a scomparsa, disegnate per rendere semplice anche lo spazio più piccolo.",
  },
  "zona-giorno": {
    image: `${UP}/2025/03/Letto-a-scomparsa-con-libreria-Nobu-chiuso-Clever-composizione-IM22-04.jpg`,
    tagline: "Soluzioni da vivere ogni giorno.",
    description: "Librerie, pareti attrezzate e contenitori che mettono ordine con leggerezza.",
  },
  sedute: {
    image: `${UP}/2025/04/Sedia-imbottita-per-sala-da-pranzo-Mirabella.jpg`,
    tagline: "La misura giusta per stare insieme.",
    description: "Sedie, sgabelli e poltroncine coordinate con i tuoi arredi e comode ogni giorno.",
  },
  complementi: {
    image: `${UP}/2016/02/lampada-da-soffitto-vibro.jpg`,
    tagline: "I dettagli fanno la casa.",
    description: "Luce, materia e complementi scelti per completare il tuo ambiente con personalità.",
  },
  "zona-notte": {
    image: `${UP}/2010/04/letto-a-scomparsa-verticale-con-divano-foto-con-sofa-angolare-boiserie-e-pensili-sospesi-foto-letto-aperto-vista-laterale-1.jpg`,
    tagline: "Progettata per il tuo riposo.",
    description: "Camere, letti e armadi su misura per uno spazio accogliente, ordinato e davvero tuo.",
  },
  offerte: {
    image: `${UP}/2025/04/offerte-extra-20.jpg`,
    tagline: "Scopri le occasioni.",
    description: "Una selezione di proposte e soluzioni disponibili a condizioni speciali.",
  },
};
