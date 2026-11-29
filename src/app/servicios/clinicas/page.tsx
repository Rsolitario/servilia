import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Limpieza de clínicas y centros sanitarios — Servilia",
  description:
    "Limpieza y desinfección de clínicas en Barcelona y el Maresme: consultas, salas de espera, baños y zonas clínicas. Protocolos y personal formado.",
  keywords: [
    "limpieza de clinicas",
    "limpieza en clinicas",
    "limpieza clinicas y hospitales",
    "limpieza de clinicas y hospitales",
    "limpieza en clinicas y hospitales",
    "limpieza en clinicas privadas",
    "limpieza y desinfeccion en clinicas",
    "limpieza y desinfeccion en clinicas veterinarias",
    "empresa de limpieza de clinicas",
    "empresa de limpieza para clinicas",
    "empresas de limpieza en clinicas",
    "personal de limpieza en clinicas",
    "limpieza para clinicas",
    "limpieza de areas clinicas",
    "limpieza hospitalaria",
  ],
};

const faq = [
  {
    q: "¿Seguís protocolos de limpieza sanitaria?",
    a: "Sí. Adaptamos el plan al protocolo del centro y a las zonas de mayor riesgo.",
  },
  {
    q: "¿Qué productos usáis?",
    a: "Productos desinfectantes adecuados para superficies clínicas, con dosificación controlada.",
  },
  {
    q: "¿El personal mantiene la confidencialidad?",
    a: "Sí. El equipo está formado para trabajar en entornos sanitarios y respetar la privacidad.",
  },
  {
    q: "¿Podéis limpiar clínicas veterinarias?",
    a: "Sí. También cubrimos limpieza y desinfección de clínicas veterinarias.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "name": "Limpieza de clínicas y centros sanitarios",
      "serviceType": "Limpieza sanitaria",
      "description": "Limpieza y desinfección de consultas, salas de espera y zonas clínicas en Vilassar de Mar, el Maresme y Barcelona.",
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
      "keywords": "limpieza de clinicas, limpieza en clinicas, limpieza clinicas y hospitales, limpieza de clinicas y hospitales, limpieza en clinicas y hospitales, limpieza en clinicas privadas"
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Seguís protocolos de limpieza sanitaria?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. Adaptamos el plan al protocolo del centro y a las zonas de mayor riesgo."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué productos usáis?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Productos desinfectantes adecuados para superficies clínicas, con dosificación controlada."
          }
        },
        {
          "@type": "Question",
          "name": "¿El personal mantiene la confidencialidad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. El equipo está formado para trabajar en entornos sanitarios y respetar la privacidad."
          }
        },
        {
          "@type": "Question",
          "name": "¿Podéis limpiar clínicas veterinarias?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sí. También cubrimos limpieza y desinfección de clínicas veterinarias."
          }
        }
      ]
    }
  ]
};

export default function ServicioClinicasPage() {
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
              <span>Clínicas y centros sanitarios</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Limpieza de clínicas y centros sanitarios.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              Limpieza y desinfección de consultas, salas de espera y zonas clínicas para clínicas, dentales y veterinarias en Barcelona y el Maresme.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Pedir presupuesto de limpieza de clínicas</span>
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
              { title: "Consultas y gabinetes", desc: "Limpieza y desinfección de camillas, sillones y superficies clínicas." },
              { title: "Salas de espera", desc: "Asientos, mostrador y zonas de contacto frecuente." },
              { title: "Baños", desc: "Desinfección de sanitarios, grifería y dispensadores." },
              { title: "Superficies de contacto", desc: "Pomos, interruptores, teclados y barandillas." },
              { title: "Suelos", desc: "Fregado y desinfección de suelos en zonas clínicas." },
              { title: "Zonas clínicas y residuos", desc: "Gestión de residuos según el protocolo del centro." },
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
                { step: "01", title: "Visita", desc: "Vemos las zonas, los protocolos y el flujo de pacientes." },
                { step: "02", title: "Plan", desc: "Definimos tareas, productos y frecuencias por escrito." },
                { step: "03", title: "Equipo", desc: "Personal formado en limpieza sanitaria y confidencialidad." },
                { step: "04", title: "Seguimiento", desc: "Revisión periódica y ajuste del protocolo." },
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
              <h2 className="text-2xl sm:text-3xl font-black">¿Tu clínica necesita un plan de limpieza?</h2>
              <p className="text-white/70">Limpieza y desinfección de clínicas en Barcelona y el Maresme.</p>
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
