import { MessageCircle, Instagram } from "lucide-react";
import { INSTAGRAM_HANDLE, site, whatsappLink } from "@/config/site";

export function Footer() {
  return (
    <>
      <footer className="border-t border-border bg-background px-4 py-10 pb-28 sm:px-6 sm:pb-10">
        <div className="mx-auto grid max-w-6xl gap-3">
          <span className="font-display text-2xl">{site.name}</span>
          <p className="text-sm text-muted-foreground">
            {site.unit} · {site.address}
          </p>
          <p className="text-sm text-muted-foreground">
            {site.phoneDisplay} · Empresa liderada por empreendedoras
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Instagram className="h-4 w-4" /> @{INSTAGRAM_HANDLE}
          </a>
          <p className="mt-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 backdrop-blur-md sm:hidden">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-base btn-whatsapp w-full text-base"
        >
          <MessageCircle className="h-5 w-5" /> Pedir no WhatsApp
        </a>
      </div>
    </>
  );
}
