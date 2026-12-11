import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Globe2,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import {
  CategoryCta,
  PHONE_DISPLAY,
  PHONE_HREF,
  PRIVACY_HREF,
  WHATSAPP_HREF,
  WhatsAppMark,
} from "@/components/category-shell";

const CONDITIONS_HREF = "https://artigianiincitta.it/condizioni-generali-di-vendita-on-line/";
const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Artigiani+in+Citt%C3%A0+Milano+recensioni";

export function ProductPurchaseActions({
  productName,
  liveUrl,
}: {
  productName: string;
  liveUrl: string;
}) {
  const question = `Ciao, ho alcuni dubbi. Prodotto: ${productName}. Potete aiutarmi?`;

  return (
    <div className="mt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <CategoryCta href={`${liveUrl}#configuratore`} tone="dark" track="product_add_to_cart">
          <span className="inline-flex items-center justify-center gap-2"><ShoppingCart className="size-5 shrink-0" aria-hidden="true" />Aggiungi al carrello</span>
        </CategoryCta>
        <CategoryCta href="#progetto" tone="outline">
          Chiedi a un esperto
        </CategoryCta>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <a
          href={PHONE_HREF}
          data-track-event="product_phone_click"
          className="flex min-h-12 items-center justify-center gap-2 border border-ink/30 px-3 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors hover:border-ink hover:bg-ink hover:text-warm-cream"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          Chiama
        </a>
        <a
          href={`${WHATSAPP_HREF}?text=${encodeURIComponent(question)}`}
          target="_blank"
          rel="noreferrer"
          data-track-event="product_whatsapp_click"
          className="flex min-h-12 items-center justify-center gap-2 border border-whatsapp/50 px-3 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors hover:border-whatsapp hover:bg-whatsapp/10"
        >
          <WhatsAppMark size={17} className="shrink-0 text-whatsapp" />
          <span>Hai dubbi? Scrivici</span>
        </a>
      </div>
    </div>
  );
}

const assurances = [
  { icon: RotateCcw, title: "14 giorni", text: "Soddisfatti o rimborsati" },
  { icon: BadgeCheck, title: "Dal 2011 online", text: "Esperienza e assistenza diretta" },
  { icon: Globe2, title: "Spedizioni in Europa", text: "Consegna dalla fabbrica" },
  { icon: Truck, title: "Italia: sopra 2.500 €", text: "Spedizione gratuita" },
  { icon: ShieldCheck, title: "2 anni di garanzia", text: "Su tutti i nostri prodotti" },
];

export function ProductAssurances() {
  return (
    <aside
      aria-label="Condizioni e garanzie"
      className="mt-8 border border-border bg-warm-cream/60 p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-2xl font-light">Acquisto protetto.</h2>
        <ShieldCheck className="h-6 w-6 shrink-0 text-warm-clay" aria-hidden="true" />
      </div>
      <ul className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
        {assurances.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 text-xs leading-relaxed">
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-warm-clay" aria-hidden="true" />
            <span>
              <strong className="block font-medium text-ink">{title}</strong>
              <span className="text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <a
        href={CONDITIONS_HREF}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-[11px] font-medium uppercase tracking-[0.12em] text-ink underline-offset-4 hover:text-warm-clay"
      >
        Leggi le condizioni di vendita
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}

function GoogleG({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.44c-.28 1.48-1.12 2.73-2.39 3.57v2.97h3.86c2.26-2.08 3.58-5.15 3.58-8.78z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-2.97c-1.07.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.32c-.24-.72-.38-1.49-.38-2.32s.14-1.6.38-2.32V6.59H1.29C.47 8.23 0 10.06 0 12s.47 3.77 1.29 5.41l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.59l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"
      />
    </svg>
  );
}

function ReviewStars() {
  return (
    <span className="flex text-warm-clay" aria-label="5 stelle su 5">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  );
}

export function ProductReviewsStrip() {
  return (
    <section
      aria-labelledby="product-reviews-title"
      className="border-y border-border bg-warm-cream px-6 py-10 md:px-16 md:py-12"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-[240px_minmax(0,1fr)_320px] lg:gap-12">
        <div>
          <div className="flex items-center gap-3">
            <GoogleG />
            <span id="product-reviews-title" className="text-eyebrow text-muted-foreground">
              Google Reviews
            </span>
          </div>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-display text-5xl font-light leading-none">4,7</span>
            <div>
              <ReviewStars />
              <p className="mt-1 text-xs text-muted-foreground">322 recensioni verificate</p>
            </div>
          </div>
        </div>
        <figure className="border-y border-border py-6 lg:border-x lg:border-y-0 lg:px-10 lg:py-0">
          <ReviewStars />
          <blockquote className="mt-3 font-display text-2xl font-light leading-snug">
            “Giusto rapporto qualità prezzo. Aurelio super disponibile.”
          </blockquote>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            <span className="font-medium text-ink">Luca Giorgio Silva</span> · Pubblicato su Google
          </figcaption>
        </figure>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-16 items-center justify-between gap-5 bg-ink px-6 py-4 text-warm-cream transition-colors hover:bg-warm-clay"
        >
          <span className="flex items-center gap-3">
            <GoogleG className="h-6 w-6 shrink-0" />
            <span>
              <span className="block whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.1em]">
                Leggi le 322 recensioni
              </span>
              <span className="mt-1 block whitespace-nowrap text-xs font-light text-warm-cream/65">
                Verificate su Google · 4,7 su 5
              </span>
            </span>
          </span>
          <ArrowRight
            className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}

export function ProductInquirySection({
  productName,
  configuration,
}: {
  productName: string;
  configuration: string;
}) {
  const [notice, setNotice] = useState("");
  const whatsappText = `Ciao, vorrei parlare con un esperto. Prodotto: ${productName}. ${configuration}`;

  return (
    <section
      id="progetto"
      className="scroll-mt-36 bg-ink px-6 py-16 text-warm-cream md:scroll-mt-40 md:px-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="text-eyebrow text-warm-clay">— Parla con un esperto</div>
          <h2 className="mt-6 font-display text-5xl font-extralight leading-[1.02] md:text-6xl">
            Prima di decidere, <span className="italic text-warm-clay">chiarisci ogni dubbio.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-warm-cream/65">
            Raccontaci come vuoi usare {productName}. Ti aiutiamo a verificare misure,
            configurazione, consegna e tempi.
          </p>
          <div className="mt-8 border border-warm-cream/15 p-5">
            <div className="text-[10px] uppercase tracking-[0.16em] text-warm-cream/45">
              La tua configurazione
            </div>
            <p className="mt-2 text-sm leading-relaxed text-warm-cream/80">{configuration}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <a
              href={PHONE_HREF}
              className="flex min-h-12 items-center justify-center gap-3 border border-warm-cream/25 px-4 text-sm hover:border-warm-clay hover:text-warm-clay"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`${WHATSAPP_HREF}?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 items-center justify-center gap-3 border border-whatsapp/50 px-4 text-sm transition-colors hover:border-whatsapp hover:bg-whatsapp/10"
            >
              <WhatsAppMark size={20} className="text-whatsapp" />
              Scrivici su WhatsApp
            </a>
          </div>
        </div>

        <form
          data-form-integration="gravity-forms"
          onSubmit={(event) => {
            event.preventDefault();
            setNotice(
              "Richiesta non inviata: in questa bozza il modulo non è ancora collegato al sito. Puoi contattarci direttamente per telefono o WhatsApp.",
            );
          }}
          className="bg-warm-cream p-5 text-ink sm:p-8 lg:col-span-7 lg:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="product-inquiry-name" className="text-xs font-medium">
                Nome e cognome <span className="text-warm-clay">*</span>
              </label>
              <input
                id="product-inquiry-name"
                name="name"
                autoComplete="name"
                required
                className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-base outline-none focus:border-warm-clay focus:ring-2 focus:ring-warm-clay/15"
              />
            </div>
            <div>
              <label htmlFor="product-inquiry-email" className="text-xs font-medium">
                Email <span className="text-warm-clay">*</span>
              </label>
              <input
                id="product-inquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-base outline-none focus:border-warm-clay focus:ring-2 focus:ring-warm-clay/15"
              />
            </div>
            <div>
              <label htmlFor="product-inquiry-phone" className="text-xs font-medium">
                Telefono
              </label>
              <input
                id="product-inquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-base outline-none focus:border-warm-clay focus:ring-2 focus:ring-warm-clay/15"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="product-inquiry-message" className="text-xs font-medium">
                Come possiamo aiutarti? <span className="text-warm-clay">*</span>
              </label>
              <textarea
                id="product-inquiry-message"
                name="message"
                rows={4}
                required
                defaultValue={`Vorrei un consiglio per ${productName}.`}
                className="mt-2 w-full resize-y border border-border bg-background px-4 py-3 text-base outline-none focus:border-warm-clay focus:ring-2 focus:ring-warm-clay/15"
              />
            </div>
          </div>
          <input type="hidden" name="product" value={productName} />
          <input type="hidden" name="configuration" value={configuration} />
          <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs font-light leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              name="privacy"
              value="accepted"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--warm-clay)]"
            />
            <span>
              Ho letto e compreso{" "}
              <a
                href={PRIVACY_HREF}
                target="_blank"
                rel="noreferrer"
                className="text-ink underline underline-offset-2"
              >
                l’informativa sulla privacy
              </a>
              . <span className="text-warm-clay">*</span>
            </span>
          </label>
          <button
            type="submit"
            className="mt-7 inline-flex min-h-14 w-full items-center justify-center gap-4 bg-ink px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-warm-cream transition-colors hover:bg-warm-clay focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-clay focus-visible:ring-offset-2"
          >
            Chiedi a un esperto
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-4 text-center text-[11px] font-light leading-relaxed text-muted-foreground">
            Bozza grafica: l’invio sarà collegato al modulo del sito in produzione.
          </p>
          {notice && (
            <p
              role="status"
              className="mt-4 border border-warm-clay/40 bg-warm-clay/10 p-4 text-sm leading-relaxed text-ink"
            >
              {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
