import { MessageCircle } from "lucide-react";
import carne from "@/assets/menu-carne.jpg";
import linguica from "@/assets/menu-linguica.jpg";
import variados from "@/assets/menu-variados.jpg";
import porcoes from "@/assets/menu-porcoes.jpg";
import { whatsappLink } from "@/config/site";

const items = [
  {
    img: carne,
    title: "Espetinho de carne bovina",
    text: "Cortes selecionados, temperados na medida e assados na brasa.",
  },
  {
    img: linguica,
    title: "Linguiça toscana selecionada",
    text: "Suculenta, dourada por fora e no ponto certo por dentro.",
  },
  {
    img: variados,
    title: "Espetos variados",
    text: "Frango, kafta e queijo coalho para todos os gostos.",
  },
  {
    img: porcoes,
    title: "Porções e bebidas geladas",
    text: "O acompanhamento perfeito para o seu churrasquinho.",
  },
];

export function Menu() {
  return (
    <section id="espetinhos" className="bg-secondary/50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Direto da brasa</h2>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Nossos destaques mais pedidos — peça pelo WhatsApp em segundos.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                width={800}
                height={800}
                className="h-44 w-full object-cover sm:h-48"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{item.text}</p>
                <a
                  href={whatsappLink(`Olá! Gostaria de pedir: ${item.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-base btn-ember mt-4 w-full !text-sm"
                >
                  <MessageCircle className="h-4 w-4" /> Pedir este espetinho
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
