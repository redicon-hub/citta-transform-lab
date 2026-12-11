import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, ShoppingCart, Star } from "lucide-react";
import {
  CategoryCta,
  CategoryFooter,
  CategoryHeader,
  CategoryMobileBar,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/components/category-shell";
import {
  ProductAssurances,
  ProductInquirySection,
  ProductPurchaseActions,
  ProductReviewsStrip,
} from "@/components/product-support";
import { cn } from "@/lib/utils";
import { ProductStickyContacts } from "@/components/product-sticky-contacts";
import {
  ELLINGTON_FROM,
  ELLINGTON_REGULAR_FROM,
  arms,
  cushionOptions,
  defaultEllingtonConfig,
  ellSizes,
  ellingtonBase,
  ellingtonLines,
  ellingtonTotal,
  extras,
  fabrics,
  feetAllowed,
  feetOptions,
  headboardAllowed,
  headboards,
  mattresses,
  normalizeEllington,
  peninsulaAllowed,
  peninsulas,
  pillowOptions,
  poufs,
  taacAllowed,
  type EllingtonConfig,
} from "@/data/ellington-configurator";

const LIVE_URL = "https://artigianiincitta.it/shop/divani-letto/divani-letto-con-materasso-alto/divano-letto-con-materasso-alto-modello-ellington-top-memory-h-21-cm/";
const UP = "https://artigianiincitta.it/wp-content/uploads/";
const gallery = [
  ["2005/01/divano-letto-con-materasso-alto-h-25-cm-ellington-verdegrigio-elegante.jpg", "Divano letto Ellington in tessuto grigio verde"],
  ["2005/01/Divano-letto-con-materasso-alto-H-21-cm-Ellington-con-braccioli-squadrati-matrimoniale-tessuto-sfoderabile-versione-aperto-con-lenzuola-e-coperte.jpg", "Ellington aperto, matrimoniale con lenzuola"],
  ["2005/01/divano-letto-ellington-materasso-h25-velluto-carta-da-zucchero-cuscini-fantasia.jpg", "Ellington in velluto carta da zucchero"],
  ["2005/01/divano-letto-ellington-boucle-verde-materasso-h25.jpg", "Ellington in bouclé verde bottiglia"],
  ["2005/01/divano-letto-ellington-con-nuova-testata-quadrotti.jpg", "Ellington aperto con testata Quadrotti"],
  ["2005/01/Divano-Letto-con-Materasso-alto-Ellington-Top-Memory-H-21-cm-con-penisola.jpg", "Ellington con penisola contenitore"],
  ["2018/11/divano-letto-con-super-materasso-h21-bracciolo-regular-20-cm-particolare-materasso-trapuntato-e-rete-lampolet-garantita-5-anni-1.jpg", "Dettaglio materasso trapuntato e rete Lampolet"],
  ["2005/01/Divano-Letto-con-Materasso-alto-Ellington-Top-Memory-H-21-cm-ambientato-salotto.jpg", "Ellington ambientato in salotto"],
].map(([file, alt]) => ({ src: `${UP}${file}`, alt: alt ?? "" }));
const HERO = gallery[0]?.src ?? "";

const euro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: 2, useGrouping: "always" } as unknown as Intl.NumberFormatOptions);

export const Route = createFileRoute("/shop/divani-letto/divani-letto-con-materasso-alto/divano-letto-con-materasso-alto-modello-ellington-top-memory-h-21-cm")({
  head: () => ({
    meta: [
      { title: "Divano letto Ellington con materasso alto H 21 o H 25 cm | Artigiani in Città" },
      { name: "description", content: "Configura il divano letto Ellington: misura, materasso, braccioli, rivestimento, penisola e testata, con il prezzo aggiornato a ogni scelta." },
      { property: "og:title", content: "Divano letto Ellington · Configuratore" },
      { property: "og:description", content: "Materasso alto per dormirci ogni notte. Scegli ogni dettaglio e vedi subito il prezzo." },
      { property: "og:type", content: "product" },
      { property: "og:image", content: HERO },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const [config, setConfig] = useState<EllingtonConfig>(defaultEllingtonConfig);
  const c = normalizeEllington(config);
  const set = (patch: Partial<EllingtonConfig>) => setConfig((prev) => normalizeEllington({ ...prev, ...patch }));
  const total = ellingtonTotal(c);
  const configuration = `${ellSizes.find((s) => s.id === c.size)?.label ?? "Ellington"}${ellingtonLines(c).map((line) => ` · ${line.label}`).join("")} · Totale ${euro.format(total)}`;

  return (
    <div className="bg-background pb-[calc(260px+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      <CategoryHeader categoryLabel="Divani letto" />
      <main className="pt-[133px] md:pt-[129px]">
        <Intro total={total} />
        <ProductReviewsStrip />
        <section id="configuratore" className="scroll-mt-36 border-t border-border bg-secondary/40 px-6 py-16 md:scroll-mt-40 md:px-16 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="text-eyebrow text-warm-clay">— Configuratore</div>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight md:text-6xl">Componi il tuo Ellington.</h2>
            <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-muted-foreground">
              Ogni scelta aggiorna il prezzo. Le opzioni non compatibili si disattivano da sole.
            </p>
            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
              <Steps c={c} set={set} />
              <Summary c={c} total={total} />
            </div>
          </div>
        </section>
        <Details />
        <ProductInquirySection productName="il divano letto Ellington" configuration={configuration} />
      </main>
      <div className="fixed inset-x-0 bottom-[calc(76px+env(safe-area-inset-bottom))] z-30 space-y-2 border-t border-border bg-background/95 px-5 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Totale configurazione</div>
          <div className="text-lg font-medium">{euro.format(total)}</div>
        </div>
        <a href="#riepilogo" className="rounded-full bg-ink px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.1em] text-warm-cream">Riepilogo</a>
        </div>
        <ProductStickyContacts message={`Ciao, ho un dubbio sul divano Ellington. ${configuration}`} />
      </div>
      <CategoryFooter />
      <CategoryMobileBar />
    </div>
  );
}

function Intro({ total }: { total: number }) {
  const [active, setActive] = useState(0);
  const img = gallery[active] ?? gallery[0];
  return (
    <section className="px-6 pb-16 pt-6 md:px-16 md:pb-24 md:pt-10">
      <nav aria-label="Percorso" className="mx-auto mb-6 max-w-[1400px] text-xs text-muted-foreground">
        <a href="/" className="hover:text-ink">Home</a> / <a href="/milano/divani-letto/" className="hover:text-ink">Divani letto</a> / <span className="text-ink">Ellington</span>
      </nav>
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
            {img && <img src={img.src} alt={img.alt} className="h-full w-full object-cover" fetchPriority="high" />}
            <span className="absolute left-4 top-4 bg-warm-clay px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white">In offerta</span>
            <button
              type="button"
              onClick={() => setActive((active - 1 + gallery.length) % gallery.length)}
              aria-label="Foto precedente"
              title="Foto precedente"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-cream/60 bg-ink/75 text-warm-cream shadow-md backdrop-blur transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-clay focus-visible:ring-offset-2"
            >
              <ChevronLeft className="h-7 w-7" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActive((active + 1) % gallery.length)}
              aria-label="Foto successiva"
              title="Foto successiva"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-warm-cream/60 bg-ink/75 text-warm-cream shadow-md backdrop-blur transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-clay focus-visible:ring-offset-2"
            >
              <ChevronRight className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {gallery.map((g, i) => (
              <button key={g.src} type="button" onClick={() => setActive(i)} aria-label={`Foto ${i + 1}`}
                className={cn("aspect-square overflow-hidden border-2", i === active ? "border-ink" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="lg:pt-4">
          <div className="text-eyebrow text-muted-foreground">Divano letto · uso quotidiano</div>
          <h1 className="mt-4 font-display text-5xl font-extralight leading-[1.02] md:text-7xl">Ellington</h1>
          <p className="mt-2 font-display text-xl font-light text-muted-foreground">Materasso alto H 21 o H 25 cm, come un vero letto.</p>
          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="flex text-warm-clay">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
            5,0 · 1 recensione
          </div>
          <div className="mt-8 border-y border-border py-6">
            <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground">A partire da</div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-4xl font-light">{euro.format(ELLINGTON_FROM)}</span>
              <span className="text-sm text-muted-foreground line-through">{euro.format(ELLINGTON_REGULAR_FROM)}</span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">IVA inclusa · rate a tasso zero da 400 € · la tua configurazione: <strong className="font-medium text-ink">{euro.format(total)}</strong></div>
          </div>
          <p className="mt-6 text-base font-light leading-relaxed text-muted-foreground">
            Grazie al materasso alto 21 o 25 cm, Ellington offre il supporto giusto per dormire bene ogni notte. Si apre in pochi secondi con il meccanismo Lampolet, senza togliere i cuscini, ed è completamente sfoderabile.
          </p>
          <ProductPurchaseActions productName="il divano letto Ellington" liveUrl={LIVE_URL} />
          <ProductAssurances />
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, hint, children }: { n: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4">
        <span className="font-display text-2xl font-extralight text-warm-clay">{String(n).padStart(2, "0")}</span>
        <div>
          <h3 className="text-sm font-medium uppercase tracking-[0.12em]">{title}</h3>
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function Choice({ selected, disabled, onClick, title, sub, price, priceText }: { selected: boolean; disabled?: boolean; onClick: () => void; title: string; sub?: string; price?: number; priceText?: string }) {
  return (
    <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick}
      className={cn("relative flex min-h-16 flex-col items-start justify-center border bg-background px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-35",
        selected ? "border-ink ring-1 ring-ink" : "border-border hover:border-ink/50")}>
      {selected && <Check className="absolute right-3 top-3 h-4 w-4 text-warm-clay" />}
      <span className="pr-6 text-sm font-medium">{title}</span>
      {sub && <span className="mt-0.5 text-xs text-muted-foreground">{sub}</span>}
      {priceText ? <span className="mt-1 text-xs text-warm-clay">{priceText}</span>
        : price !== undefined && <span className="mt-1 text-xs text-warm-clay">{price > 0 ? `+ ${euro.format(price)}` : "Incluso"}</span>}
    </button>
  );
}

const grid = "grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3";
const HEAD_COL: Record<string, 0 | 1 | 2> = { "140": 0, "160": 1, "180": 2 };

function Steps({ c, set }: { c: EllingtonConfig; set: (p: Partial<EllingtonConfig>) => void }) {
  const base = ellingtonBase(c);
  const headCol = HEAD_COL[c.size] ?? 0;
  return (
    <div className="space-y-10">
      <Step n={1} title="Misura">
        <div className={grid}>
          {ellSizes.map((s) => <Choice key={s.id} selected={c.size === s.id} onClick={() => set({ size: s.id })} title={s.label} sub={s.sub} priceText={euro.format(s.price)} />)}
        </div>
      </Step>
      <Step n={2} title="Materasso" hint="Il Taac H 25 è per 3 posti, 3 posti maxi e 4 posti, e non va con la rete a doghe.">
        <div className={grid}>
          {mattresses.map((m) => <Choice key={m.id} disabled={m.id === "taac" && !taacAllowed(c.size)} selected={c.mattress === m.id} onClick={() => set({ mattress: m.id })} title={m.label} sub={m.sub} price={m.price} />)}
        </div>
      </Step>
      <Step n={3} title="Bracciolo">
        <div className="flex flex-wrap gap-2">
          {arms.map((a) => <Pill key={a.id} selected={c.arm === a.id} onClick={() => set({ arm: a.id })}>{a.label} {a.cm} cm{a.price > 0 ? ` · + ${euro.format(a.price)}` : ""}</Pill>)}
        </div>
      </Step>
      <Step n={4} title="Rivestimento" hint="La maggiorazione si calcola sul prezzo della misura scelta.">
        <div className={grid}>
          {fabrics.map((f) => <Choice key={f.id} selected={c.fabric === f.id} onClick={() => set({ fabric: f.id })} title={f.label} sub={f.pct ? `+${f.pct}%` : undefined} price={(base * f.pct) / 100} />)}
        </div>
      </Step>
      <Step n={5} title="Penisola contenitore" hint={peninsulaAllowed(c.size) ? "Reversibile, senza bracciolo, 80 × 150 cm." : "Non disponibile per le poltrone letto."}>
        <div className={grid}>
          {peninsulas.map((p) => <Choice key={p.id} disabled={p.id !== "none" && !peninsulaAllowed(c.size)} selected={c.peninsula === p.id} onClick={() => set({ peninsula: p.id })} title={p.label} price={p.price} />)}
        </div>
      </Step>
      <Step n={6} title="Testata" hint={headboardAllowed(c.size) ? "Prezzi per la larghezza scelta, in tessuto cat. A." : "Disponibile per 3 posti, 3 posti maxi e 4 posti."}>
        <div className={grid}>
          {headboards.map((h) => <Choice key={h.id} disabled={h.id !== "none" && !headboardAllowed(c.size)} selected={c.headboard === h.id} onClick={() => set({ headboard: h.id })} title={h.label} price={h.prices[headCol]} />)}
        </div>
      </Step>
      <Step n={7} title="Piedini" hint="Cromati e wengè solo con braccioli da 14 cm in su.">
        <div className={grid}>
          {feetOptions.map((f) => <Choice key={f.id} disabled={f.id !== "standard" && !feetAllowed(c.arm)} selected={c.feet === f.id} onClick={() => set({ feet: f.id })} title={f.label} price={f.price} />)}
        </div>
      </Step>
      <Step n={8} title="Pouf, cuscini e guanciali">
        <Row label="Pouf">{poufs.map((p) => <Pill key={p.id} selected={c.pouf === p.id} onClick={() => set({ pouf: p.id })}>{p.label}{p.price ? ` · + ${euro.format(p.price)}` : ""}</Pill>)}</Row>
        <Row label="Cuscini arredo">{cushionOptions.map((p) => <Pill key={p.id} selected={c.cushions === p.id} onClick={() => set({ cushions: p.id })}>{p.label}{p.price ? ` · + ${euro.format(p.price)}` : ""}</Pill>)}</Row>
        <Row label="Guanciali memory per dormire">{pillowOptions.map((p) => <Pill key={p.id} selected={c.pillows === p.id} onClick={() => set({ pillows: p.id })}>{p.label}{p.price ? ` · + ${euro.format(p.price)}` : ""}</Pill>)}</Row>
      </Step>
      <Step n={9} title="Optional">
        <div className={grid}>
          <Choice selected={c.slats} disabled={c.mattress === "taac"} onClick={() => set({ slats: !c.slats })} title="Rete a doghe in legno" sub="Solo con materasso H 21" price={extras.slats} />
          <Choice selected={c.roller} onClick={() => set({ roller: !c.roller })} title="Kit Roller System" sub="Si sposta su ruote" price={extras.roller} />
          <Choice selected={c.rigidSeat} onClick={() => set({ rigidSeat: !c.rigidSeat })} title="Seduta rigida" price={extras.rigidSeat} />
          <Choice selected={c.fireproof} onClick={() => set({ fireproof: !c.fireproof })} title="Imbottitura ignifuga" price={extras.fireproof} />
          <Choice selected={c.twoTone} onClick={() => set({ twoTone: !c.twoTone })} title="Rivestimento bicolore" sub={`+${extras.twoTonePct}%`} price={(base * extras.twoTonePct) / 100} />
          <Choice selected={c.headrests > 0} onClick={() => set({ headrests: c.headrests === 0 ? 1 : c.headrests === 1 ? 2 : 0 })} title={c.headrests === 2 ? "2 poggiatesta" : "Poggiatesta"} sub="Tocca di nuovo per averne 2" price={extras.headrest * Math.max(1, c.headrests)} />
        </div>
      </Step>
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <div className="mb-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">{label}</div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Pill({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      className={cn("rounded-full border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.06em] transition-colors",
        selected ? "border-ink bg-ink text-warm-cream" : "border-border bg-background hover:border-ink")}>
      {children}
    </button>
  );
}

function Summary({ c, total }: { c: EllingtonConfig; total: number }) {
  const lines = ellingtonLines(c);
  const size = ellSizes.find((s) => s.id === c.size);
  const text = `Ciao, vorrei informazioni sul divano letto Ellington: ${size?.label ?? ""}${lines.map((l) => `, ${l.label}`).join("")}. Totale ${euro.format(total)}.`;
  return (
    <aside id="riepilogo" className="scroll-mt-40 lg:sticky lg:top-40 lg:self-start">
      <div className="border border-border bg-background p-6 lg:flex lg:max-h-[calc(100dvh-176px)] lg:flex-col">
        <div className="text-eyebrow text-muted-foreground">Il tuo Ellington</div>
        <dl className="mt-4 space-y-2 text-sm lg:min-h-0 lg:overflow-y-auto">
          <div className="flex justify-between gap-4"><dt>{size?.label ?? "Ellington"}</dt><dd>{euro.format(ellingtonBase(c))}</dd></div>
          {lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-4"><dt className="min-w-0">{l.label}</dt><dd className="shrink-0">+ {euro.format(l.price)}</dd></div>
          ))}
        </dl>
        <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
          <span className="text-xs uppercase tracking-[0.14em]">Totale</span>
          <span data-testid="ellington-total" className="text-3xl font-light">{euro.format(total)}</span>
        </div>
        <p className="mt-1 text-right text-[11px] text-muted-foreground">IVA inclusa</p>
        <div className="mt-6 flex shrink-0 flex-col gap-4">
          <CategoryCta href={`${LIVE_URL}#configuratore`} tone="dark" track="product_add_to_cart"><span className="inline-flex items-center justify-center gap-2"><ShoppingCart className="size-5 shrink-0" aria-hidden="true" />Aggiungi al carrello</span></CategoryCta>
          <CategoryCta href={`${WHATSAPP_HREF}?text=${encodeURIComponent(text)}`} tone="outline">Invia questa configurazione</CategoryCta>
          <ProductStickyContacts message={text} />
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          Vuoi provarlo prima? Chiama il <a href={PHONE_HREF} className="underline underline-offset-2">{PHONE_DISPLAY}</a> e fissa una visita in showroom.
        </p>
      </div>
    </aside>
  );
}

function Details() {
  const specs = [
    ["Meccanismo", "Nisi Lampolet a ribalta, senza togliere i cuscini"],
    ["Materasso", "H 21 cm o H 25 cm, uso quotidiano"],
    ["Rete", "Elettrosaldata di serie, a doghe su richiesta"],
    ["Profondità rete", "195 cm con H 21 · 190 cm con H 25"],
    ["Ingombro", "P 95 × H 96 cm"],
    ["Rivestimento", "Sfoderabile, tessuti idrorepellenti o pelle"],
  ];
  return (
    <section className="px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="text-eyebrow text-muted-foreground">— Scheda tecnica</div>
          <h2 className="mt-3 font-display text-4xl font-light leading-tight">Un divano di giorno, un letto vero di notte.</h2>
        </div>
        <dl className="grid gap-x-10 md:col-span-8 md:grid-cols-2">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b border-border py-4 text-sm">
              <dt className="text-muted-foreground">{k}</dt><dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
