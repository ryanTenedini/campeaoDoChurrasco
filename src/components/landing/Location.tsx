import { MapPin, Phone, Clock, Navigation, MessageCircle, Instagram } from "lucide-react";
import { INSTAGRAM_HANDLE, site, whatsappLink } from "@/config/site";

export function Location() {
  return (
    <section id="localizacao" className="bg-charcoal py-16 text-cream sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl text-cream sm:text-4xl">Onde nos encontrar</h2>
          <p className="mt-4 flex items-start gap-3 text-cream/85">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            {site.address}
          </p>
          <p className="mt-3 flex items-center gap-3 text-cream/85">
            <Phone className="h-5 w-5 shrink-0 text-accent" />
            {site.phoneDisplay}
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center gap-3 text-cream/85 transition-colors hover:text-accent"
          >
            <Instagram className="h-5 w-5 shrink-0 text-accent" />
            @{INSTAGRAM_HANDLE}
          </a>
          <p className="mt-3 text-sm text-cream/60">Preço médio: {site.priceRange}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-ember w-full sm:w-auto"
            >
              <Navigation className="h-5 w-5" /> Abrir rota no Google Maps
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base btn-whatsapp w-full sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-cream/15 bg-cream/5 p-6">
          <h3 className="flex items-center gap-2 text-2xl text-cream">
            <Clock className="h-5 w-5 text-accent" /> Horário de funcionamento
          </h3>
          <ul className="mt-4">
            {site.hours.map((h) => (
              <li
                key={h.day}
                className="flex items-center justify-between gap-4 border-b border-cream/10 py-3 text-sm last:border-0"
              >
                <span className="min-w-0 truncate text-cream/80">{h.day}</span>
                <span className="shrink-0 font-semibold">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
