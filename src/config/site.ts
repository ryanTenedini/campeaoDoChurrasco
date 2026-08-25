// Dados do estabelecimento — atualize aqui.
export const WHATSAPP_NUMBER = "5519997468204";
export const INSTAGRAM_HANDLE = "campeao_do_churrasco_m.mirim";

export const site = {
  name: "Campeão do Churrasco",
  unit: "Unidade Pedro Botesi",
  phoneDisplay: "(19) 99746-8204",
  rating: "4,9",
  reviews: 49,
  priceRange: "R$ 20 – R$ 40 por pessoa",
  address: "Av. Pedro Botesi, 2022 - Jardim Scomparim, Mogi Mirim - SP, 13806-635",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Av. Pedro Botesi, 2022 - Jardim Scomparim, Mogi Mirim - SP, 13806-635"),
  instagramUrl: `https://instagram.com/${INSTAGRAM_HANDLE}`,
  hours: [
    { day: "Segunda-feira", time: "Fechado" },
    { day: "Terça a Quinta", time: "18:00 – 23:00" },
    { day: "Sexta-feira", time: "18:00 – 00:00" },
    { day: "Sábado", time: "18:00 – 00:00" },
    { day: "Domingo", time: "18:00 – 23:00" },
  ],
};

export function whatsappLink(
  message = "Olá! Gostaria de ver o cardápio completo e fazer um pedido.",
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
