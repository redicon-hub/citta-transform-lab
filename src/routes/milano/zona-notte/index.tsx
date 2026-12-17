import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { ArrowDown, ArrowRight, Check, ChevronDown, MapPin, Phone } from "lucide-react";
import {
  CategoryCta,
  CategoryFooter,
  CategoryHeader,
  CategoryMobileBar,
  DIRECTIONS_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
  WhatsAppMark,
} from "@/components/category-shell";
import { megaMenuGroups, WALL_BED_PATH } from "@/data/site-categories";
import preview from "@/data/zona-notte-preview.json";
import showroom from "@/assets/showroom-arredo-salvaspazio-600mq-corsico-milano.webp.asset.json";
import { cn } from "@/lib/utils";

const UP = "https://artigianiincitta.it/wp-content/uploads";
const HERO = `${UP}/2020/03/camera-da-letto-con-armadio-scorrevole-modello-torrevecchia-e1584184416149.jpg`;
const PAGE_URL = "https://artigianiincitta.red-icon.dev/milano/zona-notte/";
const descriptions = [
  "L’ambiente completo, dalla camera ai piccoli elementi che fanno ordine ogni giorno.",
  "Ante, attrezzature interne e composizioni pensate per sfruttare la tua parete.",
  "Materiali, testate e soluzioni contenitive: il punto di partenza del tuo riposo.",
  "Il sostegno giusto, da scegliere insieme al letto e alle tue abitudini.",
];
const familyImages = [
  HERO,
  `${UP}/2025/07/bridge-armadio-a-ponte-con-portale-passante-bagno.jpg`,
  `${UP}/2021/05/Letto-contenitore-modello-Christel-da-lato-con-testata-imbottita.jpg`,
  `${UP}/2021/10/reti-ortopediche-in-legno-massello-con-doghe-regolabili.jpg`,
];
const families = megaMenuGroups.find((group) => group.id === "zona-notte")?.sections ?? [];
const ids = ["camere-complementi", "armadi", "letti", "materassi-reti"];
const imageByUrl: Record<string, string> = preview.images;

export const Route = createFileRoute("/milano/zona-notte/")({
  head: () => ({
    meta: [
      { title: "Zona notte su misura a Milano | Artigiani in Città" },
      {
        name: "description",
        content:
          "Camere, camerette, armadi su misura, letti, materassi e reti. Esplora le famiglie della zona notte e progetta la tua stanza con Artigiani in Città.",
      },
      { property: "og:title", content: "Zona notte su misura | Artigiani in Città" },
      {
        property: "og:description",
        content:
          "Quattro famiglie, un unico progetto: scopri gli arredi per la tua zona notte a Milano.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: HERO },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: NightZonePage,
});

function NightZonePage() {
  const [activeFamily, setActiveFamily] = useState(ids[0] ?? "");
  const activeFamilyIndex = Math.max(0, ids.indexOf(activeFamily));

  useEffect(() => {
    let frame = 0;
    const updateActiveFamily = () => {
      frame = 0;
      const readingLine = window.innerWidth >= 768 ? 260 : 290;
      let current = ids[0] ?? "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= readingLine) current = id;
      }
      setActiveFamily(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveFamily);
    };

    updateActiveFamily();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToFamily = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveFamily(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleFamilyClick = (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    scrollToFamily(id);
  };

  return (
    <div className="bg-background pb-[calc(76px+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      <CategoryHeader categoryLabel="Zona notte" />
      <main className="pt-[133px] md:pt-[129px]">
        <section className="relative isolate overflow-hidden bg-ink text-warm-cream">
          <img
            src={HERO}
            alt="Camera da letto con armadio scorrevole Torrevecchia"
            width={1600}
            height={1000}
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/65 to-ink/20" />
          <div className="mx-auto max-w-[1600px] px-6 py-12 md:px-16 md:py-24">
            <nav
              aria-label="Percorso pagina"
              className="mb-10 flex items-center gap-3 text-sm md:mb-16"
            >
              <Link to="/" className="underline underline-offset-4">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Zona notte</span>
            </nav>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.18em]">
                Artigiani in Città · Milano
              </p>
              <h1 className="mt-5 font-display text-5xl font-light leading-[1.05] md:text-7xl lg:text-8xl">
                La tua zona notte.
                <br />
                <span className="italic">Su misura, per te.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed">
                Non solo un letto. Una stanza in cui riposare, organizzare e ritrovare spazio.
                Scegli da dove partire: al resto pensiamo insieme.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <CategoryCta href="#progetto" tone="light" className="text-sm font-bold">
                  Richiedi il progetto
                </CategoryCta>
                <CategoryCta
                  href="#famiglie"
                  className="border border-warm-cream/60 bg-warm-cream text-ink hover:text-warm-cream text-sm font-bold"
                >
                  Esplora la zona notte
                </CategoryCta>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                {["Arredi su misura", "Un progetto coordinato", "Showroom a Corsico"].map(
                  (text) => (
                    <span key={text} className="flex items-center gap-2">
                      <Check size={18} aria-hidden="true" />
                      {text}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          id="famiglie"
          aria-labelledby="famiglie-title"
          className="scroll-mt-36 px-6 py-16 md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-[1600px]">
            <Heading
              number="01"
              label="Da dove vuoi partire?"
              title="Quattro famiglie. Una stanza tutta tua."
              text="Puoi arredare un ambiente completo oppure scegliere un solo elemento. Ogni famiglia raccoglie le sue sottocategorie, senza mescolare esigenze diverse."
              id="famiglie-title"
            />
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {families.map((family, index) => (
                <a
                  key={family.title}
                  href={`#${ids[index]}`}
                  onClick={(event) => {
                    const id = ids[index];
                    if (id) handleFamilyClick(event, id);
                  }}
                  className="group flex flex-col border-2 border-ink/15 bg-warm-cream hover:border-warm-clay focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={familyImages[index]}
                      alt={family.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 md:p-6">
                    <span className="text-sm font-bold text-warm-clay">
                      0{index + 1} · {family.items.length} percorsi
                    </span>
                    <h3 className="mt-2 text-lg font-bold leading-snug md:text-xl">
                      {family.title}
                    </h3>
                    <p className="mt-3 hidden text-base leading-relaxed text-muted-foreground md:block">
                      {descriptions[index]}
                    </p>
                    <span className="mt-auto flex items-center justify-between gap-2 pt-5 text-sm font-bold">
                      Scopri la famiglia
                      <ArrowDown size={20} aria-hidden="true" className="shrink-0" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="progetto"
          aria-labelledby="progetto-title"
          className="scroll-mt-36 border-y border-border bg-warm-cream px-6 py-14 md:px-16 md:py-20"
        >
          <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-warm-clay">
                Il tuo progetto
              </p>
              <h2
                id="progetto-title"
                className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl"
              >
                Hai una stanza.
                <br />
                <span className="italic">Diamole una forma.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Una foto, le misure della parete o semplicemente un’idea: raccontaci cosa ti serve.
                Valutiamo insieme gli arredi e come farli dialogare.
              </p>
            </div>
            <div className="grid gap-4">
              <CategoryCta
                href={`${WHATSAPP_HREF}?text=${encodeURIComponent("Vorrei una consulenza per arredare la mia zona notte.")}`}
                tone="dark"
                className="text-sm font-bold"
              >
                <WhatsAppMark className="mr-2 inline-block text-whatsapp" />
                Parlaci della tua stanza
              </CategoryCta>
              <div className="grid gap-4 sm:grid-cols-2">
                <CategoryCta href={PHONE_HREF} tone="outline" className="text-sm font-bold">
                  <Phone size={20} className="mr-2 inline" />
                  {PHONE_DISPLAY}
                </CategoryCta>
                <CategoryCta
                  href="mailto:info@artigianiincitta.it?subject=Progetto%20zona%20notte"
                  tone="outline"
                  className="text-sm font-bold"
                >
                  Scrivici via email
                </CategoryCta>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground">
                Puoi inviarci fotografie e misure su WhatsApp o via email.
              </p>
            </div>
          </div>
        </section>

        <div className="relative">
          <FamilyNavigator
            activeId={activeFamily}
            activeIndex={activeFamilyIndex}
            onSelect={handleFamilyClick}
            onChange={scrollToFamily}
          />
          {families.map((family, index) => (
            <section
              key={family.title}
              id={ids[index]}
              aria-labelledby={`family-title-${index}`}
              className="scroll-mt-[270px] border-b border-border px-6 py-14 md:scroll-mt-[240px] md:px-16 md:py-24"
            >
              <div className="mx-auto max-w-[1600px]">
                <Heading
                  number={`0${index + 2}`}
                  label="Le sottocategorie"
                  title={family.title}
                  text={descriptions[index]}
                  id={`family-title-${index}`}
                />
                <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {family.items.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="group flex min-w-0 flex-col overflow-hidden border-2 border-ink/15 hover:border-ink focus-visible:ring-2 focus-visible:ring-warm-clay"
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-secondary">
                        <img
                          src={imageByUrl[item.href] ?? familyImages[index]}
                          alt=""
                          width={800}
                          height={450}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                        />
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-4 p-5">
                        <div className="min-w-0">
                          <h3 className="text-lg font-bold leading-snug">{item.label}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Esplora la collezione
                          </p>
                        </div>
                        <ArrowRight
                          size={24}
                          aria-hidden="true"
                          className="shrink-0 text-warm-clay"
                        />
                      </div>
                    </a>
                  ))}
                </div>
                {index === 2 && (
                  <div className="mt-6 flex flex-col justify-between gap-4 border border-border bg-warm-cream p-6 md:flex-row md:items-center">
                    <p className="text-lg font-bold">
                      Cerchi un letto che liberi spazio di giorno?
                    </p>
                    <Link
                      to="/milano/letti-a-scomparsa"
                      className="inline-flex min-h-12 items-center gap-3 text-base font-bold underline underline-offset-4"
                    >
                      Scopri i letti a scomparsa
                      <ArrowRight size={20} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        <section
          id="modelli"
          aria-labelledby="modelli-title"
          className="scroll-mt-36 bg-warm-cream px-6 py-16 md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-[1600px]">
            <Heading
              number="06"
              label="Una selezione dal catalogo"
              title="Idee da cui cominciare."
              text="Una prima selezione di letti, armadi e camerette. Apri il prodotto per vedere dettagli, configurazioni e prezzo aggiornato sullo shop."
              id="modelli-title"
            />
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {preview.products.map((product) => (
                <article
                  key={product.url}
                  className="flex min-w-0 flex-col border border-border bg-background"
                >
                  <a href={product.url} className="block aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      width={300}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </a>
                  <div className="flex flex-1 flex-col p-4 md:p-5">
                    <h3 className="text-base font-bold leading-snug">
                      <a href={product.url}>{product.name}</a>
                    </h3>
                    <p className="mt-4 text-base font-bold">{product.price || "Solo su misura"}</p>
                    {product.price && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        Prezzo rilevato sullo shop · IVA inclusa
                      </p>
                    )}
                    <a
                      href={product.url}
                      className="mt-auto flex min-h-12 items-center justify-between gap-2 border-t border-border pt-4 text-sm font-bold"
                    >
                      {product.price ? "Scopri il modello" : "Richiedi un preventivo"}
                      <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-9 text-center">
              <CategoryCta
                href="https://artigianiincitta.it/milano/zona-notte/"
                tone="dark"
                className="text-sm font-bold"
              >
                Visualizza tutti i modelli sullo shop
              </CategoryCta>
            </div>
          </div>
        </section>

        <section id="showroom" className="scroll-mt-36 px-6 py-16 md:px-16 md:py-24">
          <div className="mx-auto grid max-w-[1500px] overflow-hidden border border-border md:grid-cols-2">
            <img
              src={showroom.url}
              alt="Showroom Artigiani in Città a Corsico"
              width={1000}
              height={800}
              loading="lazy"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <div className="flex flex-col justify-center bg-warm-cream p-7 md:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-warm-clay">
                07 · Showroom Milano
              </p>
              <h2 className="mt-5 font-display text-4xl font-light leading-tight md:text-5xl">
                Prima di scegliere,
                <br />
                <span className="italic">vieni a trovarci.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Porta le foto della stanza e le misure disponibili. Confrontiamo insieme materiali,
                composizioni e soluzioni per la tua zona notte.
              </p>
              <p className="my-6 text-base leading-relaxed">
                <strong>Viale Italia 10 · Corsico (MI)</strong>
                <br />
                Lun–Sab · 9:30–12:30 / 14:00–19:30
              </p>
              <CategoryCta href={DIRECTIONS_HREF} className="text-sm font-bold">
                <MapPin size={20} className="mr-2 inline" />
                Indicazioni stradali
              </CategoryCta>
            </div>
          </div>
        </section>
      </main>
      <CategoryFooter base={WALL_BED_PATH} />
      <CategoryMobileBar />
    </div>
  );
}

function FamilyNavigator({
  activeId,
  activeIndex,
  onSelect,
  onChange,
}: {
  activeId: string;
  activeIndex: number;
  onSelect: (event: ReactMouseEvent<HTMLAnchorElement>, id: string) => void;
  onChange: (id: string) => void;
}) {
  return (
    <div className="sticky top-[133px] z-30 border-y border-border bg-warm-cream/95 px-5 py-3 shadow-sm backdrop-blur-md md:top-[129px] md:px-16 md:py-4">
      <div className="mx-auto max-w-[1600px] md:grid md:grid-cols-[220px_minmax(0,1fr)] md:items-center md:gap-8">
        <div className="mb-2 flex items-center justify-between gap-4 md:mb-0 md:block">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-warm-clay">
            Cambia famiglia
          </p>
          <p className="text-xs font-bold text-muted-foreground md:mt-1">
            {activeIndex + 1} di {families.length}
          </p>
        </div>

        <div className="relative md:hidden">
          <select
            aria-label="Cambia famiglia"
            value={activeId}
            onChange={(event) => onChange(event.target.value)}
            className="h-12 w-full appearance-none border-2 border-ink bg-background px-4 pr-11 text-base font-bold text-ink outline-hidden focus-visible:ring-2 focus-visible:ring-warm-clay"
          >
            {families.map((family, index) => {
              const id = ids[index];
              return id ? (
                <option key={id} value={id}>
                  {family.title}
                </option>
              ) : null;
            })}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2"
          />
        </div>

        <nav aria-label="Famiglie della zona notte" className="hidden gap-2 md:grid md:grid-cols-4">
          {families.map((family, index) => {
            const id = ids[index];
            if (!id) return null;
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => onSelect(event, id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "flex min-h-12 items-center justify-center border-2 border-ink/20 px-3 py-2 text-center text-sm font-bold leading-snug transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-warm-clay",
                  isActive
                    ? "border-ink bg-ink text-warm-cream"
                    : "bg-background text-ink hover:border-ink hover:bg-secondary",
                )}
              >
                {family.title}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function Heading({
  number,
  label,
  title,
  text,
  id,
}: {
  number: string;
  label: string;
  title: string;
  text?: string | undefined;
  id: string;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-8">
      <p className="text-sm font-bold uppercase tracking-[0.12em] text-warm-clay md:col-span-3">
        — {number} {label}
      </p>
      <div className="md:col-span-9">
        <h2
          id={id}
          className="font-display text-4xl font-light leading-tight md:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {text && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>
        )}
      </div>
    </div>
  );
}
