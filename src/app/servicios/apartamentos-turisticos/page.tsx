import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza para Airbnb y apartamentos turísticos — Servilia",
  description:
    "Limpieza para Airbnb y apartamentos turísticos en Barcelona y el Maresme: limpieza entre huéspedes, cambio de ropa de cama, reposición y revisión con parte de incidencias.",
  keywords: [
    "limpieza para airbnb",
    "limpieza airbnb",
    "limpieza airbnb barcelona",
    "limpieza apartamentos airbnb",
    "limpieza de airbnb",
    "empresa limpieza airbnb",
    "servicio limpieza airbnb",
    "limpieza airbnb precio",
    "airbnb limpieza antes de la salida",
    "limpieza entre huéspedes",
    "limpieza apartamento turistico",
    "limpieza de pisos airbnb",
    "limpieza vacacional",
  ],
};

const faq = [
  {
    q: "¿Cómo funciona la limpieza entre huéspedes?",
    a: "Entramos entre la salida y la entrada, limpiamos según checklist, cambiamos la ropa de cama y las toallas y dejamos el apartamento listo para el siguiente huésped.",
  },
  {
    q: "¿Cambiáis la ropa de cama y las toallas?",
    a: "Sí. El cambio de ropa de cama y toallas forma parte del servicio de limpieza para Airbnb, con reposición de amenities si lo necesitas.",
  },
  {
    q: "¿Podéis cubrir varias salidas el mismo día?",
    a: "Sí. Organizamos el planning por salidas y podemos cubrir varios apartamentos turísticos el mismo día en el Maresme y Barcelona.",
  },
  {
    q: "¿Cobráis por salida o por horas?",
    a: "Trabajamos con una tarifa por salida según el tamaño del apartamento y el nivel de servicio. Te la damos por escrito antes de empezar.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza para Airbnb y apartamentos turísticos",
      serviceType: "Limpieza de alojamientos turísticos",
      description:
        "Limpieza entre huéspedes para Airbnb y apartamentos turísticos en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza para airbnb, limpieza entre huéspedes, limpieza apartamentos turísticos, limpieza airbnb barcelona",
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

export default function ServicioApartamentosTuristicosPage() {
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
              <span>Apartamentos turísticos</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza para Airbnb y apartamentos turísticos.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza entre huéspedes en Barcelona y el Maresme: cambio de ropa de cama y toallas,
              reposición de amenities, revisión y parte de incidencias para que cada entrada esté lista.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza para Airbnb</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">El servicio de limpieza entre huéspedes.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Limpieza entre huéspedes", desc: "Limpieza completa del apartamento turístico entre la salida y la siguiente entrada." },
              { title: "Ropa de cama y toallas", desc: "Cambio de sábanas y toallas y preparación de la cama para el nuevo huésped." },
              { title: "Cocina y baño", desc: "Repaso de cocina, electrodomésticos, sanitarios y grifería con productos adecuados." },
              { title: "Reposición de amenities", desc: "Reposición de papel, jabón y básicos de bienvenida según tu checklist." },
              { title: "Revisión y parte de incidencias", desc: "Revisamos el estado del piso y te enviamos un parte con incidencias o desperfectos." },
              { title: "Limpieza a fondo entre temporadas", desc: "Limpieza profunda de colchones, tapicerías y zonas de difícil acceso al cambiar de temporada." },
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
                { step: "01", title: "Alta del piso", desc: "Vemos el apartamento, los accesos y el checklist de cada salida." },
                { step: "02", title: "Checklist", desc: "Definimos tareas, ropa de cama y reposición por escrito." },
                { step: "03", title: "Planning", desc: "Organizamos las salidas y entradas para no dejar huecos." },
                { step: "04", title: "Parte de incidencias", desc: "Te avisamos de cualquier desperfecto o falta de stock." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Gestionas uno o varios apartamentos?</h2>
              <p className="text-white/70">Limpieza para Airbnb en Barcelona y el Maresme.</p>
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
