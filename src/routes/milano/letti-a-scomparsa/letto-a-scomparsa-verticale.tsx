import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowRight, Phone } from "lucide-react";
import {
  CategoryFooter,
  CategoryHeader,
  CategoryMobileBar,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
  WhatsAppMark,
} from "@/components/category-shell";
import { WallBedCatalog } from "@/components/wall-bed-catalog";
import {
  WALL_BED_PATH,
  wallBedSubcategories,
  wallBedSubcategoryImages,
} from "@/data/site-categories";

const SLUG = "letto-a-scomparsa-verticale";
const NAME = "Letti a scomparsa verticali";
const PAGE_URL = `https://artigianiincitta.red-icon.dev${WALL_BED_PATH}${SLUG}/`;
const COVER = wallBedSubcategoryImages[SLUG] ?? "";
const vertical = wallBedSubcategories.filter((s) => s.slug === SLUG);
const total = vertical[0]?.products.length ?? 0;
const PROJECT_HREF = `${WALL_BED_PATH}?soluzione=verticale#progetto`;

export const Route = createFileRoute("/milano/letti-a-scomparsa/letto-a-scomparsa-verticale")({
  head: () => ({
    meta: [
      { title: "Letto a scomparsa verticale su misura a Milano | Artigiani in Città" },
      {
        name: "description",
        content:
          "Tutti i letti a scomparsa verticali di Artigiani in Città: modelli e prezzi, con divano, libreria o armadio, progettati su misura per la tua parete a Milano.",
      },
      { property: "og:title", content: "Letto a scomparsa verticale | Artigiani in Città" },
      {
        property: "og:description",
        content:
          "Il letto scende dall’alto e la parete resta libera di giorno. Scopri tutti i modelli verticali e richiedi il progetto.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:image", content: COVER },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: COVER },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://artigianiincitta.red-icon.dev/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Letti a scomparsa",
              item: `https://artigianiincitta.red-icon.dev${WALL_BED_PATH}`,
            },
            { "@type": "ListItem", position: 3, name: NAME, item: PAGE_URL },
          ],
        }),
      },
    ],
  }),
  component: VerticalWallBedsPage,
});

const backClass =
  "group inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-warm-clay px-6 py-4 text-center text-base font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";

function BackToParent({ className = "" }: { className?: string }) {
  return (
    <Link to="/milano/letti-a-scomparsa" className={`${backClass} ${className}`}>
      <ArrowLeft
        aria-hidden="true"
        className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1"
      />
      Tutti i letti a scomparsa
    </Link>
  );
}

function VerticalWallBedsPage() {
  return (
    <div className="bg-background pb-[calc(76px+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      <CategoryHeader categoryLabel="Letti a scomparsa" />
      <main className="pt-[133px] md:pt-[129px]">
        <section className="bg-warm-cream px-6 py-10 md:px-16 md:py-16">
          <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-2 md:items-center md:gap-14">
            <div>
              <nav aria-label="Percorso" className="text-sm text-muted-foreground">
                <Link to="/" className="underline underline-offset-4 hover:text-ink">
                  Home
                </Link>
                <span aria-hidden="true"> / </span>
                <Link
                  to="/milano/letti-a-scomparsa"
                  className="underline underline-offset-4 hover:text-ink"
                >
                  Letti a scomparsa
                </Link>
                <span aria-hidden="true"> / </span>
                <span className="font-medium text-ink">Verticali</span>
              </nav>
              <div className="mt-6 text-eyebrow text-warm-clay">
                Letti a scomparsa · {total} modelli verticali
              </div>
              <h1 className="mt-3 font-display text-[11vw] font-light leading-[1.02] sm:text-6xl lg:text-7xl">
                Letti a scomparsa <span className="italic text-warm-clay">verticali.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">
                Il letto scende dall’alto verso il basso e di giorno la parete torna libera. Serve
                spazio davanti al mobile: lo verifichiamo insieme sulla tua stanza.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BackToParent />
                <a
                  href="#modelli"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm bg-ink px-6 py-4 text-base font-bold uppercase tracking-[0.06em] text-warm-cream transition-colors hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-clay focus-visible:ring-offset-2"
                >
                  Vedi i {total} modelli
                  <ArrowDown aria-hidden="true" className="h-5 w-5 shrink-0" />
                </a>
              </div>
            </div>
            {COVER && (
              <img
                src={COVER}
                alt="Letto a scomparsa verticale aperto in una parete attrezzata"
                fetchPriority="high"
                className="aspect-[4/3] w-full bg-secondary object-cover"
              />
            )}
          </div>
        </section>

        <WallBedCatalog
          subcategories={vertical}
          selection={[[SLUG, NAME]]}
          defaultSlug={SLUG}
          showTabs={false}
          eyebrow={`Catalogo · ${total} modelli`}
          title="Tutti i modelli verticali."
          intro="Prezzi indicativi: ogni composizione viene adattata alla tua parete. Tocca un modello per aprire la sua scheda."
          quoteHref={`${WALL_BED_PATH}?soluzione=verticale&dettagli=misure#progetto`}
          projectHref={PROJECT_HREF}
        />

        <section className="px-6 pb-16 md:px-16 md:pb-24">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 border-2 border-ink bg-warm-cream p-7 md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="font-display text-3xl font-light leading-tight md:text-5xl">
                Cerchi un’altra tipologia?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75">
                Orizzontali, con divano, con scrivania, a castello: nella pagina principale trovi
                tutti i letti a scomparsa.
              </p>
            </div>
            <BackToParent className="w-full shrink-0 md:w-auto md:px-10 md:text-lg" />
          </div>
        </section>

        <section
          id="progetto"
          className="scroll-mt-36 bg-ink px-6 py-16 text-warm-cream md:scroll-mt-40 md:px-16 md:py-24"
        >
          <div className="mx-auto max-w-[1100px] text-center">
            <div className="text-eyebrow text-warm-clay">Il tuo progetto</div>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-6xl">
              Vediamo se il verticale ci sta{" "}
              <span className="italic text-warm-clay">nella tua stanza.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-warm-cream/75">
              Bastano una foto della parete e due misure. Puoi anche chiamarci o scriverci su
              WhatsApp.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a
                href={PROJECT_HREF}
                className="inline-flex min-h-14 items-center justify-center gap-3 bg-warm-clay px-5 text-base font-bold text-white transition-colors hover:bg-warm-cream hover:text-ink"
              >
                Richiedi il progetto
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex min-h-14 items-center justify-center gap-3 border-2 border-warm-cream/40 px-5 text-base font-bold transition-colors hover:border-warm-cream"
              >
                <Phone aria-hidden="true" className="h-5 w-5 shrink-0" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-14 items-center justify-center gap-3 border-2 border-whatsapp/60 px-5 text-base font-bold transition-colors hover:border-whatsapp"
              >
                <WhatsAppMark size={22} className="text-whatsapp" />
                WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <CategoryFooter base={WALL_BED_PATH} />
      <CategoryMobileBar />
    </div>
  );
}
