import { useState } from "react";
import { Menu, X, Star, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/config/site";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#espetinhos", label: "Espetinhos" },
  { href: "#servicos", label: "Serviços" },
  { href: "#localizacao", label: "Localização" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-ember text-lg font-display text-primary-foreground">
            CC
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none tracking-wide sm:text-2xl">
              Campeão do Churrasco
            </span>
            <span className="hidden text-xs text-muted-foreground sm:block">Unidade Pedro Botesi</span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-semibold text-foreground/80 transition-colors hover:text-primary"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <span className="hidden items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-sm font-semibold text-secondary-foreground md:inline-flex">
            <Star className="h-4 w-4 fill-gold text-gold" /> 4,9 no Google
          </span>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-whatsapp hidden !min-h-11 !px-5 !text-sm sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" /> Pedir no WhatsApp
          </a>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3 text-base font-semibold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground">
            <Star className="h-4 w-4 fill-gold text-gold" /> 4,9 ★ · 49 avaliações no Google
          </span>
        </nav>
      )}
    </header>
  );
}
