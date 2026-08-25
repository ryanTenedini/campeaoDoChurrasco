import { UtensilsCrossed, PackageOpen, Bike } from "lucide-react";

const items = [
  {
    icon: UtensilsCrossed,
    title: "Refeição no local",
    text: "Espaço aconchegante para reunir amigos e família em volta da brasa.",
  },
  {
    icon: PackageOpen,
    title: "Retirada no local",
    text: "Peça pelo WhatsApp e retire na loja com rapidez e praticidade.",
  },
  {
    icon: Bike,
    title: "Entrega / Delivery",
    text: "Seu espetinho quentinho e bem assado direto na sua casa.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h2 className="text-3xl sm:text-4xl">Do jeito que você preferir</h2>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Empresa liderada por empreendedoras, reconhecida pelo melhor espetinho da cidade e pelo
        atendimento ágil.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-warm"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-ember text-primary-foreground">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-4 text-2xl">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
