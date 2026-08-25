import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Uma delícia, tudo bem gostoso, tanto o espaço quanto o atendimento e a qualidade dos espetos!",
    author: "Rafaeli M.",
  },
  {
    text: "Atendimento super rápido e atencioso, o melhor espetinho de Mogi!",
    author: "Avaliação do Google",
  },
  {
    text: "Lugar aconchegante e comida maravilhosa, o ponto certo de reunir os amigos.",
    author: "Leticia R.",
  },
];

export function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h2 className="text-3xl sm:text-4xl">4,9 estrelas no Google</h2>
      <p className="mt-2 text-muted-foreground">O que nossos clientes dizem depois de provar.</p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.author} className="rounded-2xl border border-border bg-card p-6">
            <Quote className="h-6 w-6 text-accent" />
            <blockquote className="mt-3 text-base leading-relaxed">“{r.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-2 text-sm font-semibold">
              <span className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </span>
              {r.author}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
