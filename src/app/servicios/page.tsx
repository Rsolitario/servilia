import type { Metadata } from "next";
import Link from "next/link";
import { LayoutGrid, Phone, Building, ArrowRight, Home, Sofa, KeyRound, Layers, Truck, UtensilsCrossed, BedDouble, GraduationCap, Dumbbell, Stethoscope, Factory } from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios de limpieza en Barcelona y Maresme — Servilia",
  description:
    "Servicios de limpieza profesional en Vilassar de Mar, el Maresme y Barcelona: limpieza de oficinas y despachos, comunidades de vecinos, garajes, locales comerciales y servicios puntuales de fin de obra y cristales.",
  keywords: [
    "servicios de limpieza",
    "empresa de limpieza",
    "limpieza de oficinas y despachos",
    "limpieza comunidades de vecinos",
    "limpieza de garajes comunitarios",
    "limpieza de local comercial",
    "limpieza fin de obra",
    "limpieza de cristales y ventanas",
    "limpieza puntual barcelona",
    "limpieza de hogar",
    "limpieza de alfombras",
    "limpieza para airbnb",
    "limpieza de fachadas",
    "limpieza fin de alquiler",
    "limpieza de restaurantes",
    "limpieza de hoteles",
    "limpieza de colegios",
    "limpieza de gimnasios",
    "limpieza de clinicas",
    "limpieza de naves industriales",
  ],
};

const servicios = [
  {
    href: "/servicios/oficinas",
    icon: LayoutGrid,
    title: "Oficinas y despachos",
    desc: "Limpieza de oficinas y despachos con protocolo de llaves y fuera de horario.",
  },
  {
    href: "/servicios/comunidades",
    icon: Building,
    title: "Comunidades de propietarios",
    desc: "Limpieza de comunidades de vecinos: portales, escaleras, ascensores y zonas comunes.",
  },
  {
    href: "/servicios/garajes",
    icon: Building,
    title: "Garajes y trasteros",
    desc: "Limpieza de garajes comunitarios y trasteros: plazas, rampas y accesos.",
  },
  {
    href: "/servicios/locales_comerciales",
    icon: Building,
    title: "Locales comerciales",
    desc: "Limpieza de local comercial adaptada al horario y a la actividad del negocio.",
  },
  {
    href: "/servicios/puntuales",
    icon: Phone,
    title: "Servicios puntuales",
    desc: "Limpieza fin de obra, cristales y limpiezas a fondo y puntuales.",
  },
  {
    href: "/servicios/hogar",
    icon: Home,
    title: "Limpieza de hogar",
    desc: "Limpieza de casas y pisos particulares, por horas o a fondo.",
  },
  {
    href: "/servicios/alfombras",
    icon: Sofa,
    title: "Alfombras y tapicerías",
    desc: "Limpieza de alfombras, sofás, tapicerías y colchones a domicilio.",
  },
  {
    href: "/servicios/apartamentos-turisticos",
    icon: KeyRound,
    title: "Apartamentos turísticos",
    desc: "Limpieza para Airbnb y apartamentos turísticos entre huéspedes.",
  },
  {
    href: "/servicios/fachadas",
    icon: Layers,
    title: "Fachadas y cristales",
    desc: "Limpieza de fachadas, cristales en altura, ventanas y persianas.",
  },
  {
    href: "/servicios/fin-de-alquiler",
    icon: Truck,
    title: "Fin de alquiler y mudanza",
    desc: "Limpieza de fin de alquiler, pre y post mudanza y preparación para vender.",
  },
  {
    href: "/servicios/restaurantes",
    icon: UtensilsCrossed,
    title: "Restaurantes y bares",
    desc: "Limpieza de cocinas, campanas, sala y baños fuera del horario de servicio.",
  },
  {
    href: "/servicios/hoteles",
    icon: BedDouble,
    title: "Hoteles y alojamientos",
    desc: "Habitaciones, zonas comunes y colchones con planning por salidas.",
  },
  {
    href: "/servicios/colegios",
    icon: GraduationCap,
    title: "Colegios y escuelas",
    desc: "Aulas, baños, patios y comedores fuera del horario lectivo.",
  },
  {
    href: "/servicios/gimnasios",
    icon: Dumbbell,
    title: "Gimnasios y centros deportivos",
    desc: "Salas, máquinas, vestuarios y desinfección en horas punta.",
  },
  {
    href: "/servicios/clinicas",
    icon: Stethoscope,
    title: "Clínicas y centros sanitarios",
    desc: "Desinfección de consultas, salas de espera y zonas clínicas.",
  },
  {
    href: "/servicios/naves-industriales",
    icon: Factory,
    title: "Naves industriales",
    desc: "Suelos, techos, maquinaria y almacén sin parar la producción.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Servicios de limpieza — Servilia",
  description:
    "Catálogo de servicios de limpieza profesional en Vilassar de Mar, el Maresme y Barcelona.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: servicios.map((s, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: s.title,
      url: s.href,
    })),
  },
};

export default function TodosLosServiciosPage() {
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
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
              Servicios de limpieza: cada inmueble, su propio plan.
            </h1>
            <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
              No se limpia igual una oficina que un portal, una casa o la cocina de un restaurante. Tras una visita,
              te proponemos por escrito las tareas, la frecuencia y el horario que mejor encajan con tu espacio.
            </p>
            <div className="pt-4">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
                <span>Solicitar presupuesto</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
            </div>
          </div>
        </section>

        {/* Resumen de servicios */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Nuestros servicios</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {servicios.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="bento-card bg-white flex flex-col gap-3 hover:scale-105 transition-transform"
              >
                <item.icon className="w-6 h-6 text-servilia-blue" />
                <h3 className="font-black text-lg">{item.title}</h3>
                <p className="text-black/70 text-sm">{item.desc}</p>
                <span className="text-servilia-blue font-bold text-sm mt-auto inline-flex items-center gap-1">
                  Ver servicio <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ¿Por qué elegir Servilia? */}
        <section className="bg-servilia-gray/40 py-20 border-y border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
              <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">¿Por qué elegir Servilia?</span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Confía en un equipo local y cercano.</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Cercanía y localismo", desc: "Somos de Vilassar de Mar y entendemos las necesidades del Maresme y Barcelona." },
                { title: "Transparencia", desc: "Presupuestos claros y sin sorpresas, con visita y plan por escrito." },
                { title: "Flexibilidad horaria", desc: "Trabajamos fuera del horario laboral y comercial para no interrumpir tu actividad." },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4">
                  <div className="text-3xl font-black text-servilia-blue">{idx + 1}</div>
                  <h3 className="text-xl font-black">{item.title}</h3>
                  <p className="text-black/70 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-servilia-dark text-white rounded-3xl p-10 sm:p-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl sm:text-3xl font-black">¿Hablamos de tu espacio?</h2>
              <p className="text-white/70">Limpieza profesional en Vilassar de Mar, el Maresme y Barcelona.</p>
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
