import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de gimnasios y centros deportivos — Servilia",
  description:
    "Limpieza y desinfección de gimnasios en Barcelona y el Maresme: salas, máquinas, vestuarios y zonas comunes. Planes diarios y desinfección periódica.",
  keywords: [
    "limpieza de gimnasios",
    "limpieza de gimnasios barcelona",
    "limpieza gimnasios barcelona",
    "limpieza para gimnasios",
    "empresa limpieza gimnasios",
    "empresas de limpieza de gimnasios",
    "empresas de limpieza para gimnasios",
    "servicio de limpieza para gimnasios",
    "limpieza en gimnasios",
  ],
};

const faq = [
  {
    q: "¿Cada cuánto se desinfectan las máquinas?",
    a: "En horas punta recomendamos refuerzos diarios; el plan se fija según la ocupación y el tamaño del gimnasio.",
  },
  {
    q: "¿Usáis productos adecuados para superficies deportivas?",
    a: "Sí. Elegimos productos que limpian sin dañar máquinas, suelos técnicos ni tapicerías.",
  },
  {
    q: "¿Podéis limpiar fuera del horario de apertura?",
    a: "Sí. Trabajamos antes de abrir o después de cerrar para no molestar a los socios.",
  },
  {
    q: "¿Incluís vestuarios y duchas?",
    a: "Sí. Los vestuarios y duchas tienen un tratamiento específico contra humedad y hongos.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de gimnasios",
      "serviceType": "Limpieza de instalaciones deportivas",
      "description": "Limpieza y desinfección de salas, máquinas y vestuarios para gimnasios en Vilassar de Mar, el Maresme y Barcelona.",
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
      "keywords": "limpieza de gimnasios, limpieza de gimnasios barcelona, limpieza gimnasios barcelona, limpieza para gimnasios, empresa limpieza gimnasios, empresas de limpieza de gimnasios"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cada cuánto se desinfectan las máquinas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "En horas punta recomendamos refuerzos diarios; el plan se fija según la ocupación y el tamaño del gimnasio."
          }
        },
        {
          "@type": "Question",
          "name": "¿Usáis productos adecuados para superficies deportivas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Elegimos productos que limpian sin dañar máquinas, suelos técnicos ni tapicerías."
          }
        },
        {
          "@type": "Question",
          "name": "¿Podéis limpiar fuera del horario de apertura?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Trabajamos antes de abrir o después de cerrar para no molestar a los socios."
          }
        },
        {
          "@type": "Question",
          "name": "¿Incluís vestuarios y duchas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Los vestuarios y duchas tienen un tratamiento específico contra humedad y hongos."
          }
        }
      ]
    }
  ]
};

export default function ServicioGimnasiosPage() {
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
              <span>Gimnasios</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de gimnasios y centros deportivos.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza y desinfección de salas, máquinas, vestuarios y zonas comunes para gimnasios y centros deportivos en Barcelona y el Maresme.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de gimnasios</span>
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
              { title: "Salas y máquinas", desc: "Desinfección de máquinas, mancuernas y superficies de contacto." },
              { title: "Vestuarios y duchas", desc: "Limpieza profunda de vestuarios, duchas y taquillas." },
              { title: "Suelos y espejos", desc: "Fregado de suelos deportivos y limpieza de espejos sin marcas." },
              { title: "Recepción y acceso", desc: "Mostrador, tornos y zonas de entrada cuidadas." },
              { title: "Cristales", desc: "Ventanas y cristaleras de salas y accesos." },
              { title: "Desinfección periódica", desc: "Refuerzos de desinfección en horas punta y cierres." },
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
                { step: "01", title: "Visita", desc: "Vemos las salas, los vestuarios y los horarios de mayor uso." },
                { step: "02", title: "Plan", desc: "Definimos frecuencias y refuerzos de desinfección por escrito." },
                { step: "03", title: "Equipo", desc: "Personal fijo y productos adecuados para superficies deportivas." },
                { step: "04", title: "Seguimiento", desc: "Ajustamos el plan según la ocupación del gimnasio." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu gimnasio necesita un plan de limpieza?</h2>
              <p className="text-white/70">Limpieza y desinfección de gimnasios en Barcelona y el Maresme.</p>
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
