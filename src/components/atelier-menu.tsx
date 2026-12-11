import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type RefObject } from "react";
import logo from "@/assets/logo-artigiani.svg";
import { cn } from "@/lib/utils";
import {
  megaMenuGroups,
  megaMenuNeeds,
  megaMenuVisuals,
  selectWallBedSubcategory,
  WALL_BED_PATH,
  type MegaMenuGroup,
  type MegaMenuItem,
} from "@/data/site-categories";

const norm = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const itemCount = (group: MegaMenuGroup) =>
  group.sections.reduce((total, section) => total + section.items.length, 0);

/** Real destinations of the menu: on the wall-bed page its subcategories filter the catalog in place. */
function menuLinks(onWallBedPage: boolean, close: () => void) {
  const pick = (slug: string) => {
    close();
    selectWallBedSubcategory(slug);
  };
  return {
    itemHref: (item: MegaMenuItem) =>
      item.wallBedSlug
        ? onWallBedPage
          ? "#modelli"
          : `${WALL_BED_PATH}?sottocategoria=${item.wallBedSlug}`
        : item.href,
    onItemClick: (event: MouseEvent, item: MegaMenuItem) => {
      if (item.wallBedSlug && onWallBedPage) {
        event.preventDefault();
        pick(item.wallBedSlug);
      } else close();
    },
    groupHref: (group: MegaMenuGroup) =>
      group.id === "letti" ? (onWallBedPage ? "#modelli" : WALL_BED_PATH) : group.href,
    onGroupClick: (event: MouseEvent, group: MegaMenuGroup) => {
      if (group.id === "letti" && onWallBedPage) {
        event.preventDefault();
        pick("tutti");
      } else close();
    },
  };
}

type MenuProps = {
  open: boolean;
  onClose: () => void;
  onWallBedPage: boolean;
  initialGroup: string;
};

const EYEBROW = "text-[10px] font-bold uppercase tracking-[2px] text-[#80614c]";
const UP_RIGHT = "↗";

export function AtelierDesktopPanel({
  open,
  onClose,
  onWallBedPage,
  initialGroup,
  searchRef,
}: MenuProps & { searchRef: RefObject<HTMLInputElement | null> }) {
  const [activeId, setActiveId] = useState(initialGroup);
  const [mode, setMode] = useState<"collections" | "needs">("collections");
  const [need, setNeed] = useState(-1);
  const [query, setQuery] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const links = menuLinks(onWallBedPage, onClose);

  const cancelHover = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  useEffect(() => cancelHover, []);

  const choose = (id: string) => {
    cancelHover();
    setActiveId(id);
    setMode("collections");
    setQuery("");
  };
  const showNeeds = (index = -1) => {
    cancelHover();
    setMode("needs");
    setNeed(index);
    setQuery("");
  };

  const active = megaMenuGroups.find((group) => group.id === activeId) ?? megaMenuGroups[0]!;
  const visual = megaMenuVisuals[active.id]!;
  const q = query.trim();
  const view = q ? "search" : mode === "needs" ? (need < 0 ? "needs" : "need") : "collection";

  const item = (entry: MegaMenuItem) => (
    <a
      key={entry.label}
      href={links.itemHref(entry)}
      onClick={(event) => links.onItemClick(event, entry)}
      className="group/item flex min-h-[30px] w-full items-center justify-between gap-[7px] py-[5px] text-left text-sm leading-[1.35] text-[#282521] hover:text-[#87583f]"
    >
      <span className="underline-offset-[3px] group-hover/item:underline">{entry.label}</span>
      <span
        aria-hidden="true"
        className="text-[#95654c] opacity-0 transition-opacity duration-150 group-hover/item:opacity-100 group-focus-visible/item:opacity-100"
      >
        {UP_RIGHT}
      </span>
    </a>
  );

  const resultGroups =
    view === "search" || view === "need"
      ? (view === "search"
          ? megaMenuGroups
          : megaMenuNeeds[need]!.groupIds.map((id) => megaMenuGroups.find((group) => group.id === id)!)
        )
          .map((group) => ({
            group,
            matches: group.sections
              .flatMap((section) => section.items)
              .filter((entry) => view === "need" || norm(`${group.title} ${entry.label}`).includes(norm(q))),
          }))
          .filter((result) => result.matches.length > 0)
      : [];
  const resultTotal = resultGroups.reduce((total, result) => total + result.matches.length, 0);

  const kicker =
    view === "search"
      ? "Ricerca nel catalogo"
      : view === "collection"
        ? "La nostra selezione"
        : "Parti da ciò che ti serve";
  const heading =
    view === "search"
      ? "Risultati"
      : view === "collection"
        ? active.title
        : view === "needs"
          ? "Come vuoi vivere la tua casa?"
          : megaMenuNeeds[need]!.title;
  const count =
    view === "collection" ? `${itemCount(active)} voci` : view === "needs" ? "" : `${resultTotal} voci`;

  return (
    <section
      id="category-mega-menu"
      aria-label="Esplora i prodotti"
      className={cn(
        "absolute inset-x-0 top-full max-h-[calc(100dvh-132px)] overflow-auto border-t border-[#e4ddd4] bg-background text-[15px] normal-case leading-[1.45] tracking-normal text-[#282521] shadow-[0_25px_65px_#1f19172b] transition-all duration-200 ease-out",
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-[1600px] items-center gap-6 border-b border-[#e4ddd4] px-12 pb-[19px] pt-[22px]">
        <p className={cn(EYEBROW, "hidden min-[961px]:block")}>Esplora l’arredo</p>
        <div aria-label="Modalità di navigazione" className="flex gap-[5px] rounded-[30px] bg-[#eee8df] p-1">
          {(
            [
              ["collections", "Per collezione"],
              ["needs", "Per esigenza"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => (id === "collections" ? choose(active.id) : showNeeds())}
              className={cn(
                "whitespace-nowrap rounded-[25px] px-4 py-[9px] text-[13px] hover:text-[#87583f]",
                mode === id && "bg-[#fffdf9] font-semibold shadow-[0_1px_5px_#4c362b18]",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="ml-auto flex max-w-[300px] flex-1 items-center gap-[9px] border-b border-[#a79888] px-[3px] py-[9px] text-[#776453] focus-within:border-[#95654c] focus-within:shadow-[0_1px_#95654c]">
          <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" className="shrink-0" aria-hidden="true">
            <circle cx="10" cy="10" r="6.5" />
            <path d="m15 15 5 5" />
          </svg>
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => {
              cancelHover();
              setQuery(event.target.value);
            }}
            placeholder="Cerca nel menu…"
            aria-label="Cerca nel catalogo"
            className="w-full min-w-0 border-0 bg-transparent text-sm text-[#282521] outline-none placeholder:text-[#776453]"
          />
        </label>
        <button
          type="button"
          aria-label="Chiudi menu"
          onClick={onClose}
          className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full border border-[#e4ddd4] text-2xl leading-none hover:text-[#87583f]"
        >
          ×
        </button>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-[220px_minmax(0,1fr)] items-start gap-[22px] px-12 pb-[26px] pt-[25px] min-[961px]:grid-cols-[225px_minmax(0,1fr)_205px] min-[1181px]:grid-cols-[255px_minmax(0,1fr)_245px] min-[1181px]:gap-[30px]">
        <aside className="border-r border-[#e4ddd4] pr-[17px]">
          <p className={cn(EYEBROW, "px-2 pb-[13px]")}>Le collezioni</p>
          <div>
            {megaMenuGroups.map((group, index) => {
              const pressed = group.id === active.id;
              const last = index === megaMenuGroups.length - 1;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={pressed}
                  onMouseEnter={() => {
                    if (mode !== "collections" || q) return;
                    cancelHover();
                    timer.current = setTimeout(() => choose(group.id), 260);
                  }}
                  onMouseLeave={cancelHover}
                  onClick={() => choose(group.id)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2.5 rounded-[3px] px-2 py-[11px] text-left transition-colors duration-150 hover:text-[#87583f]",
                    pressed ? "bg-[#eae0d4] text-[#653e2b] shadow-[inset_2px_0_#95654c]" : last && "text-[#9e3b2e]",
                  )}
                >
                  <span className="text-[10px] tabular-nums text-[#8f8071]">{String(index + 1).padStart(2, "0")}</span>
                  <span className={cn("flex-1 text-sm", pressed && "font-semibold")}>{group.title}</span>
                  <span aria-hidden="true" className="text-[#a18a77]">›</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section aria-label="Sottocategorie" className="min-w-0">
          <div className="mb-[19px] flex items-end justify-between gap-2.5">
            <div>
              <p className={EYEBROW}>{kicker}</p>
              <h2 className="mt-[9px] font-display text-[clamp(27px,2.7vw,39px)] font-normal leading-[1.05] tracking-[-1.3px] text-[#282521]">
                {heading}
              </h2>
            </div>
            <span className="mb-1 whitespace-nowrap text-[11px] text-[#6d6258]">{count}</span>
          </div>

          {view === "collection" && (
            <>
              <div
                className={cn(
                  "grid grid-cols-2 gap-x-6 gap-y-[19px]",
                  active.sections.length < 4 && "min-[1250px]:grid-cols-3",
                )}
              >
                {active.sections.map((section) => (
                  <section key={section.title} className="min-w-0">
                    <h3 className="mb-1.5 border-b border-[#e4ddd4] pb-[7px] font-sans text-[10px] font-bold uppercase tracking-[1.2px] text-[#80614c]">
                      {section.title}
                    </h3>
                    {section.items.map(item)}
                  </section>
                ))}
              </div>
              <a
                href={links.groupHref(active)}
                onClick={(event) => links.onGroupClick(event, active)}
                className="mt-[18px] inline-block border-b border-[#a27a61] py-2.5 text-[13px] font-semibold text-[#754d37] hover:text-[#87583f]"
              >
                Scopri tutta la collezione {UP_RIGHT}
              </a>
            </>
          )}

          {view === "needs" && (
            <div className="grid grid-cols-2 gap-3">
              {megaMenuNeeds.map((entry, index) => (
                <button
                  key={entry.title}
                  type="button"
                  onClick={() => showNeeds(index)}
                  className="rounded-[4px] border border-[#e4ddd4] bg-[#f1ece3] p-[17px] text-left hover:text-[#87583f]"
                >
                  <strong className="mb-[5px] block font-display text-xl font-normal">{entry.title}</strong>
                  <small className="text-[12px] leading-[1.35] text-[#6e6154]">
                    {entry.description} {UP_RIGHT}
                  </small>
                </button>
              ))}
            </div>
          )}

          {(view === "search" || view === "need") && (
            <div className="grid gap-3.5">
              {view === "need" && (
                <button
                  type="button"
                  onClick={() => showNeeds()}
                  className="mt-[18px] justify-self-start border-b border-[#a27a61] py-2.5 text-[13px] font-semibold text-[#754d37] hover:text-[#87583f]"
                >
                  ← Tutte le esigenze
                </button>
              )}
              {resultGroups.map(({ group, matches }) => (
                <section key={group.id} className="border-b border-[#e4ddd4] pb-2">
                  <h3 className="mb-[7px] font-display text-xl font-normal">{group.title}</h3>
                  {matches.map(item)}
                </section>
              ))}
              {resultTotal === 0 && (
                <p className="text-[#6d6258]">Nessun risultato. Prova con un’altra parola.</p>
              )}
            </div>
          )}
        </section>

        {view === "collection" && (
          <aside className="relative hidden overflow-hidden bg-[#eee5d9] px-[19px] pb-5 min-[961px]:block">
            <div className="-mx-[19px] mb-[17px] flex h-[150px] items-center justify-center overflow-hidden bg-[#e4d7c7] min-[1181px]:h-[215px]">
              <img
                src={visual.image}
                alt={`${active.title} — Artigiani in Città`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className={EYEBROW}>Design che libera spazio</p>
            <h3 className="mb-2.5 mt-3 font-display text-[28px] font-normal leading-[1.08] tracking-[-0.7px]">
              {visual.tagline}
            </h3>
            <p className="mb-3 text-[13px] text-[#65584c]">Scopri soluzioni artigianali pensate per la tua casa.</p>
            <a
              href={links.groupHref(active)}
              onClick={(event) => links.onGroupClick(event, active)}
              className="inline-block border-b border-[#9a735b] py-2 text-left text-xs font-semibold text-[#754d37] hover:text-[#87583f]"
            >
              Esplora la collezione {UP_RIGHT}
            </a>
          </aside>
        )}
      </div>

      <div className="border-t border-[#e4ddd4] bg-[#f3eee6]">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3.5 px-12 py-[13px]">
          <p className="text-[13px] text-[#685d51]">
            Non sai da dove iniziare? <strong>Progettiamo insieme il tuo spazio.</strong>
          </p>
          <a
            href="#progetto"
            onClick={onClose}
            className="whitespace-nowrap bg-[#95654c] px-[15px] py-[11px] text-[10px] uppercase tracking-[1.4px] text-white hover:bg-[#87583f]"
          >
            Richiedi il progetto　 {UP_RIGHT}
          </a>
        </div>
      </div>
    </section>
  );
}

type MobileView =
  | { v: "root"; mode: "collections" | "needs" }
  | { v: "search"; query: string; page: number }
  | { v: "need"; i: number }
  | { v: "category"; i: number }
  | { v: "group"; i: number; j: number };

const ROOT: MobileView = { v: "root", mode: "collections" };
const ROW =
  "flex min-h-[46px] w-full items-center gap-3 border-b border-[#e4ddd4] py-2 text-left text-[#282521] hover:bg-[#f2ece4]";
const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.55, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function MobileRow({
  label,
  description,
  icon,
  count,
  leaf = false,
  href,
  onClick,
  className,
}: {
  label: string;
  description?: string;
  icon?: string;
  count?: string;
  leaf?: boolean;
  href?: string;
  onClick: (event: MouseEvent) => void;
  className?: string;
}) {
  const content: ReactNode = (
    <>
      {icon && (
        <span className="grid w-[25px] flex-none place-items-center text-[#95654c]">
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 21, height: 21 }} {...STROKE}>
            <path d={icon} />
          </svg>
        </span>
      )}
      <span className="flex-1 text-[15px] font-medium leading-[1.3]">
        {label}
        {description && <small className="mt-[3px] block text-[11px] font-normal text-[#6d6258]">{description}</small>}
      </span>
      {count && <span className="text-[11px] text-[#766a5f]">{count}</span>}
      <span aria-hidden="true" className="flex-none text-xl leading-none text-[#95654c]">
        {leaf ? UP_RIGHT : "›"}
      </span>
    </>
  );
  return href ? (
    <a href={href} onClick={onClick} className={cn(ROW, className)}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cn(ROW, className)}>
      {content}
    </button>
  );
}

export function AtelierMobileMenu({ open, onClose, onWallBedPage }: MenuProps) {
  const [stack, setStack] = useState<MobileView[]>([ROOT]);
  const mainRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const state = stack[stack.length - 1]!;
  const previous = stack[stack.length - 2];
  const links = menuLinks(onWallBedPage, onClose);

  const go = (next: MobileView) => setStack((views) => [...views, next]);
  const back = () => setStack((views) => (views.length > 1 ? views.slice(0, -1) : [ROOT]));
  const patch = (next: MobileView) => setStack((views) => [...views.slice(0, -1), next]);

  useEffect(() => {
    if (open) setStack([ROOT]);
  }, [open]);

  const depth = stack.length;
  const viewKind = state.v;
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
    if (viewKind === "search") searchRef.current?.focus();
  }, [depth, viewKind]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (depth > 1) setStack((views) => views.slice(0, -1));
      else onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, depth, onClose]);

  const heading = (title: string, kicker: string, description?: string) => (
    <div className="mb-4 mt-1.5">
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[1.9px] text-[#80614c]">{kicker}</p>
      <h2 className="font-display text-[32px] font-normal leading-[1.05] tracking-[-1.2px] text-[#282521]">{title}</h2>
      {description && <p className="mt-2 text-[13px] text-[#6d6258]">{description}</p>}
    </div>
  );
  const backButton = (label: string) => (
    <button type="button" onClick={back} className="mb-2.5 flex min-h-11 items-center gap-[9px] text-[13px] text-[#78533d]">
      <span aria-hidden="true" className="text-[21px]">‹</span>
      {label}
    </button>
  );
  const searchBox = (value: string) => (
    <label className="mb-2.5 flex h-[45px] items-center gap-[9px] rounded-[4px] border border-[#d5c9bc] bg-[#fffdf9] px-3 focus-within:border-[#95654c]">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="flex-none text-[#95654c]" style={{ width: 19, height: 19 }} {...STROKE}>
        <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13m5 11.5 5 5" />
      </svg>
      <input
        ref={searchRef}
        type="search"
        value={value}
        onChange={(event) => {
          const next: MobileView = { v: "search", query: event.target.value, page: 0 };
          if (state.v === "search") patch(next);
          else go(next);
        }}
        placeholder="Cerca un prodotto…"
        aria-label="Cerca un prodotto"
        className="w-full min-w-0 border-0 bg-transparent text-sm text-[#282521] outline-none"
      />
    </label>
  );
  const categoryRow = (index: number, className?: string) => {
    const group = megaMenuGroups[index]!;
    return (
      <MobileRow
        key={group.id}
        label={group.title}
        icon={megaMenuVisuals[group.id]!.icon}
        onClick={() => go({ v: "category", i: index })}
        className={className}
      />
    );
  };
  const leafRow = (entry: MegaMenuItem, className?: string) => (
    <MobileRow
      key={entry.label}
      label={entry.label}
      leaf
      href={links.itemHref(entry)}
      onClick={(event) => links.onItemClick(event, entry)}
      className={className}
    />
  );

  let screen: ReactNode;
  if (state.v === "root") {
    screen = (
      <>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[1.9px] text-[#80614c]">Le nostre collezioni</p>
            <h2 className="font-display text-[32px] font-normal leading-[1.05] tracking-[-1.2px] text-[#282521]">Prodotti</h2>
          </div>
          <small className="pb-[3px] text-[11px] text-[#6d6258]">
            {String(megaMenuGroups.length).padStart(2, "0")} collezioni
          </small>
        </div>
        {searchBox("")}
        <div className="mb-2 flex gap-1 rounded-[5px] bg-[#f0e9df] p-[3px]">
          {(
            [
              ["collections", "Per collezione"],
              ["needs", "Per esigenza"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={state.mode === id}
              onClick={() => setStack([{ v: "root", mode: id }])}
              className={cn(
                "min-h-10 flex-1 rounded-[3px] px-[5px] py-[9px] text-center text-xs",
                state.mode === id && "bg-[#fffdf9] font-bold shadow-[0_1px_5px_#34251912]",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        {state.mode === "collections"
          ? megaMenuGroups.map((group, index) =>
              categoryRow(index, index === megaMenuGroups.length - 1 ? "text-[#925239]" : undefined),
            )
          : megaMenuNeeds.map((entry, index) => (
              <MobileRow
                key={entry.title}
                label={entry.mobileTitle}
                description={entry.mobileDescription}
                onClick={() => go({ v: "need", i: index })}
                className="min-h-[65px]"
              />
            ))}
      </>
    );
  } else if (state.v === "search") {
    const q = norm(state.query.trim());
    const matches: ReactNode[] = [];
    if (q)
      megaMenuGroups.forEach((group, index) => {
        if (norm(group.title).includes(q)) matches.push(categoryRowPlain(group, () => go({ v: "category", i: index })));
        for (const section of group.sections)
          for (const entry of section.items)
            if (norm(`${group.title} ${section.title} ${entry.label}`).includes(q))
              matches.push(
                <MobileRow
                  key={`${group.id}-${entry.label}`}
                  label={entry.label}
                  leaf
                  href={links.itemHref(entry)}
                  onClick={(event) => links.onItemClick(event, entry)}
                />,
              );
      });
    const size = 6;
    const pages = Math.ceil(matches.length / size);
    const page = Math.min(state.page, Math.max(pages - 1, 0));
    screen = (
      <>
        {backButton("Torna al menu")}
        {heading("Cerca prodotti", "Ricerca nel catalogo")}
        {searchBox(state.query)}
        <div>
          {!q ? (
            <p className="text-[11px] text-[#766a5f]">Digita il nome del prodotto che cerchi.</p>
          ) : (
            <>
              <p className="text-[11px] text-[#766a5f]">{matches.length} risultati</p>
              {matches.length === 0 && <p className="my-[15px]">Nessun risultato. Prova con un’altra parola.</p>}
              {matches.slice(page * size, (page + 1) * size)}
              {pages > 1 && (
                <div className="mt-2.5 flex items-center justify-between text-xs text-[#6d6258]">
                  <button
                    type="button"
                    disabled={page === 0}
                    onClick={() => patch({ ...state, page: page - 1 })}
                    className="min-h-11 font-bold text-[#754d37] disabled:opacity-35"
                  >
                    ‹ Precedenti
                  </button>
                  <span>
                    {page + 1} / {pages}
                  </span>
                  <button
                    type="button"
                    disabled={page === pages - 1}
                    onClick={() => patch({ ...state, page: page + 1 })}
                    className="min-h-11 font-bold text-[#754d37] disabled:opacity-35"
                  >
                    Successivi ›
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </>
    );
  } else if (state.v === "need") {
    const entry = megaMenuNeeds[state.i]!;
    screen = (
      <>
        {backButton("Tutte le esigenze")}
        {heading(entry.mobileTitle, "Per esigenza", entry.mobileDescription)}
        {entry.groupIds.map((id) => categoryRow(megaMenuGroups.findIndex((group) => group.id === id)))}
      </>
    );
  } else if (state.v === "category") {
    const group = megaMenuGroups[state.i]!;
    const visual = megaMenuVisuals[group.id]!;
    const index = state.i;
    screen = (
      <>
        {backButton(previous?.v === "need" ? "Torna alle soluzioni" : "Torna ai prodotti")}
        {heading(group.title, "La collezione", visual.tagline)}
        <a
          href={links.groupHref(group)}
          onClick={(event) => links.onGroupClick(event, group)}
          className="mb-[13px] flex min-h-12 w-full items-center justify-between rounded-[3px] border border-[#e4d7c7] bg-[#eee5d9] px-3 py-[11px] font-semibold text-[#754d37]"
        >
          Scopri tutta la collezione<span aria-hidden="true">{UP_RIGHT}</span>
        </a>
        <div>
          {group.sections.map((section, j) =>
            section.items.length === 1 ? (
              leafRow(section.items[0]!, "min-h-[54px]")
            ) : (
              <MobileRow
                key={section.title}
                label={section.title}
                count={`${section.items.length} voci`}
                onClick={() => go({ v: "group", i: index, j })}
                className="min-h-[54px]"
              />
            ),
          )}
        </div>
        <div className="relative mt-4 flex h-[130px] items-end overflow-hidden rounded-[3px] bg-[#e4d7c7]">
          <img
            src={visual.image}
            alt={`${group.title} — Artigiani in Città`}
            decoding="async"
            className="absolute h-full w-full object-cover"
          />
          <div className="relative w-full bg-linear-to-b from-transparent to-[#261b13c7] px-3.5 pb-3 pt-[30px] font-display text-[21px] text-white">
            {visual.tagline}
          </div>
        </div>
      </>
    );
  } else {
    const group = megaMenuGroups[state.i]!;
    const section = group.sections[state.j]!;
    screen = (
      <>
        {backButton(group.title)}
        {heading(section.title, group.title)}
        {section.items.map((entry) => leafRow(entry))}
      </>
    );
  }

  function categoryRowPlain(group: MegaMenuGroup, onClick: () => void) {
    return <MobileRow key={`cat-${group.id}`} label={group.title} onClick={onClick} />;
  }

  return (
    <div
      id="category-mobile-menu"
      className={cn(
        "fixed inset-0 z-[60] flex h-dvh flex-col bg-background text-[15px] leading-[1.35] text-[#282521] md:hidden",
        !open && "hidden",
      )}
    >
      <div className="flex h-[65px] flex-none items-center justify-between border-b border-[#e4ddd4] bg-background px-5">
        <a href="/" aria-label="Artigiani in Città — Home" className="max-w-[55%]">
          <img src={logo} alt="Artigiani in Città" className="h-10 w-auto max-w-full" />
        </a>
        <div className="flex items-center gap-[3px]">
          <button
            type="button"
            aria-label="Cerca prodotti"
            onClick={() => {
              if (state.v === "search") searchRef.current?.focus();
              else go({ v: "search", query: "", page: 0 });
            }}
            className="grid h-11 w-11 place-items-center"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 22, height: 22 }} {...STROKE}>
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
          </button>
          <button type="button" aria-label="Chiudi menu" onClick={onClose} className="grid h-11 w-11 place-items-center">
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 22, height: 22 }} {...STROKE}>
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>
      <nav
        ref={mainRef}
        aria-label="Prodotti"
        className="min-h-0 flex-1 overflow-auto overscroll-contain px-[22px] pb-2.5 pt-3.5"
      >
        {screen}
      </nav>
      <div className="flex-none border-t border-[#e4ddd4] bg-background px-[22px] pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5">
        <a
          href="#progetto"
          onClick={onClose}
          className="flex min-h-[46px] w-full items-center justify-between rounded-[2px] bg-[#95654c] px-[15px] py-[11px] text-xs uppercase tracking-[1.2px] text-white"
        >
          Richiedi il progetto <span aria-hidden="true">{UP_RIGHT}</span>
        </a>
        <p className="mt-1.5 text-center text-[10px] text-[#6d6258] [@media(max-height:740px)]:hidden">
          Consulenza e progettazione personalizzata
        </p>
      </div>
    </div>
  );
}
