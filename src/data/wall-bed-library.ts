import { wallBedSubcategories, type WallBedSubcategory } from "./site-categories";

// Manually reviewed featured photos: include only compositions with visible bookshelves.
export const libraryProductUrls = [
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-matrimoniale-a-scomparsa/letto-a-scomparsa-con-libreria-nobu-clever-composizione-im22-04/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-a-scomparsa-con-divano-e-libreria-integrata-orion-wall/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/libreria-con-letto-singolo-a-scomparsa-trieste-personalizzabile/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-verticale/letto-a-scomparsa-con-libreria-dafne/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-girevole-con-libreria-matrimoniale-personalizzabile-modello-bologna/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-singolo-girevole-a-scomparsa-genesis/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/castello/letto-a-castello-a-scomparsa-orizzontale-salvaspazio-nikai-up-clever-composizione-im22-11/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/castello/letto-a-castello-a-scomparsa-gimmi/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-elettrici-motorizzati/letto-a-scomparsa-motorizzato-elettrico-automatico-milano/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-elettrici-motorizzati/letto-a-scomparsa-motorizzato-con-divano-relax-o-penisola-nobu-clever-composizione-im22-02/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-con-divano-relax-e-penisola-a-scomparsa-verticale-nobu-clever-composizione-im22-01/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-con-tv-a-scomparsa/letto-a-scomparsa-con-tv-orizzontale-nikai-clever-composizione-im22-10/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-trasformabile-abacus-maxi-in-profondita-armadio-p-586-cm/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/armadio-letto-nascosto-trasformabile-abacus-maxi-in-profondita-p-586-cm/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/camerette-salvaspazio/armadio-con-letto-a-scomparsa-vedano-al-lambro-componibile-su-misura/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-roma-componibile-su-misura/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/armadio-con-letto-a-scomparsa-personalizzabile-modello-palermo-con-scrivania-librerie-su-misura/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-orizzontale-con-divano-modello-napoli/",
  "https://artigianiincitta.it/shop/zona-notte/camerette/composizione-in-svendita-2-letti-a-scomparsa-singoli-con-1-libreria-modello-living-2-0/",
  "https://artigianiincitta.it/shop/zona-notte/camerette/composizione-2-letti-a-scomparsa-singoli-con-librerie-modello-living-2-0-in-svendita/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-a-scomparsa-modello-tuli/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-a-scomparsa-con-armadi-e-librerie-modello-bergamo/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-a-parete-con-divano-e-librerie-modello-biancospino/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-a-scomparsa-con-divano/letto-ribalta-modello-alissa-verticale-trasformabile-a-muro-in-offerta-outlet/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-con-divano-tango/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-per-bambini-a-scomparsa-lentate/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/cameretta-salvaspazio-con-2-letti-a-scomparsa-modello-fiumicino/",
  "https://artigianiincitta.it/shop/zona-notte/camerette/armadio-letto-singolo-con-libreria-modello-como/",
  "https://artigianiincitta.it/shop/zona-notte/camerette/letto-a-scomparsa-verticale-singolo-modello-rap/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-scrivania-a-scomparsa-vimercate-con-armadi-e-librerie-personalizzabile/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-con-tavolo-modello-sofia-possibile-anche-senza/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-matrimoniale-con-scrivania-modello-bari-con-porta-tv-librerie-personalizzabile/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-orizzontale-mellie/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/parete-attrezzata-con-letto-a-scomparsa-doimo/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/soluzione-salvaspazio-con-letto-a-scomparsa-anzio-librerie-armadi-e-scrittoio-finitura-a-scelta-su-misura/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-verticale/letto-a-scomparsa-con-librerie-e-divano-modello-aosta/",
  "https://artigianiincitta.it/shop/letti-a-scomparsa/letti-singoli-a-scomparsa/letto-a-scomparsa-modello-maya/",
];

const productsByUrl = new Map(
  wallBedSubcategories.flatMap((subcategory) => subcategory.products).map((product) => [product.url, product]),
);
const products = libraryProductUrls.flatMap((url) => {
  const product = productsByUrl.get(url);
  return product ? [product] : [];
});

export const librarySelection: WallBedSubcategory = {
  slug: "libreria-e-armadio",
  name: "Libreria e armadio",
  count: products.length,
  products,
};
export const librarySelections = [librarySelection];
