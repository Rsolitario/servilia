import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de oficinas y despachos en Barcelona y Maresme — Servilia",
  description:
    "Limpieza de oficinas y despachos en Barcelona y el Maresme, fuera de horario y con protocolo de llaves. Limpieza por horas, de noche y a fondo con presupuesto claro.",
  keywords: [
    "limpieza de oficinas",
    "limpieza oficinas barcelona",
    "limpieza de oficinas barcelona",
    "empresa limpieza oficinas barcelona",
    "servicio limpieza oficinas barcelona",
    "limpieza de oficinas y despachos",
    "limpieza de despachos",
    "limpieza oficinas por horas",
    "limpieza de oficinas por horas",
    "limpieza de oficinas de noche",
    "limpieza oficinas de noche",
    "limpieza profesional oficinas",
    "limpieza profunda oficinas",
    "limpieza general oficinas",
    "limpieza para oficinas",
    "limpieza de oficinas y locales",
  ],
};

const faq = [
  {
    q: "¿Podéis limpiar fuera del horario de oficina?",
    a: "Sí. La limpieza de oficinas de noche o antes de abrir es la modalidad habitual, con un protocolo de llaves y accesos acordado con la empresa.",
  },
  {
    q: "¿Cómo se calcula el precio de la limpieza de oficinas?",
    a: "Por metros, número de puestos, baños y frecuencia. Tras la visita te damos un presupuesto por escrito, también si buscas limpieza de oficinas por horas.",
  },
  {
    q: "¿Hacéis limpieza de oficinas y despachos pequeños?",
    a: "Sí. Trabajamos desde despachos y oficinas pequeñas hasta plantas completas, con un plan adaptado a cada espacio.",
  },
  {
    q: "¿Incluís limpieza profunda de oficinas?",
    a: "Sí. Además del mantenimiento, hacemos limpieza profunda de oficinas: moquetas, tapicerías, cristales y zonas de difícil acceso.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Limpieza de oficinas y despachos",
      serviceType: "Limpieza de oficinas",
      description:
        "Limpieza de oficinas y despachos fuera de horario, por horas o a fondo, en Vilassar de Mar, el Maresme y Barcelona.",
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
        "limpieza de oficinas, limpieza oficinas barcelona, limpieza de oficinas y despachos, limpieza oficinas por horas, limpieza de oficinas de noche",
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

export default function ServicioOficinasPage() {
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
              <span>Oficinas y despachos</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de oficinas y despachos, sin interrumpir tu actividad.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpiamos fuera de horario, con un protocolo de llaves y accesos, para que el equipo llegue cada día a un espacio listo. Limpieza de oficinas por horas, de noche o a fondo.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de oficinas</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Qué incluye */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Qué incluye</span>
            <h2 className="text-3xl font-black">Zonas y tareas del plan para oficinas.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Puestos de trabajo y despachos", desc: "Limpieza de escritorios, pantallas y mobiliario de oficina." },
              { title: "Salas de reuniones", desc: "Mesas de juntas, cristales y orden impecable para visitas." },
              { title: "Aseos y office", desc: "Desinfección profunda de sanitarios, grifería y zona de cocina/cafetera." },
              { title: "Suelos y moquetas", desc: "Aspirado profesional y fregado adaptado a cada tipo de pavimento." },
              { title: "Cristales interiores", desc: "Mamparas, ventanas y superficies acristaladas sin huellas." },
              { title: "Recepción y zonas comunes", desc: "El primer impacto visual cuidado para tus clientes." }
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
              <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                <div className="text-3xl font-black text-servilia-blue">01</div>
                <h3 className="text-xl font-black">Visita</h3>
                <p className="text-black/70 text-sm">Vemos el espacio y los accesos con el responsable.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                <div className="text-3xl font-black text-servilia-blue">02</div>
                <h3 className="text-xl font-black">Plan</h3>
                <p className="text-black/70 text-sm">Tareas, frecuencia y horario detallados por escrito.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                <div className="text-3xl font-black text-servilia-blue">03</div>
                <h3 className="text-xl font-black">Equipo</h3>
                <p className="text-black/70 text-sm">Personas fijas asignadas a tu oficina.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                <div className="text-3xl font-black text-servilia-blue">04</div>
                <h3 className="text-xl font-black">Seguimiento</h3>
                <p className="text-black/70 text-sm">Un contacto directo para cualquier cambio o necesidad.</p>
              </div>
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu oficina necesita un plan de limpieza?</h2>
              <p className="text-white/70">Limpieza de oficinas y despachos en Barcelona y el Maresme.</p>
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
