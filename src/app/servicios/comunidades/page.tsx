import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de comunidades de vecinos en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de comunidades de vecinos en Barcelona y el Maresme: portales, escaleras, ascensores y zonas comunes. Calendario fijo, precio claro y partes de trabajo.",
  keywords: [
    "limpieza de comunidades",
    "limpieza comunidades de vecinos",
    "limpieza de comunidades de vecinos",
    "limpieza comunidades barcelona",
    "limpieza de comunidades barcelona",
    "empresa limpieza comunidades barcelona",
    "limpieza de comunidades precio",
    "limpieza comunidades precio",
    "presupuesto limpieza comunidades",
    "limpieza de portales",
    "limpieza de escaleras",
    "limpieza de comunidades de propietarios",
  ],
};

const faq = [
  {
    q: "¿Cómo se calcula el precio de la limpieza de comunidades?",
    a: "Según los metros de portal, escaleras y zonas comunes, el número de plantas y la frecuencia. Tras la visita te damos un presupuesto de limpieza de comunidades por escrito.",
  },
  {
    q: "¿Incluís portales, escaleras y ascensores?",
    a: "Sí. La limpieza de portales, escaleras y ascensores es la base del servicio, junto con cristales, barandillas y buzones.",
  },
  {
    q: "¿Se puede ajustar la frecuencia?",
    a: "Sí. Trabajamos con limpieza semanal, quincenal o diaria según las necesidades de la comunidad de vecinos.",
  },
  {
    q: "¿Os coordináis con el administrador de la finca?",
    a: "Sí. Podemos trabajar con el administrador o con la junta de propietarios, con un parte de trabajo y un contacto directo.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de comunidades de propietarios",
      serviceType: "Limpieza de comunidades",
      description:
        "Limpieza de comunidades de vecinos, portales, escaleras y ascensores en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza de comunidades, limpieza comunidades de vecinos, limpieza de portales, limpieza de escaleras, limpieza comunidades barcelona",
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

export default function ServicioComunidadesPage() {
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
              <span>Comunidades de propietarios</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de comunidades, con calendario y sin sorpresas.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de comunidades de vecinos: portales, escaleras, ascensores y zonas comunes limpios según un plan fijo que la comunidad puede revisar en todo momento.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto para mi comunidad</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Zonas y tareas del plan para comunidades.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Portal y vestíbulo", desc: "Limpieza de suelos, cristales de entrada y felpudos." },
              { title: "Escaleras y rellanos", desc: "Barrido, fregado y limpieza de barandillas." },
              { title: "Ascensores", desc: "Cabina, espejos y botonera desinfectada periódicamente." },
              { title: "Cristales de zonas comunes", desc: "Ventanas de rellanos y accesos despejados." },
              { title: "Garaje y trasteros", desc: "Opcional según las necesidades de la finca." },
              { title: "Buzones y cuartos técnicos", desc: "Superficies limpias y ordenadas." }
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
                { step: "01", title: "Visita", desc: "Vemos el portal, las plantas y las zonas comunes con la comunidad." },
                { step: "02", title: "Calendario", desc: "Fijamos tareas y frecuencia por escrito, con precio claro." },
                { step: "03", title: "Equipo", desc: "Personas fijas asignadas a la finca, con protocolo de llaves." },
                { step: "04", title: "Parte de trabajo", desc: "Dejamos constancia de las tareas y un contacto directo." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu comunidad necesita un plan de limpieza?</h2>
              <p className="text-white/70">Limpieza de comunidades en Barcelona y el Maresme.</p>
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
