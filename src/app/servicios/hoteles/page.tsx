import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de hoteles y alojamientos en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de hoteles en Barcelona y el Maresme: habitaciones, baños, zonas comunes y colchones. Planning por salidas, equipo fijo y control de calidad.",
  keywords: [
    "limpieza de hoteles",
    "limpieza hoteles barcelona",
    "limpieza de hoteles barcelona",
    "limpieza para hoteles",
    "empresa de limpieza hoteles",
    "empresas de limpieza para hoteles",
    "servicio limpieza hoteles",
    "limpieza habitaciones hoteles",
    "limpieza zonas comunes hoteles",
    "limpieza de hoteles housekeeping",
    "limpieza de colchones hoteles",
    "outsourcing limpieza hoteles",
    "personal de limpieza para hoteles",
  ],
};

const faq = [
  {
    q: "¿Cubrís el housekeeping diario?",
    a: "Sí. Podemos cubrir la limpieza diaria de habitaciones y zonas comunes con personal fijo.",
  },
  {
    q: "¿Os encargáis de la ropa de cama?",
    a: "Sí. Cambiamos y reponemos ropa de cama y toallas según el protocolo del hotel.",
  },
  {
    q: "¿Podéis reforzar en temporada alta?",
    a: "Sí. Organizamos refuerzos por temporada y cubrimos picos de ocupación.",
  },
  {
    q: "¿Limpiáis colchones y tapicerías?",
    a: "Sí. Añadimos limpieza de colchones y tapicerías con tratamiento específico.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de hoteles",
      "serviceType": "Limpieza hotelera",
      "description": "Limpieza de habitaciones, zonas comunes y colchones para hoteles y alojamientos en Vilassar de Mar, el Maresme y Barcelona.",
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
      "keywords": "limpieza de hoteles, limpieza hoteles barcelona, limpieza de hoteles barcelona, limpieza para hoteles, empresa de limpieza hoteles, empresas de limpieza para hoteles"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Cubrís el housekeeping diario?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Podemos cubrir la limpieza diaria de habitaciones y zonas comunes con personal fijo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Os encargáis de la ropa de cama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Cambiamos y reponemos ropa de cama y toallas según el protocolo del hotel."
          }
        },
        {
          "@type": "Question",
          "name": "¿Podéis reforzar en temporada alta?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Organizamos refuerzos por temporada y cubrimos picos de ocupación."
          }
        },
        {
          "@type": "Question",
          "name": "¿Limpiáis colchones y tapicerías?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Añadimos limpieza de colchones y tapicerías con tratamiento específico."
          }
        }
      ]
    }
  ]
};

export default function ServicioHotelesPage() {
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
              <span>Hoteles</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de hoteles, habitaciones y zonas comunes.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de habitaciones, baños, pasillos y zonas comunes para hoteles y alojamientos en Barcelona y el Maresme, con planning por salidas y control de calidad.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de hoteles</span>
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
              { title: "Habitaciones", desc: "Limpieza de habitaciones y reposición de amenities según checklist." },
              { title: "Baños", desc: "Desinfección de sanitarios, grifería, espejos y toallas." },
              { title: "Zonas comunes", desc: "Recepción, pasillos, ascensores y zonas de desayuno." },
              { title: "Colchones y tapicerías", desc: "Limpieza de colchones de hoteles, sofás y moquetas." },
              { title: "Cristales", desc: "Ventanas, mamparas y cristaleras de zonas comunes." },
              { title: "Limpieza profunda", desc: "Limpieza profunda por temporada en habitaciones y zonas comunes." },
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
                { step: "01", title: "Visita y checklist", desc: "Vemos el hotel, las plantas y el estándar de cada habitación." },
                { step: "02", title: "Planning", desc: "Organizamos salidas, entradas y refuerzos por temporada." },
                { step: "03", title: "Equipo", desc: "Personal fijo formado en housekeeping y protocolos." },
                { step: "04", title: "Control de calidad", desc: "Revisión por muestreo y parte de incidencias." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Gestionas un hotel o alojamiento?</h2>
              <p className="text-white/70">Limpieza hotelera en Barcelona y el Maresme.</p>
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
