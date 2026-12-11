import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SELECT_SUBCATEGORY_EVENT,
  wallBedCategoryUrl,
  wallBedSubcategories,
  type WallBedSubcategory,
} from "@/data/site-categories";

const PER_PAGE = 20;
const ALL_SLUG = "tutti";
const NO_ADDITIONAL_SELECTIONS: WallBedSubcategory[] = [];
// Selection shown in the catalog, in the order of the live site's "Letti a scomparsa" menu.
export const BED_SELECTION: [string, string][] = [
  ["letto-a-scomparsa-verticale", "Letto a scomparsa verticale"],
  ["letto-a-scomparsa-orizzontale", "Letto a scomparsa orizzontale"],
  ["letti-a-scomparsa-con-divano", "Letti a scomparsa con divano"],
  ["letti-a-scomparsa-con-scrivania", "Letti a scomparsa con scrivania"],
  ["letti-a-scomparsa-con-tavolo", "Letti a scomparsa con tavolo"],
  ["letto-con-tv-a-scomparsa", "Letto con tv a scomparsa"],
  ["castello", "Letti a scomparsa a castello"],
  ["letti-a-scomparsa-elettrici-motorizzati", "Letto a scomparsa motorizzato"],
  ["letto-a-scomparsa-girevole", "Letto a scomparsa girevole"],
  ["letti-per-bambini-a-scomparsa", "Letti per bambini a scomparsa"],
  ["prezzi-economici", "Letti a scomparsa prezzi economici"],
];

type CatalogProps = {
  subcategories?: WallBedSubcategory[];
  additionalSelections?: WallBedSubcategory[];
  selection?: [string, string][];
  defaultSlug?: string;
  categoryUrl?: (slug: string) => string;
  allName?: string;
  title?: string;
  tabsLabel?: string;
  /** Single-family pages hide the family tabs and show one list only. */
  showTabs?: boolean;
  eyebrow?: string;
  intro?: string;
  quoteHref?: string;
  projectHref?: string;
};

const euro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function WallBedCatalog({
  subcategories = wallBedSubcategories,
  additionalSelections = NO_ADDITIONAL_SELECTIONS,
  selection = BED_SELECTION,
  defaultSlug = "letti-a-scomparsa-con-divano",
  categoryUrl = wallBedCategoryUrl,
  allName = "Tutti i letti a scomparsa",
  title = "Scegli il tuo letto a scomparsa.",
  tabsLabel = "Sottocategorie dei letti a scomparsa",
  showTabs = true,
  eyebrow,
  intro = "Seleziona una famiglia: i modelli cambiano subito. Prezzi indicativi, ogni composizione viene adattata alla tua parete.",
  quoteHref = "?dettagli=misure#progetto",
  projectHref = "#progetto",
}: CatalogProps = {}) {
  const { tabs, selected } = useMemo(() => {
    const all = Array.from(
      new Map(subcategories.flatMap((s) => s.products).map((p) => [p.url, p])).values(),
    );
    const picked = [...selection.flatMap(([slug, name]) => {
      const sub = subcategories.find((s) => s.slug === slug);
      return sub ? [{ ...sub, name }] : [];
    }), ...additionalSelections];
    return { selected: picked, tabs: [{ slug: ALL_SLUG, name: allName, count: all.length, products: all }, ...picked] };
  }, [subcategories, selection, additionalSelections, allName]);
  const [slug, setSlug] = useState(defaultSlug);
  // `page` is the page the visitor jumped to; `loadedPages` is how many of them are on screen.
  const [page, setPage] = useState(1);
  const [loadedPages, setLoadedPages] = useState(1);
  const gridRef = useRef<HTMLUListElement>(null);
  const pendingFocus = useRef<number | null>(null);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("sottocategoria");
    if (fromUrl && tabs.some((s) => s.slug === fromUrl)) setSlug(fromUrl);
    const onSelect = (event: Event) => {
      const next = (event as CustomEvent<string>).detail;
      if (tabs.some((s) => s.slug === next)) {
        setSlug(next);
        setPage(1);
        setLoadedPages(1);
      }
    };
    window.addEventListener(SELECT_SUBCATEGORY_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SUBCATEGORY_EVENT, onSelect);
  }, [tabs]);

  const current = tabs.find((s) => s.slug === slug) ?? { slug: ALL_SLUG, name: allName, products: [] };
  const total = current.products.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const from = (page - 1) * PER_PAGE;
  const to = Math.min(total, (page - 1 + loadedPages) * PER_PAGE);
  const visible = useMemo(
    () => current.products.slice(from, to),
    [current, from, to],
  );
  const remaining = Math.max(0, total - to);

  useEffect(() => {
    const index = pendingFocus.current;
    if (index === null) return;
    pendingFocus.current = null;
    const card = gridRef.current?.children[index] as HTMLElement | undefined;
    if (!card) return;
    window.scrollTo({
      top: card.getBoundingClientRect().top + window.scrollY - 110,
      behavior: "smooth",
    });
  }, [visible]);

  const goTo = (next: number) => {
    setPage(next);
    setLoadedPages(1);
    document.getElementById("modelli")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const loadMore = () => {
    pendingFocus.current = visible.length;
    setLoadedPages((n) => n + 1);
  };

  const selectTab = (next: string) => {
    setSlug(next);
    setPage(1);
    setLoadedPages(1);
  };

  return (
    <section id="modelli" className="scroll-mt-36 px-6 py-16 md:scroll-mt-40 md:px-16 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-eyebrow text-warm-clay">{eyebrow ?? `Catalogo · ${selected.length} famiglie`}</div>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight md:text-6xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-muted-foreground">
            {intro}
          </p>
        </div>

        {showTabs && <div
          role="tablist"
          aria-label={tabsLabel}
          className="-mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0"
        >
          {tabs.map((s) => (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={s.slug === slug}
              onClick={() => selectTab(s.slug)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-3 text-sm font-medium uppercase tracking-[0.06em] transition-colors",
                s.slug === slug
                  ? "border-ink bg-ink text-warm-cream"
                  : "border-border bg-background text-ink hover:border-ink",
              )}
            >
              {s.slug === ALL_SLUG ? "Tutti" : shortName(s.name)}
              <span className={cn("ml-2 text-xs", s.slug === slug ? "text-warm-cream/60" : "text-muted-foreground")}>
                {s.products.length}
              </span>
            </button>
          ))}
        </div>}

        <div className="mt-8 flex items-baseline justify-between gap-4 border-b border-border pb-4 text-xs text-muted-foreground">
          <span>
            <strong className="font-medium text-ink">{current.name}</strong> · {total} modelli
            {pages > 1 && ` · pagina ${page} di ${pages}`}
          </span>
          {showTabs && current.slug !== ALL_SLUG && !additionalSelections.some((s) => s.slug === current.slug) && <a href={categoryUrl(current.slug)} className="shrink-0 underline underline-offset-4 hover:text-ink">
            Pagina della categoria
          </a>}
        </div>

        <ul ref={gridRef} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {visible.map((p) => (
            <li key={p.url} className="min-w-0">
              <a href={p.url} className="group block">
                <div className="aspect-square overflow-hidden bg-secondary">
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      width={300}
                      height={300}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  )}
                </div>
                <h3 className="mt-3 line-clamp-2 text-[13px] leading-snug md:text-sm">{p.name}</h3>
                {p.price ? (
                  <div className="mt-1.5 flex items-baseline gap-2 text-sm">
                    <span className="font-medium">{euro.format(p.price)}</span>
                    {p.regular != null && (
                      <span className="text-xs text-muted-foreground line-through">{euro.format(p.regular)}</span>
                    )}
                  </div>
                ) : null}
              </a>
              {!p.price && (
                <div className="mt-1.5 text-xs">
                  <span className="block text-muted-foreground">Solo su misura</span>
                  <a
                    href={quoteHref}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.08em] text-warm-cream transition-colors hover:bg-warm-clay"
                  >
                    Richiedi un preventivo <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              )}
            </li>
          ))}
        </ul>

        {pages > 1 && (
          <div className="mt-12 flex flex-col items-center gap-5">
            <p aria-live="polite" className="text-xs text-muted-foreground">
              Modelli mostrati: <strong className="font-medium text-ink">{visible.length}</strong> di {total}
            </p>

            {remaining > 0 ? (
              <button
                type="button"
                onClick={loadMore}
                className="inline-flex w-full max-w-md items-center justify-center gap-3 rounded-full bg-ink px-8 py-4 text-sm font-medium uppercase tracking-[0.08em] text-warm-cream transition-colors hover:bg-warm-clay"
              >
                <Plus className="h-5 w-5" />
                {remaining > PER_PAGE
                  ? `Carica altri ${PER_PAGE} modelli`
                  : `Carica gli ultimi ${remaining} modelli`}
              </button>
            ) : (
              <p className="text-sm text-muted-foreground">
                Hai visto tutti i {total} modelli.
                <a href={projectHref} className="ml-2 font-medium text-ink underline underline-offset-4 hover:text-warm-clay">
                  Richiedi il progetto
                </a>
              </p>
            )}

            <nav aria-label="Pagine del catalogo" className="w-full">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-border bg-secondary/40 px-4 py-4 md:flex-row md:justify-between md:px-6">
                <span className="text-xs text-muted-foreground">
                  Pagina <strong className="font-medium text-ink">{page}</strong> di {pages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goTo(page - 1)}
                    disabled={page === 1}
                    aria-label="Pagina precedente"
                    className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-medium uppercase tracking-[0.06em] transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-border"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">Precedente</span>
                  </button>
                  {pageList(page, pages).map((n, i) =>
                    n === "gap" ? (
                      <span key={`gap-${i}`} aria-hidden className="px-1 text-sm text-muted-foreground">
                        …
                      </span>
                    ) : (
                      <button
                        key={n}
                        type="button"
                        onClick={() => goTo(n)}
                        aria-current={n === page ? "page" : undefined}
                        aria-label={`Pagina ${n}`}
                        className={cn(
                          "h-11 w-11 rounded-full text-sm transition-colors",
                          n === page
                            ? "bg-ink font-medium text-warm-cream"
                            : "border border-border hover:border-ink",
                        )}
                      >
                        {n}
                      </button>
                    ),
                  )}
                  <button
                    type="button"
                    onClick={() => goTo(page + 1)}
                    disabled={page === pages}
                    aria-label="Pagina successiva"
                    className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-xs font-medium uppercase tracking-[0.06em] transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-border"
                  >
                    <span className="hidden sm:inline">Successiva</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </section>
  );
}

// Compact page list: always the first and the last, plus the neighbours of the current page.
export function pageList(page: number, pages: number): (number | "gap")[] {
  if (pages <= 4) return Array.from({ length: pages }, (_, i) => i + 1);
  const out: (number | "gap")[] = [1];
  const from = Math.max(2, page - 1);
  const to = Math.min(pages - 1, page + 1);
  if (from > 2) out.push("gap");
  for (let n = from; n <= to; n++) out.push(n);
  if (to < pages - 1) out.push("gap");
  out.push(pages);
  return out;
}

function shortName(name: string) {
  return name
    .replace(/ (salvaspazio|integrato su misura a Milano|Artigianale)$/i, "")
    .replace(/^Letti a scomparsa /, "")
    .replace(/^Letto a scomparsa /i, "")
    .replace(/^Divan[io] letto (con )?/i, "")
    .replace(/^Divani (con )?/i, "")
    .replace(/^./, (c) => c.toUpperCase());
}
