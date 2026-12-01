import Image from "next/image";
import {
  DEADLINE,
  EMAIL,
  INSTAGRAM,
  MORE_OFFERS,
  OFFERS,
  SERVICES,
  WORKS,
  contactLink,
  mailLink,
  whatsappLink,
} from "@/lib/site";

const waGeneral = whatsappLink("Buen día. Les escribo desde nitrostudio.ar para hacer una consulta.");
const primaryHref = waGeneral ?? mailLink("Consulta desde nitrostudio.ar");
const primaryLabel = waGeneral ? "Contactanos por WhatsApp" : "Contactanos";

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-cyan px-6 py-3.5 font-semibold text-ink transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.91-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.93.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.62C5.76.62.65 5.73.65 12.01c0 2.01.52 3.97 1.52 5.7L.55 23.62l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.06z" />
    </svg>
  );
}

function SectionTitle({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {aside}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/60 bg-ink/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="text-lg font-bold tracking-tight">
            Nitro<span className="text-cyan">studio</span>
          </a>
          <nav className="hidden gap-8 text-sm text-mute sm:flex">
            <a href="#fiestas" className="hover:text-white">Ofertas</a>
            <a href="#trabajos" className="hover:text-white">Trabajos</a>
            <a href="#contacto" className="hover:text-white">Contacto</a>
          </nav>
          <a href={primaryHref} className="rounded-lg bg-cyan px-4 py-2 text-sm font-semibold text-ink hover:brightness-110">
            Contacto
          </a>
        </div>
      </header>

      <main>
        {/* Hero: una idea, un botón */}
        <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 pt-10 pb-12 sm:px-6 md:grid-cols-[1.2fr_1fr] md:pt-20 md:pb-20">
          <div>
            <h1 className="text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl">
              Tu negocio, <span className="text-cyan">a toda máquina.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-mute">
              Redes, web y Google Maps en un solo lugar. Desde Zárate, con atención personal.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={primaryHref} className={btnPrimary}>
                {waGeneral && <WhatsAppIcon />}
                {primaryLabel}
              </a>
              <a href="#fiestas" className="font-semibold text-mute hover:text-white">
                Ver ofertas de fiestas ↓
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-3/4 max-w-sm md:w-full">
            <div className="absolute inset-10 rounded-full bg-cyan/10 blur-3xl" aria-hidden="true" />
            <Image
              src="/nitrito.webp"
              alt="Nitrito, la mascota de NitroStudio"
              width={800}
              height={800}
              priority
              className="float relative"
            />
          </div>
        </section>

        {/* Servicios: tira simple */}
        <section aria-label="Qué hacemos" className="border-y border-line">
          <ul className="mx-auto grid max-w-5xl divide-line px-4 sm:grid-cols-3 sm:divide-x sm:px-6">
            {SERVICES.map((s) => (
              <li key={s.title} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0 md:py-10">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan/10 font-mono font-bold text-cyan">
                    {s.icon}
                  </span>
                  <div>
                    <p className="font-semibold md:text-lg">{s.title}</p>
                    <p className="text-sm text-mute">{s.text}</p>
                  </div>
                </div>
                {/* Detalle solo en pantallas grandes: en el celular queda la versión corta */}
                <ul className="mt-5 hidden space-y-2.5 text-sm md:block">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" aria-hidden="true" />
                      <span className="text-white/85">{pt}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* Ofertas */}
        <section id="fiestas" className="scroll-mt-16">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
            <SectionTitle
              title="Ofertas de fiestas"
              aside={
                <span className="rounded-full bg-cyan/10 px-3 py-1 text-sm font-medium text-cyan">
                  Pedidos hasta el {DEADLINE}
                </span>
              }
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {OFFERS.map((o) => (
                <article
                  key={o.name}
                  className={`relative flex flex-col rounded-2xl p-6 ${
                    o.tag ? "bg-cyan text-ink" : "border border-line bg-panel"
                  }`}
                >
                  {o.tag && (
                    <span className="absolute top-6 right-6 rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-cyan">
                      {o.tag}
                    </span>
                  )}
                  <h3 className="font-semibold">{o.name}</h3>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">{o.price}</span>
                    {o.regular && (
                      <span className={`text-sm line-through ${o.tag ? "text-ink/60" : "text-mute"}`}>{o.regular}</span>
                    )}
                  </p>
                  <p className={`mt-3 flex-1 ${o.tag ? "text-ink/80" : "text-mute"}`}>{o.text}</p>
                  <a
                    href={contactLink(o.name)}
                    className={`mt-6 rounded-xl py-3 text-center font-semibold transition ${
                      o.tag ? "bg-ink text-white hover:bg-ink/85" : "border border-line hover:border-cyan hover:text-cyan"
                    }`}
                  >
                    Lo quiero
                  </a>
                </article>
              ))}
            </div>

            <details className="group mt-4 rounded-2xl border border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                Más opciones
                <span className="text-mute transition group-open:rotate-45" aria-hidden="true">＋</span>
              </summary>
              <ul className="divide-y divide-line border-t border-line">
                {MORE_OFFERS.map((o) => (
                  <li key={o.name}>
                    <a
                      href={contactLink(o.name)}
                      className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-6 py-4 hover:bg-panel"
                    >
                      <span>
                        <span className="font-medium">{o.name}</span>
                        <span className="block text-sm text-mute sm:ml-3 sm:inline">{o.text}</span>
                      </span>
                      <span className="font-semibold text-cyan">{o.price}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        {/* Trabajos */}
        <section id="trabajos" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24">
            <SectionTitle title="Trabajos" />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {WORKS.map((w) => (
                <li key={w.name}>
                  <a
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-xl font-semibold group-hover:text-cyan sm:text-2xl">{w.name}</span>
                      <span className="text-sm text-mute">
                        {w.kind}
                        {w.demo && " · Demo"}
                      </span>
                    </span>
                    <span className="text-xl text-mute transition group-hover:translate-x-1 group-hover:text-cyan" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cierre */}
        <section id="contacto" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 md:py-28">
            <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
              ¿Lo quieren para ayer?<br />
              <span className="text-cyan">Dale nitro.</span>
            </h2>
            <p className="mt-5 text-mute">Respondemos en el día.</p>
            <a href={primaryHref} className={`${btnPrimary} mt-8`}>
              {waGeneral && <WhatsAppIcon />}
              {primaryLabel}
            </a>
            <ul className="mx-auto mt-12 grid max-w-4xl gap-3 text-left sm:grid-cols-3">
              {[
                { icon: "✉", label: "Mail", value: EMAIL, href: mailLink("Consulta desde nitrostudio.ar") },
                { icon: "◎", label: "Instagram", value: "@nitrostudio.ar", href: INSTAGRAM },
                { icon: "◷", label: "Horario", value: "Lun a vie 12–22 h · Sáb 10–14 h" },
              ].map((c) => {
                const inner = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-lg text-cyan" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium tracking-wide text-mute uppercase">{c.label}</span>
                      <span className="block text-sm font-medium">{c.value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-2xl border border-line bg-panel p-4";
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={`${cls} transition hover:border-cyan`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl justify-between px-4 py-6 text-sm text-mute sm:px-6">
          <span>© {new Date().getFullYear()} NitroStudio · Zárate</span>
          <span className="font-mono">Cargando… listo ⚡</span>
        </div>
      </footer>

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
