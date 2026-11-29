import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de restaurantes y bares en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de restaurantes y bares en Barcelona y el Maresme: cocinas, campanas, sala y baños. Limpieza diaria y profunda fuera del horario de servicio.",
  keywords: [
    "limpieza de restaurantes",
    "limpieza restaurantes barcelona",
    "limpieza de restaurantes barcelona",
    "limpieza para restaurantes",
    "empresa de limpieza para restaurantes",
    "servicio de limpieza para restaurantes",
    "limpieza de bares",
    "limpieza de bares y restaurantes",
    "limpieza profunda de restaurantes",
    "limpieza cocinas de restaurantes",
    "limpieza de campanas de restaurantes",
    "limpieza y desinfeccion restaurantes",
    "limpieza trampas de grasa restaurantes",
    "plan de limpieza para restaurantes",
  ],
};

const faq = [
  {
    q: "¿Trabajáis fuera del horario del restaurante?",
    a: "Sí. Limpiamos antes de abrir, después de cerrar o en las horas muertas, para no interrumpir el servicio.",
  },
  {
    q: "¿Limpiáis campanas y trampas de grasa?",
    a: "Sí. La limpieza de campanas de restaurantes y las trampas de grasa forma parte del plan profundo.",
  },
  {
    q: "¿Podéis hacer limpieza diaria y limpieza profunda?",
    a: "Sí. Combinamos una limpieza diaria de sala y baños con limpiezas profundas periódicas de cocina.",
  },
  {
    q: "¿Usáis productos aptos para contacto con alimentos?",
    a: "Sí. Usamos productos y dosificación adecuados para cocina y superficies de trabajo.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de restaurantes y bares",
      "serviceType": "Limpieza de restauración",
      "description": "Limpieza diaria y profunda de restaurantes y bares, cocinas, campanas y salas en Vilassar de Mar, el Maresme y Barcelona.",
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
      "keywords": "limpieza de restaurantes, limpieza restaurantes barcelona, limpieza de restaurantes barcelona, limpieza para restaurantes, empresa de limpieza para restaurantes, servicio de limpieza para restaurantes"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Trabajáis fuera del horario del restaurante?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Limpiamos antes de abrir, después de cerrar o en las horas muertas, para no interrumpir el servicio."
          }
        },
        {
          "@type": "Question",
          "name": "¿Limpiáis campanas y trampas de grasa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. La limpieza de campanas de restaurantes y las trampas de grasa forma parte del plan profundo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Podéis hacer limpieza diaria y limpieza profunda?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Combinamos una limpieza diaria de sala y baños con limpiezas profundas periódicas de cocina."
          }
        },
        {
          "@type": "Question",
          "name": "¿Usáis productos aptos para contacto con alimentos?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Usamos productos y dosificación adecuados para cocina y superficies de trabajo."
          }
        }
      ]
    }
  ]
};

export default function ServicioRestaurantesPage() {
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
              <span>Restaurantes y bares</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de restaurantes y bares, sin parar el servicio.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza diaria y profunda de cocinas, salas y cámaras para restaurantes y bares en Barcelona y el Maresme. Trabajamos fuera del horario de servicio para no interrumpir tu actividad.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de restaurantes</span>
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
              { title: "Cocinas y planchas", desc: "Desengrase de planchas, freidoras, hornos y superficies de trabajo." },
              { title: "Campanas y filtros", desc: "Limpieza de campanas de restaurantes y filtros para evitar grasas y riesgos." },
              { title: "Sala, mesas y barra", desc: "Limpieza de mesas, sillas, barra y suelos entre servicios." },
              { title: "Baños", desc: "Desinfección de sanitarios, grifería y dispensadores." },
              { title: "Cámaras y almacén", desc: "Limpieza de cámaras frigoríficas, estanterías y zonas de almacenamiento." },
              { title: "Limpieza profunda", desc: "Limpieza profunda de restaurantes: suelos, rejillas, trampas de grasa y rincones." },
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
                { step: "01", title: "Valoración", desc: "Vemos la cocina, la sala y el volumen de servicio." },
                { step: "02", title: "Plan y horario", desc: "Definimos tareas y horario fuera de servicio por escrito." },
                { step: "03", title: "Equipo", desc: "Personas fijas y productos adecuados para contacto con alimentos." },
                { step: "04", title: "Revisión", desc: "Comprobamos el resultado y ajustamos el plan si hace falta." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu restaurante necesita un plan de limpieza?</h2>
              <p className="text-white/70">Limpieza de restaurantes y bares en Barcelona y el Maresme.</p>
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
