import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de fin de alquiler y mudanza — Servilia",
  description:
    "Limpieza de fin de alquiler, pre y post mudanza, y preparación para vender o alquilar en Barcelona y el Maresme. Dejamos la vivienda lista para la entrega de llaves.",
  keywords: [
    "limpieza fin de alquiler",
    "limpieza piso fin de alquiler",
    "limpieza para mudanza",
    "limpieza de mudanza",
    "limpieza antes de mudanza",
    "limpieza después de mudanza",
    "limpieza pre mudanza",
    "limpieza post mudanza",
    "limpieza profunda de mudanza",
    "servicio de limpieza de mudanza",
    "limpieza para vender una casa rápido",
    "limpieza de fin de obra",
  ],
};

const faq = [
  {
    q: "¿Qué incluye una limpieza de fin de alquiler?",
    a: "Limpieza completa de la vivienda para la entrega de llaves: suelos, paredes, cocina, baños, armarios y cristales. El alcance se fija por escrito tras la visita.",
  },
  {
    q: "¿La limpieza de mudanza se hace antes o después?",
    a: "Hacemos las dos: limpieza pre mudanza con la casa vacía y limpieza post mudanza para dejar la vivienda lista antes de entrar.",
  },
  {
    q: "¿Me puede ayudar a recuperar la fianza?",
    a: "Una limpieza de fin de alquiler a fondo ayuda a entregar la vivienda en el estado pactado. Te damos un parte con las tareas realizadas.",
  },
  {
    q: "¿Hacéis limpieza para vender un piso?",
    a: "Sí. Preparamos la vivienda para fotos y visitas, para que se vea cuidada y lista para vender o alquilar cuanto antes.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de fin de alquiler y mudanza",
      serviceType: "Limpieza de fin de alquiler",
      description:
        "Limpieza de fin de alquiler, pre y post mudanza y preparación para vender o alquilar en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza fin de alquiler, limpieza para mudanza, limpieza pre mudanza, limpieza post mudanza, limpieza para vender una casa",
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

export default function ServicioFinDeAlquilerPage() {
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
              <span>Fin de alquiler y mudanza</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de fin de alquiler y mudanza.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de fin de alquiler, pre y post mudanza y preparación para vender o alquilar.
              Dejamos la vivienda lista para la entrega de llaves, en Barcelona y el Maresme.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de fin de alquiler</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Momentos en los que te ayudamos.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Fin de alquiler", desc: "Limpieza de fin de alquiler para entregar la vivienda en el estado pactado y facilitar la devolución de la fianza." },
              { title: "Pre mudanza", desc: "Limpieza antes de mudanza con la casa vacía, para entrar en una vivienda limpia." },
              { title: "Post mudanza", desc: "Limpieza después de mudanza: polvo de cajas, suelos y rincones tras el traslado." },
              { title: "Preparación para vender", desc: "Limpieza para vender una casa rápido: lista para fotos y visitas." },
              { title: "Limpieza a fondo", desc: "Limpieza profunda de cocina, baños, armarios, cristales y zonas de difícil acceso." },
              { title: "Fin de obra y reforma", desc: "Si ha habido reforma, añadimos limpieza de fin de obra para retirar polvo y restos." },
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
                { step: "01", title: "Visita", desc: "Vemos la vivienda, el estado y la fecha de entrega de llaves." },
                { step: "02", title: "Alcance", desc: "Definimos tareas y precio por escrito, según el momento de la mudanza." },
                { step: "03", title: "Ejecución", desc: "Limpiamos con la vivienda vacía o tras el traslado, según acordemos." },
                { step: "04", title: "Parte de trabajo", desc: "Te entregamos un parte con las tareas realizadas para la entrega." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Entregas o cambias de casa?</h2>
              <p className="text-white/70">Limpieza de fin de alquiler y mudanza en Barcelona y el Maresme.</p>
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
