// Datos de la landing. Para cambiar textos, precios o links, editar acá.

export const EMAIL = "nitrostudio.ar@gmail.com";
export const INSTAGRAM = "https://instagram.com/nitrostudio.ar";

// Se completa con la variable de entorno NEXT_PUBLIC_WHATSAPP_NUMBER
// (formato internacional sin "+", ej. 5493487123456). Vacía = sin botón.
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function whatsappLink(text: string) {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function mailLink(subject: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** WhatsApp si hay número; si no, mail. */
export function contactLink(topic: string) {
  return (
    whatsappLink(`Buen día. Les escribo desde nitrostudio.ar, me interesa: ${topic}.`) ??
    mailLink(`Consulta: ${topic}`)
  );
}

export const SERVICES = [
  {
    icon: "📱",
    title: "Redes",
    text: "Contenido, reels y gestión mensual.",
    points: ["Plan y calendario de contenido", "Reels, posts y stories con diseño propio", "Comunidad e informe mensual"],
  },
  {
    icon: "</>",
    title: "Webs",
    text: "Landings y sitios rápidos que venden.",
    points: ["Landing pages pensadas para vender", "Sitios para negocios, en español e inglés", "Tiendas online en Tiendanube"],
  },
  {
    icon: "📍",
    title: "Google Maps",
    text: "Tu negocio visible y con horarios al día.",
    points: ["Alta y verificación del perfil", "Horarios, fotos y servicios actualizados", "Reseñas y publicaciones mensuales"],
  },
] as const;

export const DEADLINE = "19/12";

export type Offer = {
  name: string;
  price: string;
  regular?: string;
  text: string;
  tag?: string;
};

// Las 3 ofertas principales (tarjetas grandes).
export const OFFERS: Offer[] = [
  {
    name: "Pack Fiestas",
    price: "$35.000",
    regular: "$60.000",
    text: "Saludo, horarios de fiestas y una promo. Listo en 48 h.",
  },
  {
    name: "Combo Navidad",
    price: "$45.000",
    text: "Pack Fiestas + horarios y fotos en Google Maps.",
    tag: "Recomendado",
  },
  {
    name: "Enero Listo",
    price: "$130.000",
    regular: "$150.000",
    text: "Sus redes de enero resueltas. Pack Fiestas de regalo.",
  },
];

// El resto, en lista compacta.
export const MORE_OFFERS: Offer[] = [
  { name: "Maps de Fiestas", price: "desde $15.000", text: "Horarios del 24 al 1/1 en Google" },
  { name: "Despedí el año", price: "$40.000", text: "Flyer + video + story de reservas" },
  { name: "Plan Diciembre", price: "$200.000", text: "8 videos + 12 posts · cupos limitados" },
  { name: "Empuje Meta", price: "$25.000", text: "1 campaña de Meta Ads + informe" },
];

export type Work = {
  name: string;
  kind: string;
  url: string;
  demo: boolean;
};

export const WORKS: Work[] = [
  { name: "Cerrajería SyF", kind: "Tienda online", url: "https://cerrajeriasyf.com.ar", demo: false },
  { name: "Mise", kind: "Landing page", url: "https://mise-newsletter.netlify.app", demo: true },
  { name: "Velvet Hour", kind: "Sitio completo", url: "https://velvethour-demo-2.netlify.app", demo: true },
];
