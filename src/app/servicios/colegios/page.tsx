import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de colegios y escuelas en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de colegios y escuelas en Barcelona y el Maresme: aulas, baños, patios y comedores. Trabajamos fuera del horario lectivo con productos adecuados.",
  keywords: [
    "limpieza de colegios",
    "limpieza colegios barcelona",
    "limpieza de colegios barcelona",
    "limpieza para colegios",
    "limpieza para colegios privados",
    "limpieza en colegios privados",
    "limpieza en colegios publicos",
    "empresa de limpieza colegios barcelona",
    "limpieza de colegios y oficinas",
    "limpieza colegios mataro",
    "limpieza colegios terrassa",
    "limpieza en colegios",
  ],
};

const faq = [
  {
    q: "¿Trabajáis fuera del horario lectivo?",
    a: "Sí. Limpiamos antes de la entrada, después de la salida o en periodos sin alumnos.",
  },
  {
    q: "¿Usáis productos sin tóxicos?",
    a: "Sí. Usamos productos y dosificación adecuados para entornos infantiles.",
  },
  {
    q: "¿Hacéis desinfección de aulas y baños?",
    a: "Sí. Incluimos desinfección de superficies de contacto y baños según el plan.",
  },
  {
    q: "¿Cubrís campamentos y verano?",
    a: "Sí. Podemos cubrir limpiezas de verano, campamentos y periodos vacacionales.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de colegios y escuelas",
      "serviceType": "Limpieza de centros educativos",
      "description": "Limpieza de aulas, baños, patios y comedores para colegios y escuelas en Vilassar de Mar, el Maresme y Barcelona.",
      "provider": {
        "@type": "LocalBusiness",
        "name": "Servilia",
        "telephone": "+34660323721",
        "email": "servilia@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Calle Santa María, 14, 3.º 2.ª",
          "postalCode": "08340",
          "addressLocality": "Vilassar de Mar",
          "addressRegion": "Barcelona",
          "addressCountry": "ES"
        }
      },
      "areaServed": [
        "Vilassar de Mar",
        "Maresme",
        "Barcelona"
      ],
      "keywords": "limpieza de colegios, limpieza colegios barcelona, limpieza de colegios barcelona, limpieza para colegios, limpieza para colegios privados, limpieza en colegios privados"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Trabajáis fuera del horario lectivo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Limpiamos antes de la entrada, después de la salida o en periodos sin alumnos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Usáis productos sin tóxicos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Usamos productos y dosificación adecuados para entornos infantiles."
          }
        },
        {
          "@type": "Question",
          "name": "¿Hacéis desinfección de aulas y baños?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Incluimos desinfección de superficies de contacto y baños según el plan."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cubrís campamentos y verano?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Podemos cubrir limpiezas de verano, campamentos y periodos vacacionales."
          }
        }
      ]
    }
  ]
};

export default function ServicioColegiosPage() {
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
              <span>Colegios y escuelas</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de colegios, escuelas y centros educativos.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de aulas, patios, baños y comedores para colegios y centros educativos en Barcelona y el Maresme, fuera del horario lectivo y con productos adecuados.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de colegios</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Zonas y tareas del plan.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Aulas y despachos", desc: "Limpieza de aulas, mesas, sillas y zonas de trabajo del profesorado." },
              { title: "Baños y vestuarios", desc: "Desinfección de sanitarios, grifería y vestuarios." },
              { title: "Patios y accesos", desc: "Barrido de patios, entradas y zonas de juego." },
              { title: "Comedor y cocina", desc: "Limpieza de comedor, mesas y superficies de cocina." },
              { title: "Cristales y suelos", desc: "Ventanas, cristaleras y suelos de zonas comunes." },
              { title: "Desinfección", desc: "Desinfección de superficies de contacto en aulas y pasillos." },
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
                { step: "01", title: "Visita", desc: "Vemos las zonas, los accesos y el calendario escolar." },
                { step: "02", title: "Plan por zonas", desc: "Definimos tareas y frecuencias para aulas, baños y patio." },
                { step: "03", title: "Equipo", desc: "Personal fijo y productos adecuados para centros educativos." },
                { step: "04", title: "Seguimiento", desc: "Un contacto directo para incidencias y refuerzos." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Necesitas limpieza para tu colegio?</h2>
              <p className="text-white/70">Limpieza de centros educativos en Barcelona y el Maresme.</p>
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
