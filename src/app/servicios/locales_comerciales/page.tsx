import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de locales comerciales en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de local comercial en Barcelona y el Maresme: escaparates, cristales de fachada, suelos, aseos y trastienda. Plan adaptado a tu horario de apertura, presupuesto por escrito y sin interrumpir tu actividad.",
  keywords: [
    "limpieza de local comercial",
    "limpieza energetica local comercial",
    "limpieza comercial oficinas",
    "limpieza de oficinas y locales",
    "limpieza cristales fachada",
    "limpieza de cristales y fachadas",
    "limpieza de cristales y ventanas",
    "limpieza de escaparates",
    "limpieza de suelos de local comercial",
    "limpieza de tiendas",
  ],
};

const faq = [
  {
    q: "¿Se puede limpiar fuera del horario comercial?",
    a: "Sí. El horario se acuerda en el plan para no interrumpir la actividad del negocio: antes de abrir, después de cerrar o en los días de descanso.",
  },
  {
    q: "¿Qué frecuencia recomendáis para un local comercial?",
    a: "Depende del tránsito y del tipo de negocio. Proponemos desde una limpieza semanal hasta varias veces por semana o diaria, siempre por escrito.",
  },
  {
    q: "¿Cómo se gestionan las llaves y los accesos?",
    a: "Con un protocolo de llaves y accesos acordado con el responsable del local, para que la limpieza se haga aunque la tienda esté cerrada.",
  },
  {
    q: "¿Limpiáis escaparates y cristales de fachada?",
    a: "Sí. Incluimos limpieza de escaparates, vitrinas y cristales de fachada, además de la limpieza interior del local comercial.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de locales comerciales",
      serviceType: "Limpieza comercial",
      description:
        "Limpieza de locales comerciales y tiendas en Vilassar de Mar, el Maresme y Barcelona: escaparates, cristales de fachada, suelos, aseos y trastienda.",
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
        "limpieza de local comercial, limpieza comercial, limpieza de escaparates, limpieza cristales fachada, limpieza de tiendas",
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

export default function ServicioLocalComercialesPage() {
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
              <span>Locales comerciales</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de locales comerciales, sin interrumpir tu actividad.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza de local comercial y tiendas con un plan que respeta tus horas de apertura y la
              imagen de tu espacio: escaparates, cristales de fachada, suelos, aseos y trastienda.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto para mi local</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Zonas y tareas del plan para locales comerciales.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Escaparates y cristales", desc: "Limpieza de escaparates, vitrinas y cristales de fachada para una imagen impecable desde la calle." },
              { title: "Suelos y moquetas", desc: "Aspirado profesional y fregado adaptado a cada pavimento, incluida la limpieza de suelos de local comercial." },
              { title: "Aseos y zonas de personal", desc: "Desinfección profunda de sanitarios, grifería y zona de tránsito del personal." },
              { title: "Zonas de tránsito y mostradores", desc: "Limpieza de pasillos, mostradores y áreas de entrada, las más visibles para el cliente." },
              { title: "Trastienda y almacén", desc: "Organización y limpieza de la zona de recepción y almacenamiento del local." },
              { title: "Papeleras y rincones", desc: "Vaciado de papeleras y repaso de rincones y zonas de paso menos visibles." },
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
                { step: "01", title: "Visita", desc: "Vemos el local comercial, los accesos y el estado de escaparates y suelos." },
                { step: "02", title: "Plan", desc: "Tareas, frecuencia y horario detallados por escrito, adaptados a tu apertura." },
                { step: "03", title: "Equipo", desc: "Personas fijas asignadas al local, con protocolo de llaves y accesos." },
                { step: "04", title: "Seguimiento", desc: "Un contacto directo para cualquier cambio o necesidad del negocio." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Hablamos de tu local comercial?</h2>
              <p className="text-white/70">Limpieza de tiendas y locales en Barcelona y el Maresme.</p>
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
