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
    title: "Redes sociales",
    text: "Estrategia, calendario, diseño de piezas, reels, publicación, comunidad e informes mensuales.",
  },
  {
    icon: "</>",
    title: "Desarrollo web",
    text: "Landing pages que convierten, sitios para negocios y tiendas en Tiendanube. Rápidos, responsive y bilingües.",
  },
  {
    icon: "📍",
    title: "Google Maps",
    text: "Alta y optimización del Perfil de Empresa de Google: horarios, fotos, servicios y reseñas reales.",
  },
] as const;

export const DEADLINE = "19/12";

export type Offer = {
  name: string;
  price: string;
  regular?: string;
  text: string;
  featured?: boolean;
};

export const OFFERS: Offer[] = [
  {
    name: "Pack Fiestas",
    price: "$35.000",
    regular: "$60.000",
    text: "3 piezas listas para publicar: saludo navideño, horarios de las fiestas y una promo. Entrega en 48 h.",
    featured: true,
  },
  {
    name: "Maps de Fiestas",
    price: "desde $15.000",
    regular: "$45.000",
    text: "Cargamos los horarios del 24, 25, 31 y 1/1, una publicación navideña y fotos nuevas. Alta completa: $35.000.",
  },
  {
    name: "Combo Navidad",
    price: "$45.000",
    text: "Pack Fiestas + Maps de Fiestas. Sus redes y su perfil de Google listos para diciembre.",
    featured: true,
  },
  {
    name: "Despedí el año",
    price: "$40.000",
    text: "Flyer, video corto de invitación y story para reservas de grupos y empresas.",
  },
  {
    name: "Plan Diciembre",
    price: "$200.000",
    text: "8 videos + 12 posts con 2 visitas de filmación. Cupo para 2 o 3 negocios.",
  },
  {
    name: "Empuje Meta",
    price: "$25.000",
    text: "Una campaña de Meta Ads armada y medida, con mini informe. La pauta la abona el cliente.",
  },
  {
    name: "Enero Listo",
    price: "$130.000",
    regular: "$150.000",
    text: "El Plan Arranque de enero abonado en diciembre. De regalo: Pack Fiestas bonificado.",
  },
];

export type Work = {
  name: string;
  kind: string;
  text: string;
  url: string;
  demo: boolean;
};

export const WORKS: Work[] = [
  {
    name: "Cerrajería SyF",
    kind: "Ecommerce",
    text: "Tienda online con pedidos por WhatsApp para una cerrajería.",
    url: "https://cerrajeriasyf.com.ar",
    demo: false,
  },
  {
    name: "Mise",
    kind: "Landing page",
    text: "Landing bilingüe de un newsletter de cocina, pensada para sumar suscriptores.",
    url: "https://mise-newsletter.netlify.app",
    demo: true,
  },
  {
    name: "Velvet Hour",
    kind: "Sitio completo",
    text: "Sitio bilingüe para un DJ de bodas: galería, testimonios y formulario de contacto.",
    url: "https://velvethour-demo-2.netlify.app",
    demo: true,
  },
];
