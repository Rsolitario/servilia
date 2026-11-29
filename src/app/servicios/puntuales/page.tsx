import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza puntual en Barcelona y Maresme | Fin de obra y cristales — Servilia",
  description:
    "Limpieza puntual en Barcelona y el Maresme: limpieza de fin de obra, limpieza de cristales y ventanas, limpieza a fondo y post-reforma. Precio claro, presupuesto por escrito y respuesta en menos de 1 hora.",
  keywords: [
    "limpieza puntual barcelona",
    "empresa limpieza puntual",
    "servicio de limpieza puntual",
    "limpieza de fin de obra",
    "limpieza fin de obra barcelona",
    "limpieza fin de obra precio",
    "que incluye una limpieza de fin de obra",
    "limpieza de cristales",
    "limpieza cristales barcelona",
    "limpieza cristales oficina",
    "limpieza de cristales y ventanas",
    "limpieza a fondo",
    "limpieza post-reforma",
    "limpieza integral fin de obra",
    "limpieza cristales fachada",
    "limpieza cristales en altura barcelona",
    "limpieza de cristales por horas",
    "limpieza cristales profesional",
    "limpieza de local comercial",
  ],
};

const faq = [
  {
    q: "¿Qué incluye una limpieza de fin de obra?",
    a: "Retiramos polvo fino, restos de materiales, pintura y silicona, y dejamos suelos, cristales y sanitarios listos para usar. El alcance exacto se fija por escrito tras la visita.",
  },
  {
    q: "¿Cuánto cuesta una limpieza de fin de obra?",
    a: "El precio depende de los metros, del estado de la obra y del plazo. Tras una visita te entregamos un presupuesto cerrado por escrito, sin sorpresas.",
  },
  {
    q: "¿Hacéis limpieza de cristales en altura en Barcelona?",
    a: "Sí. Limpiamos cristales y ventanas, fachadas y cristaleras, también en alturas accesibles con los medios adecuados. Hacemos limpieza cristales en altura Barcelona y limpieza de cristales y fachadas. Indícanos la altura y el acceso al pedir presupuesto.",
  },
  {
    q: "¿Puedo pedir una limpieza puntual de oficina o de piso?",
    a: "Sí. Hacemos limpieza puntual de oficinas, pisos y locales comerciales, además de servicios recurrentes si luego necesitas mantenimiento.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza puntual, fin de obra y cristales",
      serviceType: "Limpieza puntual",
      description:
        "Limpieza de fin de obra, limpieza de cristales y ventanas, limpieza a fondo y limpieza post-reforma en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza de fin de obra, limpieza de cristales, limpieza a fondo, limpieza post-reforma, limpieza puntual Barcelona",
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

export default function ServicioPuntualesPage() {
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
              <span>Servicios puntuales</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza puntual en Barcelona: fin de obra, cristales y a fondo.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Una intervención puntual y eficaz para dejar tu espacio listo en un plazo corto. Hacemos
              limpieza de fin de obra, limpieza de cristales y ventanas, limpieza a fondo y
              post-reforma, con precio claro, sin compromiso y respuesta en menos de 1 hora.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza puntual</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Zonas y tareas del servicio puntual.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Limpieza de fin de obra", desc: "Retiramos polvo fino, restos de materiales y pintura. Limpieza fin de obra lista para entrar o alquilar." },
              { title: "Cristales y ventanas", desc: "Limpieza de cristales profesional: cristaleras, mamparas e interiores. Hacemos limpieza cristales fachada y limpieza de cristales por horas." },
              { title: "Limpieza a fondo", desc: "Tratamiento profundo de moquetas, suelos y tapicerías. Incluye limpieza integral fin de obra de oficinas, pisos y locales." },
              { title: "Limpieza post-reforma", desc: "Devolvemos el inmueble a su estado original. Limpieza post-reforma tras obras y remodelaciones." },
              { title: "Limpieza puntual de oficina", desc: "Una limpieza de oficina puntual, sin contrato de mantenimiento, cuando la necesitas." },
              { title: "Desinfección de zonas", desc: "Higienización de superficies y zonas sensibles. Limpieza higiénica y antiséptica." },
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
                { step: "01", title: "Visita", desc: "Vemos el espacio y evaluamos el alcance de la limpieza de fin de obra, cristales o post-reforma." },
                { step: "02", title: "Plan", desc: "Alcance, plazo y precio por escrito para tu aprobación. Sin sorpresas." },
                { step: "03", title: "Equipo", desc: "Personas asignadas a tu limpieza puntual. Equipo local en Vilassar de Mar." },
                { step: "04", title: "Seguimiento", desc: "Un contacto directo para cualquier duda o detalle final. Respuesta en menos de 1 hora." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Hablamos de tu limpieza puntual?</h2>
              <p className="text-white/70">Fin de obra, cristales o limpieza a fondo en Barcelona y el Maresme.</p>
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
