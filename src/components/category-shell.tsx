import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import logo from "@/assets/logo-artigiani.svg";
import { cn } from "@/lib/utils";
import {
  megaMenuGroups,
  megaMenuVisuals,
  orderedMegaMenuGroups,
  selectWallBedSubcategory,
  WALL_BED_PATH,
  type MegaMenuEntry,
} from "@/data/site-categories";

export const PHONE_DISPLAY = "02 3993 0866";
export const PHONE_HREF = "tel:+390239930866";
export const WHATSAPP_HREF = "https://wa.me/393475078626";
export const DIRECTIONS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=Viale+Italia+10%2C+20094+Corsico+MI%2C+Italia";
export const PRIVACY_HREF = "https://www.iubenda.com/privacy-policy/33149617/full-legal";

export function WhatsAppMark({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={{ width: size, height: size }}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function CategoryCta({
  href,
  children,
  tone = "dark",
  className = "",
  track,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light" | "outline";
  className?: string;
  track?: string;
}) {
  return (
    <a
      href={href}
      data-track-event={track}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-4 px-6 py-3.5 text-center text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        tone === "dark" && "bg-ink text-warm-cream hover:bg-warm-clay",
        tone === "light" && "bg-warm-clay text-primary-foreground hover:bg-ink",
        tone === "outline" &&
          "border border-ink/30 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-warm-cream",
        className,
      )}
    >
      <span>{children}</span>
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}

type MobileMenuGroup = {
  id: string;
  title: string;
  featured: boolean;
  parent: [string, string];
  items: [string, string][];
  entries: MegaMenuEntry[];
};

export function CategoryHeader({
  categoryLabel,
  onWallBedPage = false,
}: {
  categoryLabel: string;
  onWallBedPage?: boolean;
}) {
  const initialGroup = categoryLabel === "Divani letto" ? "divani-letto" : "letti";
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaGroup, setActiveMegaGroup] = useState(initialGroup);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const megaRootRef = useRef<HTMLDivElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!megaOpen && !menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (megaOpen) {
        setMegaOpen(false);
        megaTriggerRef.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        setMobileGroup(null);
        mobileTriggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (megaOpen && !megaRootRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [megaOpen, menuOpen]);

  useEffect(
    () => () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    },
    [],
  );

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = search.trim();
    if (query)
      window.location.href = `https://artigianiincitta.it/?s=${encodeURIComponent(query)}&post_type=product`;
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileGroup(null);
  };
  const clearHoverTimer = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };
  const scheduleMegaOpen = () => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => setMegaOpen(true), 180);
  };
  const scheduleMegaClose = () => {
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => setMegaOpen(false), 220);
  };
  const links = [
    ["Progetti", "/#progetti"],
    ["Contatti", "/#contatti"],
    ["Catalogo", "/#catalogo"],
    ["Consulenza", "#progetto"],
  ];
  const pickSub = (slug: string) => {
    setMegaOpen(false);
    closeMenu();
    selectWallBedSubcategory(slug);
  };

  // Off the category page the menu links to it; on the page the on-site catalog reacts in place.
  const subHref = (slug: string) =>
    onWallBedPage ? "#modelli" : `${WALL_BED_PATH}?sottocategoria=${slug}`;
  const allBedsHref = onWallBedPage ? "#modelli" : WALL_BED_PATH;

  const mobileGroups: MobileMenuGroup[] = orderedMegaMenuGroups.map((group) => ({
    id: group.id,
    title: group.title,
    featured: group.featured === true,
    parent: [
      group.id === "letti" ? "Tutti i letti a scomparsa" : `Vai a ${group.title}`,
      group.id === "letti" ? allBedsHref : group.href,
    ],
    items: group.items,
    entries: group.entries ?? [],
  }));
  const activeGroup = megaMenuGroups.find((group) => group.id === activeMegaGroup) ?? megaMenuGroups[0]!;
  const activeVisual = megaMenuVisuals[activeGroup.id]!;
  const activeMobileGroup = mobileGroups.find((group) => group.id === mobileGroup);

  const megaGroupButton = (group: (typeof megaMenuGroups)[number]) => (
    <button
      key={group.id}
      type="button"
      aria-pressed={activeGroup.id === group.id}
      aria-controls="category-mega-group-panel"
      onMouseEnter={() => setActiveMegaGroup(group.id)}
      onFocus={() => setActiveMegaGroup(group.id)}
      onClick={() => setActiveMegaGroup(group.id)}
      className={cn(
        "flex min-h-12 w-full items-center justify-between gap-3 border-l-2 px-4 text-left text-[15px] font-semibold transition-colors",
        activeGroup.id === group.id
          ? "border-warm-clay bg-secondary text-warm-clay"
          : group.featured
            ? "border-warm-clay/40 bg-warm-cream text-ink hover:bg-secondary"
            : "border-transparent text-ink hover:bg-secondary",
      )}
    >
      <span>{group.title}</span>
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background text-foreground">
      <div className="hidden border-b border-border/50 bg-warm-cream/60 md:block">
        <div className="mx-auto flex h-9 max-w-[1600px] items-center justify-between px-12 text-[11px] uppercase tracking-[0.12em]">
          <div className="flex items-center gap-6">
            <a
              href={PHONE_HREF}
              data-track-event="category_phone_click"
              data-track-location="header"
              className="flex items-center gap-2 hover:text-warm-clay"
            >
              <Phone className="h-3 w-3" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noreferrer"
              data-track-event="category_whatsapp_click"
              data-track-location="header"
              className="flex items-center gap-2 hover:text-warm-clay"
            >
              <WhatsAppMark size={14} />
              WhatsApp
            </a>
            <a
              href="mailto:info@artigianiincitta.it"
              className="flex items-center gap-2 hover:text-warm-clay"
            >
              <Mail className="h-3 w-3" />
              info@artigianiincitta.it
            </a>
          </div>
          <a href="#showroom" className="flex items-center gap-2 hover:text-warm-clay">
            <MapPin className="h-3 w-3" />
            Showroom Milano · Corsico
          </a>
        </div>
      </div>

      <div className="px-5 pb-4 pt-3 md:hidden">
        <div className="grid h-11 grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3">
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls="category-mobile-menu"
            aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-secondary"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-6 w-6" />}
          </button>
          <a
            href="/"
            className="flex min-w-0 justify-center"
            aria-label="Artigiani in Città — Home"
          >
            <img src={logo} alt="Artigiani in Città" className="h-10 w-auto max-w-full" />
          </a>
          <a
            href="https://artigianiincitta.it/shop/"
            className="inline-flex h-9 items-center rounded-full border border-ink bg-ink px-3 text-[9px] font-medium uppercase tracking-[0.12em] text-warm-cream"
          >
            Shop online
          </a>
        </div>
        <form
          onSubmit={submitSearch}
          className="mt-3 grid h-12 grid-cols-[auto_minmax(0,1fr)_44px] items-center rounded-full border-2 border-ink bg-muted p-1 pl-4 shadow-sm focus-within:bg-background"
        >
          <Search className="h-5 w-5 text-ink" aria-hidden="true" />
          <label htmlFor="category-mobile-search" className="sr-only">
            Cerca prodotti
          </label>
          <input
            id="category-mobile-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="CERCA PRODOTTI"
            className="min-w-0 bg-transparent px-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink outline-none placeholder:text-ink"
          />
          <button
            type="submit"
            aria-label="Avvia ricerca"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-warm-cream"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="mx-auto hidden h-[92px] max-w-[1600px] items-center gap-8 px-12 md:flex">
        <a href="/" className="shrink-0" aria-label="Artigiani in Città — Home">
          <img src={logo} alt="Artigiani in Città" className="h-14 w-auto" />
        </a>
        <nav
          aria-label="Navigazione principale"
          className="ml-4 flex items-center gap-7 text-[11px] uppercase tracking-[0.16em]"
        >
          <div
            ref={megaRootRef}
            onMouseEnter={scheduleMegaOpen}
            onMouseLeave={scheduleMegaClose}
            className="flex h-[92px] items-center"
          >
            <button
              ref={megaTriggerRef}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="category-mega-menu"
              onClick={() => {
                clearHoverTimer();
                setMegaOpen((open) => !open);
              }}
              className="flex min-h-11 items-center gap-1.5 border-b-2 border-warm-clay font-bold uppercase tracking-[0.16em] hover:text-warm-clay"
            >
              Prodotti
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", megaOpen && "rotate-180")} />
            </button>
            <div
              id="category-mega-menu"
              className={cn(
                "absolute inset-x-0 top-full border-y border-border bg-background shadow-xl transition-all duration-200",
                megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
              )}
            >
              <div className="relative max-h-[calc(100dvh-132px)] overflow-y-auto">
                <button
                  type="button"
                  aria-label="Chiudi il megamenu"
                  onClick={() => {
                    setMegaOpen(false);
                    megaTriggerRef.current?.focus();
                  }}
                  className="absolute right-4 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-ink transition-colors hover:bg-secondary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8 px-12 py-8 normal-case tracking-normal">
                  <div className="col-span-3 border-r border-border pr-6">
                    <div className="px-4 text-eyebrow font-bold text-warm-clay">Esplora le collezioni</div>
                    <div className="mt-4 space-y-1">{orderedMegaMenuGroups.map(megaGroupButton)}</div>
                  </div>

                  <section
                    id="category-mega-group-panel"
                    aria-label={`Sottocategorie: ${activeGroup.title}`}
                    className="col-span-9 min-w-0 xl:col-span-6"
                  >
                    <div className="border-b border-border pb-5">
                      <div className="text-eyebrow font-bold text-warm-clay">Le nostre soluzioni</div>
                      <h2 className="mt-2 font-display text-4xl font-medium leading-tight text-ink">
                        {activeGroup.title}
                      </h2>
                    </div>

                    {activeGroup.entries ? (
                      <div className="mt-6 grid content-start gap-x-7 gap-y-7 md:grid-cols-2 2xl:grid-cols-3">
                        {activeGroup.entries.map((entry) => (
                          <section key={entry.href} className="min-w-0">
                            <a
                              href={entry.href}
                              onClick={() => setMegaOpen(false)}
                              className="group flex min-h-12 items-center justify-between gap-3 border-b border-ink/30 py-3 text-base font-bold leading-snug text-ink transition-colors hover:text-warm-clay"
                            >
                              <span>{entry.title}</span>
                              <ArrowRight className="h-4 w-4 shrink-0 text-warm-clay transition-transform group-hover:translate-x-1" />
                            </a>
                            {entry.items && (
                              <ul className="ml-3 border-l border-border pl-4">
                                {entry.items.map(([label, href]) => (
                                  <li key={href}>
                                    <a
                                      href={href}
                                      onClick={() => setMegaOpen(false)}
                                      className="flex min-h-11 items-center py-2 text-[15px] font-medium leading-snug text-ink transition-colors hover:text-warm-clay"
                                    >
                                      {label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </section>
                        ))}
                      </div>
                    ) : activeGroup.items.length > 0 ? (
                      <ul
                        className={cn(
                          "mt-6 grid content-start gap-x-7",
                          activeGroup.items.length > 6 ? "md:grid-cols-2 2xl:grid-cols-3" : "md:grid-cols-2",
                        )}
                      >
                        {activeGroup.items.map(([label, target]) => (
                          <li key={target}>
                            <a
                              href={activeGroup.id === "letti" ? subHref(target) : target}
                              onClick={(event) => {
                                if (activeGroup.id === "letti" && onWallBedPage) {
                                  event.preventDefault();
                                  pickSub(target);
                                } else {
                                  setMegaOpen(false);
                                }
                              }}
                              className="group flex min-h-12 items-center justify-between gap-3 border-b border-border/60 py-3 text-[15px] font-medium leading-snug text-ink transition-colors hover:text-warm-clay"
                            >
                              <span>{label}</span>
                              <ArrowRight
                                className="h-4 w-4 shrink-0 text-warm-clay transition-transform group-hover:translate-x-1"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-ink">
                        Scopri tutte le proposte disponibili in questa collezione.
                      </p>
                    )}

                    <a
                      href={activeGroup.id === "letti" ? allBedsHref : activeGroup.href}
                      onClick={(event) => {
                        setMegaOpen(false);
                        if (activeGroup.id === "letti" && onWallBedPage) {
                          event.preventDefault();
                          pickSub("tutti");
                        }
                      }}
                      className="group mt-7 inline-flex min-h-12 items-center gap-4 border-b border-warm-clay py-3 text-sm font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:text-warm-clay"
                    >
                      {activeGroup.id === "letti" ? "Tutti i letti a scomparsa" : "Esplora tutta la collezione"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </section>

                  <aside className="hidden min-w-0 self-stretch bg-warm-cream p-5 xl:col-span-3 xl:flex xl:flex-col">
                    <img
                      src={activeVisual.image}
                      alt={`${activeGroup.title} — Artigiani in Città`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="text-eyebrow mt-6 font-bold text-warm-clay">Artigiani in Città</div>
                    <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-ink">
                      {activeVisual.tagline}
                    </h3>
                    <p className="mt-4 text-[15px] font-medium leading-relaxed text-ink">
                      {activeVisual.description}
                    </p>
                    <a
                      href="#progetto"
                      onClick={() => setMegaOpen(false)}
                      className="group mt-auto inline-flex min-h-12 items-center justify-between gap-3 border-b border-warm-clay pt-6 text-left text-sm font-bold text-ink transition-colors hover:text-warm-clay"
                    >
                      Richiedi una consulenza gratuita
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                  </aside>
                </div>
              </div>
            </div>
          </div>
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-warm-clay">
              {label}
            </a>
          ))}
        </nav>
        <form
          onSubmit={submitSearch}
          className="ml-auto flex h-12 w-full max-w-[320px] items-center rounded-full border-2 border-ink bg-background px-4 focus-within:bg-warm-cream/40"
        >
          <Search className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
          <label htmlFor="category-desktop-search" className="sr-only">
            Cerca prodotti
          </label>
          <input
            id="category-desktop-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="CERCA PRODOTTI"
            className="w-full min-w-0 bg-transparent px-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink outline-none placeholder:text-ink"
          />
        </form>
        <a
          href="#progetto"
          className="shrink-0 border border-warm-clay bg-warm-clay px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-ink"
        >
          Richiedi il progetto
        </a>
      </div>

      <div
        id="category-mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-133px)] overflow-y-auto border-t border-border bg-background px-6 py-6 transition-all duration-300 md:hidden",
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none",
        )}
      >
        <nav aria-label="Navigazione mobile">
          {activeMobileGroup ? (
            <div>
              <button
                type="button"
                onClick={() => setMobileGroup(null)}
                className="group mb-6 inline-flex min-h-11 items-center gap-3 text-sm font-bold text-warm-clay"
              >
                <ArrowRight className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                Tutti i prodotti
              </button>
              <div className="text-eyebrow font-bold text-warm-clay">Le nostre soluzioni</div>
              <h2 className="mt-2 border-b border-border pb-5 font-display text-4xl font-medium text-ink">
                {activeMobileGroup.title}
              </h2>
              <a
                href={activeMobileGroup.parent[1]}
                onClick={(event) => {
                  if (activeMobileGroup.id === "letti" && onWallBedPage) {
                    event.preventDefault();
                    pickSub("tutti");
                  } else {
                    closeMenu();
                  }
                }}
                className="mt-5 flex min-h-13 items-center justify-between gap-4 bg-warm-clay px-5 text-sm font-bold text-primary-foreground"
              >
                {activeMobileGroup.parent[0]}
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
              <ul className="mt-5 grid gap-1">
                {activeMobileGroup.entries.length > 0
                  ? activeMobileGroup.entries.map((entry) => (
                      <li key={entry.href}>
                        <a
                          href={entry.href}
                          onClick={closeMenu}
                          className="flex min-h-12 items-center justify-between gap-4 border-b border-border py-2 text-base font-bold text-ink hover:text-warm-clay"
                        >
                          {entry.title}
                          <ArrowRight className="h-4 w-4 shrink-0 text-warm-clay" aria-hidden="true" />
                        </a>
                        {entry.items && (
                          <ul className="mb-3 ml-3 border-l border-border pl-4">
                            {entry.items.map(([label, href]) => (
                              <li key={href}>
                                <a
                                  href={href}
                                  onClick={closeMenu}
                                  className="flex min-h-11 items-center py-1.5 text-base font-medium text-ink hover:text-warm-clay"
                                >
                                  {label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))
                  : activeMobileGroup.items.map(([label, target]) => (
                      <li key={target}>
                        <a
                          href={activeMobileGroup.id === "letti" ? subHref(target) : target}
                          onClick={(event) => {
                            if (activeMobileGroup.id === "letti" && onWallBedPage) {
                              event.preventDefault();
                              pickSub(target);
                            } else {
                              closeMenu();
                            }
                          }}
                          className="flex min-h-12 items-center justify-between gap-4 border-b border-border py-2 text-base font-medium text-ink hover:text-warm-clay"
                        >
                          {label}
                          <ArrowRight className="h-4 w-4 shrink-0 text-warm-clay" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
              </ul>
              <a
                href="#progetto"
                onClick={closeMenu}
                className="mt-7 flex min-h-13 items-center justify-between gap-4 border border-ink px-5 text-sm font-bold text-ink"
              >
                Richiedi una consulenza gratuita
                <CalendarDays className="h-5 w-5 shrink-0 text-warm-clay" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="px-1 pb-3 text-eyebrow font-bold text-warm-clay">Esplora le collezioni</div>
              <div className="border-t border-border">
                {mobileGroups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setMobileGroup(group.id)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 border-b border-border px-1 py-3 text-left font-display text-2xl text-ink"
                  >
                    <span className="flex flex-col gap-1">
                      <span>{group.title}</span>
                      {group.featured && (
                        <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-warm-clay">
                          In evidenza
                        </span>
                      )}
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-warm-clay" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <div className="mt-6 border-t border-border">
                {[...links, ["Homepage", "/"]].map(([label, href]) => (
                  <a
                    key={`${label}-${href}`}
                    href={href}
                    onClick={closeMenu}
                    className="group flex min-h-12 items-center justify-between border-b border-border py-3 text-sm font-bold uppercase tracking-[0.12em] hover:text-warm-clay"
                  >
                    {label}
                    <ArrowRight className="h-4 w-4 text-warm-clay" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </>
          )}
        </nav>
        {!activeMobileGroup && (
          <div className="mt-6 space-y-3 pb-8">
          <a
            href={PHONE_HREF}
            onClick={closeMenu}
            className="flex min-h-12 items-center gap-3 border border-border px-5"
          >
            <Phone className="h-5 w-5 text-warm-clay" />
            {PHONE_DISPLAY}
          </a>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noreferrer"
            onClick={closeMenu}
            className="flex min-h-12 items-center gap-3 border border-border px-5"
          >
            <WhatsAppMark size={20} className="text-[#25D366]" />
            WhatsApp
          </a>
          <a
            href="#progetto"
            onClick={closeMenu}
            className="flex min-h-16 items-center justify-between rounded-full bg-warm-clay px-6 text-primary-foreground"
          >
            <span>
              <small className="block text-[10px] uppercase tracking-[0.16em] opacity-80">
                Partiamo dalla tua stanza
              </small>
              <strong className="mt-1 block text-base font-medium">Richiedi il progetto</strong>
            </span>
            <CalendarDays className="h-6 w-6" />
          </a>
          <a
            href="https://artigianiincitta.it/shop/"
            className="flex min-h-13 items-center justify-between rounded-full border border-ink/25 bg-warm-cream px-6 text-xs uppercase tracking-[0.14em]"
          >
            <span>Visita lo shop online</span>
            <ShoppingBag className="h-5 w-5" />
          </a>
          </div>
        )}
      </div>
    </header>
  );
}

export function CategoryMobileBar() {
  return (
    <nav
      aria-label="Contatti e richiesta progetto"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-ink/10 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a
        href={PHONE_HREF}
        data-track-event="category_phone_click"
        data-track-location="mobile_bar"
        className="flex h-[76px] min-w-0 flex-col items-center justify-center gap-1.5 bg-warm-clay px-1 text-[11px] font-medium text-primary-foreground"
      >
        <Phone style={{ width: 25, height: 25 }} aria-hidden="true" />
        Chiama
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noreferrer"
        data-track-event="category_whatsapp_click"
        data-track-location="mobile_bar"
        className="flex h-[76px] min-w-0 flex-col items-center justify-center gap-1.5 border-l border-ink/10 bg-[#25D366] px-1 text-[11px] font-medium text-primary-foreground"
      >
        <WhatsAppMark size={25} />
        WhatsApp
      </a>
      <a
        href="#progetto"
        className="flex h-[76px] min-w-0 flex-col items-center justify-center gap-1.5 border-l border-ink/10 bg-ink px-1 text-[11px] font-medium text-warm-cream"
      >
        <CalendarDays style={{ width: 25, height: 25 }} aria-hidden="true" />
        Progetto
      </a>
    </nav>
  );
}

/** `base` is the parent category path when the footer sits on a page without those sections. */
export function CategoryFooter({ base = "" }: { base?: string } = {}) {
  return (
    <footer className="bg-ink text-warm-cream/70">
      <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-16 md:px-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="/">
              <img src={logo} alt="Artigiani in Città" className="h-9 invert brightness-0" />
            </a>
            <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-warm-cream/60">
              Studio di trasformazione degli spazi urbani. Progettiamo e produciamo arredi
              salvaspazio su misura, con falegnameria interna a Milano.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="text-eyebrow text-warm-cream/40">Letti a scomparsa</div>
            <ul className="mt-5 space-y-3 text-sm font-light">
              <li>
                <a href={`${base}#configurazioni`} className="hover:text-warm-clay">
                  Come vuoi usare la stanza
                </a>
              </li>
              <li>
                <a href={`${base}#misure`} className="hover:text-warm-clay">
                  Misure e ingombri
                </a>
              </li>
              <li>
                <a href={`${base}#modelli`} className="hover:text-warm-clay">
                  Modelli e prezzi
                </a>
              </li>
              <li>
                <a href={`${base}#faq`} className="hover:text-warm-clay">
                  Domande frequenti
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="text-eyebrow text-warm-cream/40">Showroom e contatti</div>
            <address className="mt-5 space-y-3 text-sm font-light not-italic">
              <a
                href={DIRECTIONS_HREF}
                target="_blank"
                rel="noreferrer"
                className="block hover:text-warm-clay"
              >
                Viale Italia 10
                <br />
                20094 Corsico (MI)
              </a>
              <span className="block text-warm-cream/55">
                Lun–Sab · 9:30–12:30 / 14:00–19:30
                <br />
                Domenica chiuso
              </span>
              <a href={PHONE_HREF} className="block hover:text-warm-clay">
                {PHONE_DISPLAY}
              </a>
              <a
                href="mailto:info@artigianiincitta.it"
                className="block break-all hover:text-warm-clay"
              >
                info@artigianiincitta.it
              </a>
            </address>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-warm-cream/10 pt-7 text-xs font-light text-warm-cream/45 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Artigiani in Città · C.F. / P.iva 08929640962</span>
          <a href={PRIVACY_HREF} target="_blank" rel="noreferrer" className="hover:text-warm-clay">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
