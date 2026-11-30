import Image from "next/image";
import {
  DEADLINE,
  EMAIL,
  INSTAGRAM,
  OFFERS,
  SERVICES,
  WORKS,
  contactLink,
  mailLink,
  whatsappLink,
} from "@/lib/site";

const waGeneral = whatsappLink("Buen día. Les escribo desde nitrostudio.ar para hacer una consulta.");
const primaryHref = waGeneral ?? mailLink("Consulta desde nitrostudio.ar");
const primaryLabel = waGeneral ? "Escríbannos por WhatsApp" : "Escríbannos por mail";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.25em] text-cyan uppercase sm:text-sm">{children}</p>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.7L.55 23.62l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.06z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="text-lg font-bold tracking-tight">
            Nitro<span className="text-cyan">studio</span>
          </a>
          <nav className="hidden gap-6 text-sm text-mute md:flex">
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#fiestas" className="hover:text-white">Fiestas</a>
            <a href="#trabajos" className="hover:text-white">Trabajos</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>
          <a
            href={primaryHref}
            className="rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110"
          >
            Contacto
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-12 pb-16 sm:px-6 md:grid-cols-[1.15fr_1fr] md:pt-20 md:pb-24">
          <div>
            <Eyebrow>Agencia · Zárate · Español &amp; English</Eyebrow>
            <h1 className="mt-5 text-4xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
              Redes, webs y Google Maps para su negocio.{" "}
              <span className="text-cyan">A toda máquina.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-mute">
              Les armamos el contenido, el sitio y el perfil de Google en un solo lugar, con atención personal y
              tiempos cortos. ¿Lo quieren para ayer? Dale nitro.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan px-6 py-3 font-semibold text-ink transition hover:brightness-110"
              >
                {waGeneral && <WhatsAppIcon />}
                {primaryLabel}
              </a>
              <a
                href="#fiestas"
                className="rounded-lg border border-line px-6 py-3 font-semibold transition hover:border-cyan hover:text-cyan"
              >
                Ver ofertas de fiestas
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm md:max-w-md">
            <div className="absolute inset-8 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
            <Image
              src="/nitrito.webp"
              alt="Nitrito, el robot mascota de NitroStudio, volando con un celular"
              width={800}
              height={800}
              priority
              className="float relative"
            />
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <Eyebrow>01 · Qué hacemos</Eyebrow>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Todo lo que su negocio necesita para que lo encuentren y lo elijan.
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {SERVICES.map((s) => (
                <article key={s.title} className="rounded-2xl border border-line bg-panel p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan/10 font-mono text-lg font-bold text-cyan">
                    {s.icon}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-mute">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Ofertas */}
        <section id="fiestas" className="scroll-mt-20 border-t border-line bg-panel/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>02 · Ofertas de diciembre</Eyebrow>
                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Su negocio, listo para las fiestas.</h2>
              </div>
              <p className="rounded-full border border-cyan/40 px-4 py-1.5 font-mono text-sm text-cyan">
                Pedidos hasta el {DEADLINE}
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OFFERS.map((o, i) => (
                <article
                  key={o.name}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    i === OFFERS.length - 1 && OFFERS.length % 3 === 1 ? "sm:col-span-2 lg:col-span-3" : ""
                  } ${
                    o.featured ? "border-cyan/60 bg-cyan/5" : "border-line bg-panel"
                  }`}
                >
                  <h3 className="text-lg font-semibold">{o.name}</h3>
                  <p className="mt-3">
                    <span className="text-2xl font-bold text-cyan">{o.price}</span>
                    {o.regular && <span className="ml-2 text-sm text-mute line-through">{o.regular}</span>}
                  </p>
                  <p className="mt-3 flex-1 text-mute">{o.text}</p>
                  <a
                    href={contactLink(o.name)}
                    className="mt-5 text-sm font-semibold text-cyan hover:underline"
                  >
                    Lo quiero →
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-mute">Precios en pesos argentinos. Piezas sueltas: pago 100% por adelantado.</p>
          </div>
        </section>

        {/* Trabajos */}
        <section id="trabajos" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
            <Eyebrow>03 · Trabajos</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Sitios que ya están andando.</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {WORKS.map((w) => (
                <a
                  key={w.name}
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:border-cyan"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-widest text-mute uppercase">{w.kind}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        w.demo ? "border border-line text-mute" : "bg-cyan text-ink"
                      }`}
                    >
                      {w.demo ? "Demo" : "Cliente real"}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold group-hover:text-cyan">{w.name}</h3>
                  <p className="mt-2 flex-1 text-mute">{w.text}</p>
                  <span className="mt-5 font-mono text-sm text-cyan">
                    {w.url.replace("https://", "")} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="scroll-mt-20 border-t border-line bg-panel/40">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 md:py-24">
            <Eyebrow>04 · Contacto</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Cuéntennos de su negocio. <span className="text-cyan">Respondemos en el día.</span>
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {waGeneral && (
                <a
                  href={waGeneral}
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan px-6 py-3 font-semibold text-ink transition hover:brightness-110"
                >
                  <WhatsAppIcon /> WhatsApp
                </a>
              )}
              <a
                href={mailLink("Consulta desde nitrostudio.ar")}
                className={`rounded-lg px-6 py-3 font-semibold transition ${
                  waGeneral
                    ? "border border-line hover:border-cyan hover:text-cyan"
                    : "bg-cyan text-ink hover:brightness-110"
                }`}
              >
                {EMAIL}
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line px-6 py-3 font-semibold transition hover:border-cyan hover:text-cyan"
              >
                @nitrostudio.ar
              </a>
            </div>
            <p className="mt-8 text-sm text-mute">
              Lunes a viernes de 12 a 22 h · Sábados de 10 a 14 h · Zárate, Buenos Aires
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-mute sm:px-6">
          <span>
            © {new Date().getFullYear()} Nitro<span className="text-cyan">studio</span>
          </span>
          <span className="font-mono">Cargando… listo ⚡</span>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp: solo aparece si hay número configurado */}
      {waGeneral && (
        <a
          href={waGeneral}
          aria-label="Escribirnos por WhatsApp"
          className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-cyan text-ink shadow-lg shadow-cyan/20 transition hover:scale-105"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      )}
    </>
  );
}
