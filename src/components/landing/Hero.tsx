import { MessageCircle, MapPin, Star } from "lucide-react";
import heroImg from "@/assets/hero-churrasco.jpg";
import { site, whatsappLink } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-charcoal pt-24 sm:pt-28">
      <img
        src={heroImg}
        alt="Espetinhos de carne bovina assando na brasa"
        width={1600}
        height={1104}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--charcoal) 80%, transparent), color-mix(in oklab, var(--charcoal) 55%, transparent) 50%, var(--background))",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
        <span className="inline-flex items-center gap-2 rounded-full bg-cream/95 px-3 py-1.5 text-sm font-bold text-charcoal">
          <span className="flex" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold text-gold" />
            ))}
          </span>
          {site.rating} no Google · {site.reviews} avaliações
        </span>

        <h1 className="mt-5 max-w-3xl text-[2.6rem] leading-[0.95] text-cream sm:text-6xl lg:text-7xl">
          O melhor espetinho e churrasco de Mogi Mirim
        </h1>
        <p className="mt-5 max-w-xl text-base text-cream/85 sm:text-lg">
          Qualidade, sabor inigualável e atendimento acolhedor na Av. Pedro Botesi. Venha saborear ou
          peça em casa!
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base btn-whatsapp w-full text-lg sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" /> Fazer pedido no WhatsApp
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-base w-full border-2 border-cream/70 text-lg text-cream hover:bg-cream/10 sm:w-auto"
          >
            <MapPin className="h-5 w-5" /> Como chegar
          </a>
        </div>

        <p className="mt-6 text-sm font-medium text-cream/70">
          Refeição no local · Retirada · Entrega · {site.priceRange}
        </p>
      </div>
    </section>
  );
}
