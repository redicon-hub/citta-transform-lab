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

export type MegaMenuItem = {
  label: string;
  href: string;
  /** Set when the on-site wall-bed catalog can show this subcategory in place. */
  wallBedSlug?: string;
};

export type MegaMenuSection = {
  title: string;
  items: MegaMenuItem[];
};

export type MegaMenuGroup = {
  id: string;
  title: string;
  href: string;
  sections: MegaMenuSection[];
};

export type MegaMenuVisual = {
  image: string;
  tagline: string;
  /** Line icon of the category in the mobile menu, as a 24×24 path. */
  icon: string;
};

export type MegaMenuNeed = {
  title: string;
  description: string;
  mobileTitle: string;
  mobileDescription: string;
  groupIds: string[];
};

const M = `${SITE}/milano`;
const link = (label: string, href: string): MegaMenuItem => ({ label, href });
const bed = (label: string, slug: string): MegaMenuItem => ({
  label,
  href: wallBedCategoryUrl(slug),
  ...(slug in wallBedSubcategoryImages ? { wallBedSlug: slug } : {}),
});

/** Categories, groups and labels exactly as selected by the client in the approved prototype. */
export const megaMenuGroups: MegaMenuGroup[] = [
  {
    id: "letti",
    title: "Letti a scomparsa",
    href: WALL_BED_PATH,
    sections: [
      {
        title: "Apertura e meccanismi",
        items: [
          bed("Letti a scomparsa verticali", "letto-a-scomparsa-verticale"),
          bed("Letti a scomparsa orizzontali", "letto-a-scomparsa-orizzontale"),
          bed("Letti a scomparsa a castello", "castello"),
          bed("Letti a scomparsa motorizzati", "letti-a-scomparsa-elettrici-motorizzati"),
          bed("Letti a scomparsa girevoli", "letto-a-scomparsa-girevole"),
        ],
      },
      {
        title: "Funzioni integrate",
        items: [
          bed("Letti a scomparsa con divano", "letti-a-scomparsa-con-divano"),
          bed("Letti a scomparsa con scrivania", "letti-a-scomparsa-con-scrivania"),
          bed("Letti a scomparsa con tavolo", "letti-a-scomparsa-con-tavolo"),
          bed("Letti con TV a scomparsa", "letto-con-tv-a-scomparsa"),
          bed("Armadio con letto a scomparsa artigianale", "armadio-con-letto-a-scomparsa"),
          bed("Mobile con letto a scomparsa", "mobile-con-letto-a-scomparsa"),
        ],
      },
      {
        title: "Dimensioni ed esigenze",
        items: [
          bed("Letti singoli a scomparsa", "letti-singoli-a-scomparsa"),
          bed("Letti matrimoniali a scomparsa", "letto-matrimoniale-a-scomparsa"),
          bed("Letti per bambini a scomparsa", "letti-per-bambini-a-scomparsa"),
          bed("Camerette salvaspazio", "camerette-salvaspazio"),
          bed("Letti a scomparsa a prezzi economici", "prezzi-economici"),
        ],
      },
    ],
  },
  {
    id: "divani-letto",
    title: "Divani letto",
    href: "/milano/divani-letto/",
    sections: [
      {
        title: "Materasso e comfort",
        items: [
          link("Con materasso alto 17–25 cm", `${M}/divani-letto/divani-letto-con-materasso-alto/`),
          link("Con materasso alto 6–16 cm", `${M}/divano-letto-con-materasso-alto-16-cm/`),
          link("Divani letto comodissimi", `${M}/divani-letto/divani-letto-comodissimi/`),
        ],
      },
      {
        title: "Meccanismi",
        items: [
          link("Con meccanismo relax integrato", `${M}/divani-letto/divani-letto-meccanismo-relax/`),
          link("Con meccanismo elettrico", `${M}/divani-letto/divani-letto-elettrico/`),
        ],
      },
      {
        title: "Posti letto",
        items: [
          link("Con secondo letto estraibile", `${M}/divani-letto/divani-letto-con-letto-estraibile/`),
          link("Con sollevamento a castello", `${M}/divani-letto/divani-letto-a-castello/`),
          link("Con doppio singolo gemellare", `${M}/divani-letto/divani-letto-gemellare/`),
        ],
      },
    ],
  },
  {
    id: "divani-poltrone-pouf",
    title: "Divani, poltrone e pouf",
    href: `${M}/divani-poltrone-e-pouf/`,
    sections: [
      {
        title: "Divani",
        items: [
          link("Tutti i divani", `${M}/divani/`),
          link("Divani con sedute scorrevoli", `${M}/divani-letto/divani-con-sedute-scorrevoli/`),
          link("Divani con meccanismo relax", `${M}/divani-letto/divani-relax/`),
          link("Divani a profondità ridotta", `${M}/divano-con-profondita-ridotta/`),
          link("Divani fissi senza meccanismi", `${M}/divani-letto/divano-fisso-su-misura-artigianale/`),
          link("Divani componibili", `${M}/divani-letto/divani-componibili/`),
        ],
      },
      {
        title: "Poltrone",
        items: [
          link("Tutte le poltrone", `${M}/poltrone-trasformabili/`),
          link("Poltrone letto", `${M}/poltrone-trasformabili/letto/`),
          link("Poltrone relax", `${M}/poltrone-trasformabili/relax/`),
          link("Poltrone bergère", `${M}/poltrone-trasformabili/bergere/`),
          link("Poltrone fisse", `${M}/poltrone-trasformabili/fisse/`),
        ],
      },
      {
        title: "Pouf",
        items: [
          link("Tutti i pouf", `${M}/pouf/`),
          link("Pouf letto", `${M}/pouf/pouf-letto/`),
          link("Pouf contenitore", `${M}/pouf/pouf-contenitore/`),
          link("Pouf design", `${M}/pouf/pouf-design/`),
        ],
      },
    ],
  },
  {
    id: "tavoli-consolle",
    title: "Tavoli e consolle",
    href: `${M}/tavoli-trasformabili/`,
    sections: [
      {
        title: "Tavoli",
        items: [
          link("Tavoli trasformabili", `${M}/tavoli-trasformabili/`),
          link("Tavoli da pranzo", `${M}/tavolo-da-pranzo/`),
          link("Tavoli saliscendi", `${M}/tavolo-saliscendi/`),
          link("Tavolini da salotto", `${M}/tavoli-trasformabili/tavolo-trasformabile-tavolino-da-salotto/`),
        ],
      },
      {
        title: "Consolle",
        items: [
          link("Consolle allungabili", `${M}/tavoli-trasformabili/tavolo-trasformabile-consolle-allungabile/`),
        ],
      },
    ],
  },
  {
    id: "cucine",
    title: "Cucine",
    href: `${M}/cucine/`,
    sections: [
      {
        title: "Salvaspazio",
        items: [
          link("Cucine a scomparsa", `${M}/cucine/cucina-a-scomparsa/`),
          link("Mini cucine monoblocco a scomparsa", `${M}/cucine/mini-cucina-monoblocco/`),
        ],
      },
      {
        title: "Su misura e stili",
        items: [
          link("Cucine su misura", `${M}/cucine/cucina-su-misura/`),
          link("Cucine moderne", `${M}/cucine/cucina-moderna/`),
          link("Cucine classiche", `${M}/cucine/cucina-classica/`),
          link("Cucine lineari", `${M}/cucine/cucina-lineare/`),
        ],
      },
    ],
  },
  {
    id: "zona-giorno",
    title: "Zona giorno",
    href: `${M}/altro/mobili-per-soggiorno/`,
    sections: [
      {
        title: "Soggiorno",
        items: [
          link("Pareti attrezzate", `${M}/parete-attrezzata/`),
          link("Librerie e boiserie", `${M}/altro/librerie-a-parete/`),
          link("Mobili TV", `${M}/mobile-tv/`),
          link("Madie e credenze", `${M}/madia-e-credenza/`),
        ],
      },
      {
        title: "Ingresso e complementi",
        items: [
          link("Mobili ingresso", `${M}/mobili-ingresso/`),
          link("Scarpiere", `${M}/altro/scarpiere/`),
          link("Complementi d’arredo", `${M}/complementi-arredo/`),
        ],
      },
    ],
  },
  {
    id: "zona-notte",
    title: "Zona notte",
    href: "/milano/zona-notte/",
    sections: [
      {
        title: "Camere e complementi",
        items: [
          link("Camere", `${M}/zona-notte/camere/`),
          link("Camerette", `${M}/zona-notte/camerette/`),
          link("Gruppo letto", `${M}/gruppo-letto/`),
          link("Comò e comodini", `${M}/como-e-comodini/`),
          link("Cassettiere e settimini", `${M}/cassettiere-e-settimini/`),
          link("Panche fondo letto", `${M}/zona-notte/panca-fondo-letto/`),
        ],
      },
      {
        title: "Armadi su misura",
        items: [
          link("Tutti gli armadi su misura", `${M}/zona-notte/armadi-su-misura/`),
          link("Armadi con ante battenti", `${M}/zona-notte/armadi-su-misura/armadio-anta-battente/`),
          link("Armadi con ante scorrevoli", `${M}/zona-notte/armadi-su-misura/armadio-anta-scorrevole/`),
          link("Cabine armadio su misura", `${M}/zona-notte/armadi-su-misura/cabina-armadio-su-misura/`),
        ],
      },
      {
        title: "Letti",
        items: [
          link("Tutti i letti", `${M}/zona-notte/letti/`),
          link("Letti imbottiti", `${M}/zona-notte/letti-imbottiti/`),
          link("Letti in ferro battuto", `${M}/zona-notte/letti-in-ferro-battuto/`),
          link("Letti in legno", `${M}/zona-notte/letti-in-legno/`),
        ],
      },
      {
        title: "Materassi e reti",
        items: [
          link("Materassi e cuscini", `${M}/zona-notte/materassi-e-cuscini/`),
          link("Materassi", `${M}/materasso/`),
          link("Reti ortopediche", `${M}/zona-notte/reti-ortopediche/`),
          link("Reti ortopediche fisse", `${M}/rete-ortopedica-fissa/`),
          link("Reti ortopediche con movimento", `${M}/rete-ortopedica-con-movimento/`),
        ],
      },
    ],
  },
  {
    id: "bagni-lavanderie",
    title: "Bagni e lavanderie",
    href: `${M}/bagni-e-lavanderie/`,
    sections: [
      { title: "Arredo bagno", items: [link("Bagno", `${M}/altro/bagni-su-misura/`)] },
      {
        title: "Arredo lavanderia",
        items: [link("Lavanderia", `${M}/altro/bagni-su-misura/mobile-per-lavatrice/`)],
      },
    ],
  },
  {
    id: "offerte",
    title: "Offerte",
    href: `${SITE}/offerte-letti-a-scomparsa-e-mobili-salvaspazio/`,
    sections: [
      {
        title: "Occasioni",
        items: [
          link("Tutte le offerte", `${SITE}/offerte-letti-a-scomparsa-e-mobili-salvaspazio/`),
          link("Shop online", `${SITE}/shop/`),
        ],
      },
    ],
  },
];

/** Authentic store photography and the client's tagline for the megamenu's visual area. */
export const megaMenuVisuals: Record<string, MegaMenuVisual> = {
  letti: {
    image: `${UP}/2020/02/letto-a-scomparsa-con-divano-penelope-parete-aperto-e1605201307619.jpg`,
    tagline: "Una stanza, infinite possibilità.",
    icon: "M3 19V5h18v14M3 16h18M8 16V9h8v7",
  },
  "divani-letto": {
    image: `${UP}/2024/09/divano-letto-flap-aperto-materasso-17cm-vista-manhattan.jpg`,
    tagline: "Il comfort di un vero letto.",
    icon: "M3 18v-6a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v6H3m2 0v2m14-2v2M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3",
  },
  "divani-poltrone-pouf": {
    image: `${UP}/2019/01/harry-large-pouf-tondo-foto-in-velluto-rosso-con-vassoio-sopra-ad-utilizzo-tavolo-ambientato-con-poltrone-e-divani.jpg`,
    tagline: "Il comfort, su misura.",
    icon: "M5 18v-5H3v-2a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v2h-2v5H5m2 0v2m10-2v2M7 10V7q0-2 2-2h6q2 0 2 2v3",
  },
  "tavoli-consolle": {
    image: `${UP}/2019/02/catalogo-dei-tavoli-consolle-multi-funzione-trasformabili-35-1.jpg`,
    tagline: "Più spazio, quando serve.",
    icon: "M3 9h18M5 9v11m14-11v11M3 7l3-3h12l3 3v2",
  },
  cucine: {
    image: `${UP}/2025/03/Cucine-su-misura.jpg`,
    tagline: "Ogni centimetro conta.",
    icon: "M3 4h18v16H3zM3 12h18M9 4v8m6 0v8M6 8h1m10 8h1",
  },
  "zona-giorno": {
    image: `${UP}/2025/03/Letto-a-scomparsa-con-libreria-Nobu-chiuso-Clever-composizione-IM22-04.jpg`,
    tagline: "Soluzioni da vivere ogni giorno.",
    icon: "M3 4h18v16H3zM3 13h18M8 7h8v4H8zM10 16h4",
  },
  "zona-notte": {
    image: `${UP}/2010/04/letto-a-scomparsa-verticale-con-divano-foto-con-sofa-angolare-boiserie-e-pensili-sospesi-foto-letto-aperto-vista-laterale-1.jpg`,
    tagline: "Progettata per il tuo riposo.",
    icon: "M3 20V9m18 11v-7M3 17h18M3 11h6v6m0-4h10q2 0 2 2v2",
  },
  "bagni-lavanderie": {
    image: `${UP}/2025/08/bagni-lavanderie-su-misura-artigianiincitta.jpg`,
    tagline: "Ordine e funzionalità.",
    icon: "M4 3h16v18H4zM4 7h16M8 5h.1M12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10",
  },
  offerte: {
    image: `${UP}/2025/04/offerte-extra-20.jpg`,
    tagline: "Scopri le occasioni.",
    icon: "M3 4h9l9 9-8 8-10-10V4m5 4h.1",
  },
};

/** The client's "Per esigenza" entry points: each need leads to the categories that answer it. */
export const megaMenuNeeds: MegaMenuNeed[] = [
  {
    title: "Guadagnare spazio",
    description: "Letti a scomparsa, cucine compatte e arredi trasformabili",
    mobileTitle: "Guadagnare spazio",
    mobileDescription: "Arredi intelligenti e trasformabili",
    groupIds: ["letti", "tavoli-consolle", "cucine"],
  },
  {
    title: "Dormire bene ogni notte",
    description: "Divani letto, letti, materassi e reti",
    mobileTitle: "Dormire bene",
    mobileDescription: "Divani letto, letti e materassi",
    groupIds: ["divani-letto", "zona-notte"],
  },
  {
    title: "Arredare un ambiente",
    description: "Zona giorno, zona notte, cucine e bagni",
    mobileTitle: "Arredare un ambiente",
    mobileDescription: "Soluzioni per tutta la casa",
    groupIds: ["cucine", "zona-giorno", "zona-notte", "bagni-lavanderie"],
  },
  {
    title: "Ospitare con comodità",
    description: "Letti extra, pouf letto e poltrone letto",
    mobileTitle: "Ospitare con comodità",
    mobileDescription: "Posti letto extra e sedute",
    groupIds: ["letti", "divani-letto", "divani-poltrone-pouf"],
  },
  {
    title: "Organizzare la casa",
    description: "Armadi, scarpiere e lavanderie",
    mobileTitle: "Organizzare la casa",
    mobileDescription: "Armadi, scarpiere e lavanderie",
    groupIds: ["zona-giorno", "zona-notte", "bagni-lavanderie"],
  },
];
