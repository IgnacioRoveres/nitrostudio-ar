import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "NitroStudio · Redes, webs y Google Maps para negocios";
const description =
  "Agencia de Zárate. Les armamos las redes, la web y el perfil de Google Maps de su negocio, en un solo lugar. Ofertas de fiestas hasta el 19/12.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nitrostudio.ar"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "https://nitrostudio.ar",
    siteName: "NitroStudio",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/nitrito.webp", width: 800, height: 800, alt: "Nitrito, la mascota de NitroStudio" }],
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0D1117" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className="bg-ink font-sans text-white antialiased">{children}</body>
    </html>
  );
}
