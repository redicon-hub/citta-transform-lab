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
  ROMA_BASE_PRICE,
  ROMA_REGULAR_PRICE,
  defaultRomaConfig,
  finishes,
  libraries,
  normalizeRomaConfig,
  romaLines,
  romaTotal,
  sizes,
  sofas,
  type RomaConfig,
} from "@/data/roma-configurator";

const LIVE_URL = "https://artigianiincitta.it/shop/letti-a-scomparsa/letto-a-scomparsa-roma-componibile-su-misura/";
const UP = "https://artigianiincitta.it/wp-content/uploads/2005/11/";
const gallery = [
  ["letto-a-scomparsa-con-divano-contenitore-materasso-memory-librerie-armadio-noce-scuro-roma.jpg", "Letto a scomparsa Roma chiuso con divano contenitore beige, librerie e armadio noce scuro"],
  ["letto-a-scomparsa-aperto-noce-scuro-matrimoniale-con-divano-contenitore-memory-su-misura-roma.jpg", "Letto a scomparsa Roma aperto in finitura noce scuro"],
  ["letto-scomparsa-roma-francese-divano-penisola-verde.jpg", "Roma francese con divano verde e librerie laterali"],
  ["letto-a-scomparsa-roma-ardesia-con-divano-teknofibra-per-gatti-color-arancio-e-armadi-su-misura.jpg", "Roma in finitura ardesia con divano arancio"],
  ["letto-scomparsa-roma-divano-christian-verde.jpg", "Roma con divano Christian verde e boiserie rovere miele"],
  ["letto-a-scomparsa-roma-con-divano-verde-bottiglia-e-mobile-rovere-naturale.jpg", "Roma in rovere naturale con divano verde bottiglia"],
].map(([file, alt]) => ({ src: `${UP}${file}`, alt: alt ?? "" }));
const HERO = gallery[0]?.src ?? "";

const euro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", minimumFractionDigits: 2, useGrouping: "always" } as unknown as Intl.NumberFormatOptions);

export const Route = createFileRoute("/shop/letti-a-scomparsa/letto-a-scomparsa-roma-componibile-su-misura")({
  head: () => ({
    meta: [
      { title: "Letto a scomparsa Roma componibile su misura | Artigiani in Città" },
      { name: "description", content: "Configura il letto a scomparsa Roma: misura, meccanismo, finiture, divano, librerie e armadi, con il prezzo aggiornato a ogni scelta." },
      { property: "og:title", content: "Letto a scomparsa Roma · Configuratore" },
      { property: "og:description", content: "Componibile e su misura: scegli ogni dettaglio e vedi subito il prezzo." },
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
  const [config, setConfig] = useState<RomaConfig>(defaultRomaConfig);
  const c = normalizeRomaConfig(config);
  const set = (patch: Partial<RomaConfig>) => setConfig((prev) => normalizeRomaConfig({ ...prev, ...patch }));
  const total = romaTotal(c);
  const configuration = `${sizes.find((s) => s.id === c.size)?.label ?? "Letto Roma"} · Finitura ${c.finish} · Totale ${euro.format(total)}`;

  return (
    <div className="bg-background pb-[calc(260px+env(safe-area-inset-bottom))] text-foreground md:pb-0">
      <CategoryHeader categoryLabel="Letti a scomparsa" />
      <main className="pt-[133px] md:pt-[129px]">
        <Intro total={total} />
        <div className="[&_figcaption]:text-sm [&_p]:text-sm [&_a_span]:whitespace-normal [&_a_span]:text-sm [&_a_span]:leading-relaxed">
          <ProductReviewsStrip />
        </div>
        <section id="configuratore" className="scroll-mt-36 border-t border-border bg-secondary/40 px-6 py-16 md:scroll-mt-40 md:px-16 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="text-eyebrow text-warm-clay">— Configuratore</div>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight md:text-6xl">Componi il tuo Roma.</h2>
            <p className="mt-4 max-w-xl text-base font-normal leading-relaxed text-muted-foreground">
              Ogni scelta aggiorna il prezzo. Le opzioni non compatibili si disattivano da sole.
            </p>
            <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
              <Steps c={c} set={set} />
              <Summary c={c} total={total} />
            </div>
          </div>
        </section>
        <Details />
        <div className="[&_label]:text-sm [&_label]:font-medium [&_p]:text-base [&_p]:font-normal [&_button]:text-sm [&_button]:font-semibold">
          <ProductInquirySection productName="il letto a scomparsa Roma" configuration={configuration} />
        </div>
      </main>
      <div className="fixed inset-x-0 bottom-[calc(76px+env(safe-area-inset-bottom))] z-30 space-y-2 border-t border-border bg-background/95 px-5 py-3 backdrop-blur md:hidden">
        <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">Totale configurazione</div>
          <div className="text-lg font-medium">{euro.format(total)}</div>
        </div>
        <a href="#riepilogo" className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold uppercase tracking-[0.04em] text-warm-cream">Riepilogo</a>
        </div>
        <ProductStickyContacts message={`Ciao, ho un dubbio sul letto Roma. ${configuration}`} />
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
      <nav aria-label="Percorso" className="mx-auto mb-6 max-w-[1400px] text-sm text-muted-foreground">
        <a href="/" className="hover:text-ink">Home</a> / <a href="/milano/letti-a-scomparsa/" className="hover:text-ink">Letti a scomparsa</a> / <span className="text-ink">Roma</span>
      </nav>
      <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
            {img && <img src={img.src} alt={img.alt} className="h-full w-full object-cover" fetchPriority="high" />}
            <span className="absolute left-4 top-4 bg-warm-clay px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-white">In offerta</span>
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
          <div className="mt-3 grid grid-cols-6 gap-2">
            {gallery.map((g, i) => (
              <button key={g.src} type="button" onClick={() => setActive(i)} aria-label={`Foto ${i + 1}`}
                className={cn("aspect-square overflow-hidden border-2", i === active ? "border-ink" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={g.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="lg:pt-4">
          <div className="text-eyebrow text-muted-foreground">Letto a scomparsa verticale · su misura</div>
          <h1 className="mt-4 font-display text-5xl font-extralight leading-[1.02] md:text-7xl">Roma</h1>
          <p className="mt-2 font-display text-xl font-light text-muted-foreground">Componibile, con divano, librerie e armadi.</p>
          <div className="mt-5 flex items-center gap-2 text-base">
            <span className="flex text-warm-clay">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
            5,0 · 2 recensioni
          </div>
          <div className="mt-8 border-y border-border py-6">
            <div className="text-sm font-semibold uppercase tracking-[0.06em] text-muted-foreground">A partire da</div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-4xl font-light">{euro.format(ROMA_BASE_PRICE)}</span>
              <span className="text-sm text-muted-foreground line-through">{euro.format(ROMA_REGULAR_PRICE)}</span>
            </div>
            <div className="mt-2 text-sm leading-relaxed text-muted-foreground">IVA inclusa · rate a tasso zero da 400 € · la tua configurazione: <strong className="font-medium text-ink">{euro.format(total)}</strong></div>
          </div>
          <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">
            Il letto a scomparsa Roma è la soluzione pratica e completa di ogni comfort che rivoluzionerà il tuo modo di vivere la casa. È componibile, personalizzabile e realizzabile su misura.
          </p>
          <div className="[&_a]:text-sm [&_a]:tracking-normal [&_a]:whitespace-normal [&_a]:text-center">
            <ProductPurchaseActions productName="il letto a scomparsa Roma" liveUrl={LIVE_URL} />
          </div>
          <div className="[&_li]:text-sm [&_strong]:font-bold [&_a]:text-sm [&_a]:tracking-normal [&_h2]:font-semibold">
            <ProductAssurances />
          </div>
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
        <span className="font-display text-3xl font-medium text-warm-clay">{String(n).padStart(2, "0")}</span>
        <div>
          <h3 className="text-lg font-bold uppercase tracking-[0.04em]">{title}</h3>
          {hint && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{hint}</p>}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function Choice({ selected, disabled, onClick, title, sub, price }: { selected: boolean; disabled?: boolean; onClick: () => void; title: string; sub?: string; price?: number }) {
  return (
    <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick}
      className={cn("relative flex min-h-24 flex-col items-start justify-center border bg-background px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-35",
        selected ? "border-ink bg-ink text-warm-cream ring-1 ring-ink" : "border-border hover:border-ink/50")}>
      {selected && <Check className="absolute right-3 top-3 h-4 w-4 text-warm-cream" />}
      <span className="pr-6 text-base font-bold leading-snug">{title}</span>
      {sub && <span className={cn("mt-1 text-sm leading-relaxed", selected ? "font-medium text-warm-cream" : "text-muted-foreground")}>{sub}</span>}
      {price !== undefined && <span className={cn("mt-2 text-sm font-medium", selected ? "text-warm-cream" : "text-warm-clay")}>{price > 0 ? `+ ${euro.format(price)}` : "Incluso"}</span>}
    </button>
  );
}

const grid = "grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3";

function Steps({ c, set }: { c: RomaConfig; set: (p: Partial<RomaConfig>) => void }) {
  const low = c.height === "210";
  const sofaSize = c.size === "180";
  return (
    <div className="space-y-10">
      <Step n={1} title="Misura del letto">
        <div className={grid}>
          {sizes.map((s) => <Choice key={s.id} selected={c.size === s.id} onClick={() => set({ size: s.id })} title={s.label} sub={s.width} price={s.price} />)}
        </div>
      </Step>
      <Step n={2} title="Meccanismo" hint="Il motore è disponibile solo con rete da 140 o 160 cm.">
        <div className={grid}>
          <Choice selected={!c.motor} onClick={() => set({ motor: false })} title="Manuale" sub="Apertura assistita a pistoni" price={0} />
          <Choice selected={c.motor} disabled={c.size !== "140" && c.size !== "160"} onClick={() => set({ motor: true })} title="Motorizzato" sub="Apertura con telecomando" price={1037} />
        </div>
      </Step>
      <Step n={3} title="Altezza e profondità">
        <div className={grid}>
          <Choice selected={low} onClick={() => set({ height: "210" })} title="H 210,5 cm" sub="Senza divano né cassettoni" price={0} />
          <Choice selected={!low} onClick={() => set({ height: "236" })} title="H 236,8 cm" sub="Con divano, fascia o cassettoni" price={0} />
        </div>
        <div className={cn(grid, "mt-2")}>
          <Choice selected={!c.deep} onClick={() => set({ deep: false })} title="P 33 cm" sub="217 cm da aperto" price={0} />
          <Choice selected={c.deep} onClick={() => set({ deep: true })} title="P 44,6 cm" sub="Porta guanciali e mensola · 228 cm aperto" price={c.motor ? 855.22 : 416.02} />
        </div>
      </Step>
      <Step n={4} title="Finiture" hint={`Composizione: ${c.finish} · Schienale: ${c.backFinish}`}>
        <Swatches label="Composizione" value={c.finish} onPick={(finish) => set({ finish })} />
        <div className="mt-5"><Swatches label="Schienale letto (+141,52 € se non bianco)" value={c.backFinish} onPick={(backFinish) => set({ backFinish })} /></div>
      </Step>
      <Step n={5} title="Divano" hint={low ? "Scegli l'altezza 236,8 cm per aggiungere il divano." : sofaSize ? "Prezzi per letto king size." : undefined}>
        <div className={grid}>
          {sofas.map((s) => <Choice key={s.id} disabled={low && s.id !== "none"} selected={c.sofa === s.id} onClick={() => set({ sofa: s.id })} title={s.label} price={sofaSize ? s.king : s.price} />)}
        </div>
        {c.sofa !== "none" && (
          <div className={cn(grid, "mt-2")}>
            <Choice selected={!c.leather} onClick={() => set({ leather: false })} title="Rivestimento tessuto" price={0} />
            <Choice selected={c.leather} onClick={() => set({ leather: true })} title="Pelle o tessuto Sirtori" price={793} />
            <Choice selected={c.wheels} onClick={() => set({ wheels: !c.wheels })} title="Ruote per spostarlo" price={73.2} />
          </div>
        )}
      </Step>
      <Step n={6} title="Librerie laterali" hint="Prezzi per l'altezza e la profondità scelte.">
        {(["libraryLeft", "libraryRight"] as const).map((k) => (
          <div key={k} className="mb-3">
            <div className="mb-2 text-sm font-semibold uppercase tracking-[0.04em] text-foreground">{k === "libraryLeft" ? "Sinistra" : "Destra"}</div>
            <div className="flex flex-wrap gap-2">
              {libraries.map((l) => <Pill key={l.id} selected={c[k] === l.id} onClick={() => set({ [k]: l.id })}>{l.label}</Pill>)}
            </div>
          </div>
        ))}
      </Step>
      <Step n={7} title="Armadi P 60">
        {(["wardrobeLeft", "wardrobeRight"] as const).map((k) => (
          <div key={k} className="mb-3">
            <div className="mb-2 text-sm font-semibold uppercase tracking-[0.04em] text-foreground">{k === "wardrobeLeft" ? "Sinistra" : "Destra"}</div>
            <div className="flex flex-wrap gap-2">
              {([["none", "Nessuno"], ["w50", "L 50 cm"], ["w100", "L 100 cm"]] as const).map(([id, label]) => <Pill key={id} selected={c[k] === id} onClick={() => set({ [k]: id })}>{label}</Pill>)}
            </div>
          </div>
        ))}
      </Step>
      <Step n={8} title="Comfort e accessori">
        <div className={grid}>
          <Choice selected={c.mattress === "none"} onClick={() => set({ mattress: "none" })} title="Senza materasso" price={0} />
          <Choice selected={c.mattress === "spring"} onClick={() => set({ mattress: "spring" })} title="Materasso a molle" sub="H 18 ortopedico" price={romaLines({ ...c, mattress: "spring" }).find((l) => l.label.startsWith("Materasso"))?.price ?? 0} />
          <Choice selected={c.mattress === "memory"} onClick={() => set({ mattress: "memory" })} title="Materasso memory" sub="H 18 sfoderabile" price={romaLines({ ...c, mattress: "memory" }).find((l) => l.label.startsWith("Materasso"))?.price ?? 0} />
          <Choice selected={c.led} onClick={() => set({ led: !c.led })} title="Luci LED interne" price={464.82} />
          <Choice selected={c.splitNet} onClick={() => set({ splitNet: !c.splitNet })} title="Rete sdoppiabile" sub="Per passaggi stretti" price={444.08} />
          <Choice selected={c.anchorInside} onClick={() => set({ anchorInside: !c.anchorInside })} title="Ancoraggio interno" sub="Se il muro non lo consente" price={218.38} />
          <Choice disabled={low} selected={c.base === "band"} onClick={() => set({ base: c.base === "band" ? "none" : "band" })} title="Fascia di chiusura" price={169.58} />
          <Choice disabled={low} selected={c.base === "drawers"} onClick={() => set({ base: c.base === "drawers" ? "none" : "drawers" })} title="Cassettoni contenitore" price={436.76} />
        </div>
      </Step>
    </div>
  );
}

function Pill({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick}
      className={cn("rounded-full border px-4 py-3 text-sm font-semibold uppercase tracking-[0.04em] transition-colors",
        selected ? "border-ink bg-ink text-warm-cream" : "border-border bg-background hover:border-ink")}>
      {children}
    </button>
  );
}

function Swatches({ label, value, onPick }: { label: string; value: string; onPick: (v: string) => void }) {
  return (
    <div>
      <div className="mb-2 text-sm font-semibold uppercase tracking-[0.04em] text-foreground">{label}</div>
      <div className="flex flex-wrap gap-3">
        {finishes.map((f) => (
          <button key={f.name} type="button" title={f.name} aria-label={f.name} aria-pressed={value === f.name} onClick={() => onPick(f.name)}
            className={cn("h-11 w-11 rounded-full border border-border ring-offset-2 ring-offset-secondary transition", value === f.name ? "ring-2 ring-ink" : "hover:scale-105")}
            style={{ backgroundColor: f.color }} />
        ))}
      </div>
    </div>
  );
}

function Summary({ c, total }: { c: RomaConfig; total: number }) {
  const lines = romaLines(c);
  const text = `Ciao, vorrei informazioni sul letto a scomparsa Roma: ${sizes.find((s) => s.id === c.size)?.label}, finitura ${c.finish}${lines.map((l) => `, ${l.label}`).join("")}. Totale ${euro.format(total)}.`;
  return (
    <aside id="riepilogo" className="scroll-mt-40 lg:sticky lg:top-40 lg:self-start">
      <div className="border border-border bg-background p-6 lg:flex lg:max-h-[calc(100dvh-176px)] lg:flex-col">
        <div className="text-lg font-bold">Il tuo Roma</div>
        <dl className="mt-4 space-y-3 text-base leading-relaxed lg:min-h-0 lg:overflow-y-auto">
          <div className="flex justify-between gap-4"><dt>Mobile letto Roma</dt><dd>{euro.format(ROMA_BASE_PRICE)}</dd></div>
          <div className="flex justify-between gap-4 text-muted-foreground"><dt>Finitura {c.finish}</dt><dd>Inclusa</dd></div>
          {lines.map((l) => (
            <div key={l.label} className="flex justify-between gap-4"><dt className="min-w-0">{l.label}</dt><dd className="shrink-0">+ {euro.format(l.price)}</dd></div>
          ))}
        </dl>
        <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
          <span className="text-sm font-semibold uppercase tracking-[0.06em]">Totale</span>
          <span className="text-3xl font-light">{euro.format(total)}</span>
        </div>
        <p className="mt-2 text-right text-sm text-muted-foreground">IVA inclusa</p>
        <div className="mt-6 flex shrink-0 flex-col gap-4 [&>a]:text-sm [&>a]:tracking-normal [&>a]:whitespace-normal [&>a]:text-center">
          <CategoryCta href={`${LIVE_URL}#configuratore`} tone="dark" track="product_add_to_cart"><span className="inline-flex items-center justify-center gap-2"><ShoppingCart className="size-5 shrink-0" aria-hidden="true" />Aggiungi al carrello</span></CategoryCta>
          <CategoryCta href={`${WHATSAPP_HREF}?text=${encodeURIComponent(text)}`} tone="outline">Invia questa configurazione</CategoryCta>
          <ProductStickyContacts message={text} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Hai dubbi sulle misure? Chiama il <a href={PHONE_HREF} className="underline underline-offset-2">{PHONE_DISPLAY}</a>: un artigiano verifica la parete con te.
        </p>
      </div>
    </aside>
  );
}

function Details() {
  const specs = [
    ["Apertura", "Verticale, assistita a pistoni o motorizzata"],
    ["Ingombro chiuso", "P 33 cm o 44,6 cm"],
    ["Ingombro aperto", "P 217 cm o 228 cm"],
    ["Altezze", "210,5 cm o 236,8 cm"],
    ["Rete", "Ortopedica a doghe in legno"],
    ["Finiture", "10 nobilitati, schienale abbinabile"],
  ];
  return (
    <section className="px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="text-eyebrow text-muted-foreground">— Scheda tecnica</div>
          <h2 className="mt-3 font-display text-4xl font-light leading-tight">Fatto per durare, misurato sulla tua parete.</h2>
        </div>
        <dl className="grid gap-x-10 md:col-span-8 md:grid-cols-2">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-6 border-b border-border py-4 text-base leading-relaxed">
              <dt className="font-semibold">{k}</dt><dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
