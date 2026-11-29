import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de cookies — Servilia",
  description:
    "Política de cookies de Servilia: qué cookies utiliza esta web, para qué sirven, cuánto duran y cómo puedes desactivarlas en tu navegador.",
  robots: { index: true, follow: true },
};

const cookies = [
  {
    tipo: "Técnicas o necesarias",
    titular: "Propia / proveedor de alojamiento",
    finalidad: "Permitir la carga del sitio, mantener la seguridad y recordar preferencias básicas de navegación.",
    duracion: "Sesión",
  },
  {
    tipo: "Analíticas",
    titular: "—",
    finalidad: "No se utilizan. Esta web no mide visitas con herramientas de terceros.",
    duracion: "—",
  },
  {
    tipo: "Publicitarias o de perfilado",
    titular: "—",
    finalidad: "No se utilizan. No elaboramos perfiles ni mostramos publicidad personalizada.",
    duracion: "—",
  },
];

const navegadores = [
  { nombre: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
  { nombre: "Mozilla Firefox", url: "https://support.mozilla.org/es/kb/borrar-cookies-y-datos-de-sitios-en-firefox" },
  { nombre: "Safari", url: "https://support.apple.com/es-es/guide/safari/sfri11471/mac" },
  { nombre: "Microsoft Edge", url: "https://support.microsoft.com/es-es/microsoft-edge/eliminar-cookies-en-microsoft-edge-168dab11-0753-043d-7c16-ede5947fc64d" },
];

export default function CookiesPage() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span>/</span>
            <span>Política de cookies</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-servilia-dark">
            Política de cookies
          </h1>
          <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
            Qué cookies usa esta web y cómo puedes controlarlas. En corto: solo las imprescindibles para que la página funcione.
          </p>
          <p className="text-sm text-black/50">Última actualización: noviembre de 2026.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-xl sm:text-2xl font-black text-servilia-dark">1. Qué son las cookies</h2>
          <p className="text-black/70 leading-relaxed">
            Una cookie es un pequeño archivo que se descarga en tu dispositivo al visitar una web y que permite
            guardar información sobre tu navegación. Las cookies pueden ser propias (las instala el propio sitio) o
            de terceros (las instala otro dominio).
          </p>
        </div>

        <div className="flex flex-col gap-3 min-w-0">
          <h2 className="text-xl sm:text-2xl font-black text-servilia-dark">2. Qué cookies usamos</h2>
          <p className="text-black/70 leading-relaxed">
            Esta web no utiliza cookies de analítica, publicidad ni perfilado, y no incorpora herramientas de medición
            de terceros. Solo pueden generarse cookies técnicas necesarias para la carga del sitio y su seguridad,
            que están exentas de consentimiento según la normativa vigente.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cookies.map((c) => (
              <div key={c.tipo} className="rounded-2xl border border-black/10 p-5 flex flex-col gap-3">
                <h3 className="font-black text-servilia-dark">{c.tipo}</h3>
                <div className="flex flex-col gap-2 text-sm">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold">Titular</div>
                    <div className="text-black/70">{c.titular}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold">Finalidad</div>
                    <div className="text-black/70">{c.finalidad}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-black/40 font-bold">Duración</div>
                    <div className="text-black/70">{c.duracion}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xl sm:text-2xl font-black text-servilia-dark">3. Cómo desactivarlas</h2>
          <p className="text-black/70 leading-relaxed">
            Puedes aceptar, bloquear o eliminar las cookies desde la configuración de tu navegador. Si bloqueas las
            técnicas, es posible que algunas partes de la web no funcionen correctamente. Instrucciones oficiales:
          </p>
          <ul className="flex flex-col gap-2">
            {navegadores.map((n) => (
              <li key={n.nombre}>
                <a
                  href={n.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-servilia-blue font-bold hover:underline"
                >
                  {n.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xl sm:text-2xl font-black text-servilia-dark">4. Actualizaciones y contacto</h2>
          <p className="text-black/70 leading-relaxed">
            Si incorporamos en el futuro herramientas de analítica o publicidad, actualizaremos esta página y
            solicitaremos tu consentimiento antes de instalarlas. Para cualquier duda sobre cookies o datos
            personales puedes escribir a{" "}
            <a href="mailto:servilia@gmail.com" className="text-servilia-blue font-bold hover:underline">servilia@gmail.com</a>.
          </p>
        </div>

        <div className="bg-servilia-gray rounded-3xl p-8 flex flex-col gap-4">
          <h2 className="text-xl font-black">Más información</h2>
          <p className="text-black/70 text-sm leading-relaxed">
            Consulta también nuestra{" "}
            <Link href="/privacidad" className="text-servilia-blue font-bold hover:underline">política de privacidad</Link>{" "}
            para saber cómo tratamos los datos que nos facilitas.
          </p>
        </div>

        <Link
          href="/presupuesto"
          className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2 w-fit"
        >
          <span>Solicitar presupuesto</span>
          <ArrowRight className="w-5 h-5 text-servilia-yellow" />
        </Link>
      </section>
    </div>
  );
}
