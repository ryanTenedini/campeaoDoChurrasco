import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Menu } from "@/components/landing/Menu";
import { Reviews } from "@/components/landing/Reviews";
import { Location } from "@/components/landing/Location";
import { Footer } from "@/components/landing/Footer";

const title = "Campeão do Churrasco - Melhor Espetinho de Mogi Mirim";
const description =
  "Espetinhos e churrasquinho na brasa em Mogi Mirim. 4,9 no Google. Refeição no local, drive-through e delivery na Av. Pedro Botesi. Peça pelo WhatsApp!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Menu />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
