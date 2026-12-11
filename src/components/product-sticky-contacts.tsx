import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_HREF, WHATSAPP_HREF, WhatsAppMark } from "@/components/category-shell";

export function ProductStickyContacts({ message }: { message: string }) {
  return (
    <nav aria-label="Assistenza configurazione" className="grid grid-cols-2 gap-3">
      <Button asChild variant="outline" className="h-13 gap-2 rounded-sm border-2 border-whatsapp bg-whatsapp/10 px-2 text-sm font-bold tracking-normal text-ink hover:bg-whatsapp/20 hover:text-ink [&_svg]:size-6">
        <a href={`${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" title="Scrivici su WhatsApp">
          <WhatsAppMark size={24} className="text-whatsapp" />
          WhatsApp
        </a>
      </Button>
      <Button asChild variant="outline" className="h-13 gap-2 rounded-sm border-2 border-warm-clay bg-secondary px-2 text-sm font-bold tracking-normal text-ink hover:bg-secondary/80 hover:text-ink [&_svg]:size-6">
        <a href={PHONE_HREF} title="Chiama un esperto">
          <Phone aria-hidden="true" />
          Chiama
        </a>
      </Button>
      <Button asChild className="col-span-2 h-12 gap-2 rounded-sm bg-ink px-3 text-base font-bold tracking-normal text-warm-cream hover:bg-ink/90 [&_svg]:size-6">
        <a href="#progetto" title="Richiedi consulenza">
          <Mail aria-hidden="true" />
          RICHIEDI CONSULENZA
        </a>
      </Button>
    </nav>
  );
}