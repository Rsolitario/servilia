import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de naves industriales en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de naves industriales, fábricas y almacenes en Barcelona y el Maresme: suelos, techos, maquinaria y zonas de paso, sin parar la producción.",
  keywords: [
    "limpieza de naves industriales",
    "limpieza naves industriales barcelona",
    "limpieza de naves industriales barcelona",
    "limpieza en naves industriales",
    "empresa limpieza naves industriales",
    "limpieza nave industrial",
    "limpieza nave industrial suelo",
    "precio limpieza nave industrial",
    "limpieza de techos de naves industriales",
    "limpieza industrial",
    "limpieza industrial barcelona",
    "empresa limpieza industrial barcelona",
    "limpieza industrial de fabricas",
    "limpieza industrial de maquinaria",
    "limpieza industrial y comercial",
  ],
};

const faq = [
  {
    q: "¿Podéis limpiar sin parar la producción?",
    a: "Sí. Organizamos turnos, fines de semana o paradas puntuales según la actividad.",
  },
  {
    q: "¿Limpiáis maquinaria y techos?",
    a: "Sí. Incluimos limpieza de maquinaria, techos y estructuras con los medios adecuados.",
  },
  {
    q: "¿Cómo se calcula el precio?",
    a: "Por metros cuadrados, altura, estado y frecuencia. Te damos un precio por escrito tras la visita.",
  },
  {
    q: "¿Gestionáis residuos industriales?",
    a: "Adaptamos la retirada de residuos al protocolo de la empresa y a la normativa aplicable.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de naves industriales",
      "serviceType": "Limpieza industrial",
      "description": "Limpieza de naves industriales, fábricas y almacenes, suelos, techos y maquinaria en Vilassar de Mar, el Maresme y Barcelona.",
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
      "keywords": "limpieza de naves industriales, limpieza naves industriales barcelona, limpieza de naves industriales barcelona, limpieza en naves industriales, empresa limpieza naves industriales, limpieza nave industrial"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Podéis limpiar sin parar la producción?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Organizamos turnos, fines de semana o paradas puntuales según la actividad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Limpiáis maquinaria y techos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Incluimos limpieza de maquinaria, techos y estructuras con los medios adecuados."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cómo se calcula el precio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Por metros cuadrados, altura, estado y frecuencia. Te damos un precio por escrito tras la visita."
          }
        },
        {
          "@type": "Question",
          "name": "¿Gestionáis residuos industriales?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Adaptamos la retirada de residuos al protocolo de la empresa y a la normativa aplicable."
          }
        }
      ]
    }
  ]
};

export default function ServicioNavesIndustrialesPage() {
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
              <span>Naves industriales</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de naves industriales y locales técnicos.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de naves industriales, fábricas y almacenes en Barcelona y el Maresme: suelos, techos, maquinaria y zonas de paso, sin interrumpir la producción.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de naves industriales</span>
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
              { title: "Suelos y pasillos", desc: "Barrido y fregado de suelos industriales y zonas de paso." },
              { title: "Techos y estructura", desc: "Limpieza de techos de naves industriales y estructuras vistas." },
              { title: "Maquinaria y líneas", desc: "Limpieza de maquinaria y líneas de producción con el equipo adecuado." },
              { title: "Almacén y estanterías", desc: "Limpieza de estanterías, palés y zonas de almacenamiento." },
              { title: "Vestuarios y office", desc: "Limpieza de vestuarios, aseos y zonas de descanso." },
              { title: "Limpieza especializada", desc: "Desengrase, aspiración industrial y tratamiento de suelos técnicos." },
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
                { step: "01", title: "Visita", desc: "Vemos la nave, la actividad y las zonas críticas." },
                { step: "02", title: "Plan", desc: "Definimos tareas, turnos y medios por escrito." },
                { step: "03", title: "Ejecución", desc: "Trabajamos por turnos o en paradas para no frenar la producción." },
                { step: "04", title: "Revisión", desc: "Comprobamos el resultado y ajustamos la frecuencia." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu nave necesita una limpieza a fondo?</h2>
              <p className="text-white/70">Limpieza industrial en Barcelona y el Maresme.</p>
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
