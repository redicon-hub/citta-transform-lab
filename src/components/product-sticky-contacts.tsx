import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_HREF, WHATSAPP_HREF, WhatsAppMark } from "@/components/category-shell";

export function ProductStickyContacts({ message }: { message: string }) {
  return (
    <nav aria-label="Assistenza configurazione" className="grid grid-cols-3 gap-2">
      <Button asChild variant="outline" size="sm" className="h-11 gap-1.5 rounded-none border-whatsapp/50 px-2 text-[11px] text-ink hover:border-whatsapp hover:bg-whatsapp/10 hover:text-ink">
        <a href={`${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" title="Scrivici su WhatsApp">
          <WhatsAppMark size={16} className="text-whatsapp" />
          WhatsApp
        </a>
      </Button>
      <Button asChild variant="outline" size="sm" className="h-11 gap-1.5 rounded-none px-2 text-[11px]">
        <a href={PHONE_HREF} title="Chiama un esperto">
          <Phone aria-hidden="true" />
          Chiama
        </a>
      </Button>
      <Button asChild variant="outline" size="sm" className="h-11 gap-1.5 rounded-none px-2 text-[11px]">
        <a href="#progetto" title="Vai al modulo di contatto">
          <Mail aria-hidden="true" />
          Modulo
        </a>
      </Button>
    </nav>
  );
}