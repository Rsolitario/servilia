import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de alfombras, sofás, tapicerías y colchones — Servilia",
  description:
    "Limpieza de alfombras, sofás, tapicerías y colchones a domicilio en Barcelona y el Maresme. Limpieza en seco o a vapor, productos específicos y presupuesto sin compromiso.",
  keywords: [
    "limpieza de alfombras",
    "limpieza alfombras a domicilio",
    "limpieza alfombras barcelona",
    "limpieza alfombras precio",
    "limpieza de alfombras en seco",
    "limpieza de tapicerías",
    "limpieza de tapicerías a domicilio",
    "limpieza tapicerias profesional",
    "limpieza de sofas",
    "limpieza de sofás a domicilio",
    "limpieza de colchones",
    "limpieza de colchones a domicilio",
    "limpieza de colchones precio",
    "limpieza de moquetas",
  ],
};

const faq = [
  {
    q: "¿Limpiáis alfombras a domicilio o las recogéis?",
    a: "Trabajamos a domicilio en alfombras fijas y piezas grandes. Para alfombras pequeñas valoramos la recogida y entrega según el tipo y el estado.",
  },
  {
    q: "¿Qué diferencia hay entre limpieza en seco y a vapor?",
    a: "La limpieza en seco es más suave para tejidos delicados como la lana; el vapor penetra y elimina ácaros y olores. Elegimos el método según el material.",
  },
  {
    q: "¿Cada cuánto se limpia un colchón?",
    a: "Recomendamos una limpieza de colchones al menos una vez al año, y siempre antes de una mudanza o si hay alergias y ácaros.",
  },
  {
    q: "¿Quitáis manchas y olores de sofás y tapicerías?",
    a: "Sí. Tratamos manchas y olores con productos específicos y comprobamos el resultado antes de terminar. Si una mancha es irreversible, lo decimos antes de empezar.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de alfombras, tapicerías y colchones",
      serviceType: "Limpieza de textiles",
      description:
        "Limpieza de alfombras, sofás, tapicerías, moquetas y colchones a domicilio en Vilassar de Mar, el Maresme y Barcelona.",
      provider: {
        "@type": "LocalBusiness",
        name: "Servilia",
        telephone: "+34660323721",
        email: "servilia@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle Santa María, 14, 3.º 2.ª",
          postalCode: "08340",
          addressLocality: "Vilassar de Mar",
          addressRegion: "Barcelona",
          addressCountry: "ES",
        },
      },
      areaServed: ["Vilassar de Mar", "Maresme", "Barcelona"],
      keywords:
        "limpieza de alfombras a domicilio, limpieza de tapicerías, limpieza de sofás, limpieza de colchones, limpieza de moquetas",
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function ServicioAlfombrasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="flex flex-col gap-20 pb-20">
        {/* Header */}
        <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
            <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
              <Link href="/" className="hover:underline">Inicio</Link>
              <span>/</span>
              <span>Servicios</span>
              <span>/</span>
              <span>Alfombras y tapicerías</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de alfombras, sofás y colchones a domicilio.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de alfombras, tapicerías, sofás y colchones en Barcelona y el Maresme.
              Limpieza en seco o a vapor con productos específicos, para eliminar manchas, ácaros y olores.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de alfombras</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Textiles y tapicerías que limpiamos.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Alfombras", desc: "Limpieza de alfombras de lana, yute o sintéticas, fijas o sueltas, con el método adecuado a cada tejido." },
              { title: "Sofás y sillones", desc: "Limpieza de sofás a domicilio, incluidos sillones, chaise longue y butacas." },
              { title: "Colchones", desc: "Limpieza de colchones a domicilio para eliminar ácaros, manchas y olores." },
              { title: "Tapicerías de sillas", desc: "Limpieza de tapicerías de sillas y bancos, ideal para comedores y oficinas." },
              { title: "Moquetas", desc: "Limpieza de moquetas y alfombras fijas en viviendas, oficinas y locales." },
              { title: "Alfombras y tapicerías en seco", desc: "Tratamiento en seco para piezas delicadas, sin riesgo de encogimiento." },
            ].map((item, idx) => (
              <div key={idx} className="bento-card bg-white flex flex-col gap-3">
                <CheckCircle2 className="w-6 h-6 text-servilia-blue" />
                <h3 className="font-black text-xl">{item.title}</h3>
                <p className="text-black/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Metodología */}
        <section className="bg-servilia-gray/40 py-20 border-y border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
              <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Metodología</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Cómo se limpia cada pieza.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Valoración", desc: "Vemos el tejido, la mancha y el estado de la pieza." },
                { step: "02", title: "Método", desc: "Elegimos limpieza en seco, a vapor o mixta según el material." },
                { step: "03", title: "Tratamiento", desc: "Aplicamos productos específicos y trabajamos la mancha." },
                { step: "04", title: "Secado y revisión", desc: "Secamos y revisamos el resultado contigo antes de terminar." },
              ].map((step, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                  <div className="text-3xl font-black text-servilia-blue">{step.step}</div>
                  <h3 className="text-xl font-black">{step.title}</h3>
                  <p className="text-black/70 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Preguntas frecuentes</span>
            <h2 className="text-3xl font-black">Antes de pedir presupuesto.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faq.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-3">
                <h3 className="text-lg font-black">{item.q}</h3>
                <p className="text-black/70 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-servilia-dark text-white rounded-3xl p-10 sm:p-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-black">¿Tienes una alfombra o un sofá que limpiar?</h2>
              <p className="text-white/70">Limpieza de tapicerías y colchones en Barcelona y el Maresme.</p>
            </div>
            <Link href="/presupuesto" className="bg-servilia-yellow text-servilia-dark font-bold px-8 py-4 rounded-2xl hover:bg-yellow-300 transition-colors inline-flex items-center gap-2 shrink-0">
              <span>Solicitar presupuesto</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
