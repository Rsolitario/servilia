import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de fachadas y cristales en altura — Servilia",
  description:
    "Limpieza de fachadas, cristales en altura, ventanas y persianas en Barcelona y el Maresme. Agua a presión, vapor o agua osmotizada y presupuesto por m² sin compromiso.",
  keywords: [
    "limpieza de fachadas",
    "limpieza fachadas barcelona",
    "limpieza de fachadas en altura",
    "limpieza de fachadas de edificios",
    "limpieza de fachadas de casas",
    "limpieza fachadas precio m2",
    "limpieza de fachadas con agua a presión",
    "limpieza de fachadas con vapor",
    "limpieza de cristales y fachadas",
    "limpieza de cristales y fachadas en altura con agua pura",
    "limpieza de ventanas y fachadas",
    "limpieza de cristales en altura barcelona",
    "limpieza de persianas",
    "limpieza de cristales y persianas",
  ],
};

const faq = [
  {
    q: "¿Cómo se limpia una fachada en altura?",
    a: "Con los medios adecuados según la altura y el acceso: pértiga, agua osmotizada o trabajo desde el interior. Valoramos la fachada antes de proponer el método.",
  },
  {
    q: "¿Qué método usáis: agua a presión, vapor u osmotizada?",
    a: "Depende del material. El agua a presión o la hidrolimpiadora van bien para piedra y ladrillo; el vapor y el agua osmotizada, para cristales y acabados delicados.",
  },
  {
    q: "¿Cómo se calcula el precio de la limpieza de fachadas?",
    a: "Por metros cuadrados, altura y estado de la fachada. Tras la valoración te damos un precio por m² por escrito, sin sorpresas.",
  },
  {
    q: "¿Limpiáis también persianas y ventanas?",
    a: "Sí. Además de fachadas y cristales en altura, limpiamos ventanas, persianas y cristaleras de viviendas, comunidades y locales.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de fachadas y cristales en altura",
      serviceType: "Limpieza de fachadas",
      description:
        "Limpieza de fachadas de edificios y casas, cristales en altura, ventanas y persianas en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza de fachadas, limpieza de fachadas en altura, limpieza de cristales y fachadas, limpieza de ventanas y persianas",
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

export default function ServicioFachadasPage() {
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
              <span>Fachadas y cristales</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de fachadas y cristales en altura.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de fachadas de edificios y casas, cristales en altura, ventanas y persianas
              en Barcelona y el Maresme, con el método adecuado a cada material.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de fachadas</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Fachadas y cristales que limpiamos.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Fachadas de edificios", desc: "Limpieza de fachadas de comunidades y edificios, por plantas o completa." },
              { title: "Fachadas de casas", desc: "Limpieza de fachadas de casas y chalets, incluidos paramentos de piedra y ladrillo." },
              { title: "Cristales en altura", desc: "Limpieza de cristales en altura con agua osmotizada o pértiga, sin riesgos." },
              { title: "Ventanas y cristaleras", desc: "Limpieza de ventanas y fachadas, cristaleras y cerramientos de terrazas." },
              { title: "Persianas", desc: "Limpieza de persianas y cristales y persianas de viviendas y locales." },
              { title: "Agua a presión y vapor", desc: "Hidrolimpiadora para piedra y ladrillo; vapor y agua pura para acabados delicados." },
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
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Cómo se organiza el servicio.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Valoración", desc: "Vemos la fachada, la altura, el acceso y el material." },
                { step: "02", title: "Método", desc: "Elegimos agua a presión, vapor u osmotizada y el equipo necesario." },
                { step: "03", title: "Ejecución", desc: "Trabajamos con seguridad, protegiendo ventanas y zonas sensibles." },
                { step: "04", title: "Revisión", desc: "Revisamos el resultado y retiramos restos antes de irnos." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu fachada necesita una limpieza?</h2>
              <p className="text-white/70">Fachadas, cristales en altura y persianas en Barcelona y el Maresme.</p>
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
