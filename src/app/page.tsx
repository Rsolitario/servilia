"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Sparkles, CheckCircle2, Star, Clock, ShieldCheck } from "lucide-react";

const sectores = [
  { href: "/servicios/restaurantes", icon: "🍽️", title: "Restaurantes y bares", desc: "Cocinas, campanas y sala" },
  { href: "/servicios/hoteles", icon: "🛏️", title: "Hoteles y alojamientos", desc: "Housekeeping y zonas comunes" },
  { href: "/servicios/colegios", icon: "🎓", title: "Colegios y escuelas", desc: "Aulas, patios y comedores" },
  { href: "/servicios/gimnasios", icon: "🏋️", title: "Gimnasios", desc: "Máquinas, vestuarios y duchas" },
  { href: "/servicios/clinicas", icon: "🩺", title: "Clínicas", desc: "Desinfección sanitaria" },
  { href: "/servicios/naves-industriales", icon: "🏭", title: "Naves industriales", desc: "Suelos, techos y maquinaria" },
];

export default function Home() {
  const [spaceType, setSpaceType] = useState("Oficina");
  const [surface, setSurface] = useState("150 m²");
  const [frequency, setFrequency] = useState("Semanal");

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-servilia-gray/50 to-white border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-servilia-yellow/30 border border-servilia-yellow px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-servilia-dark w-fit">
              <Sparkles className="w-4 h-4 text-servilia-blue" />
              <span>Limpieza profesional · Vilassar de Mar</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark leading-[1.1]">
              Espacios cuidados, sin que tengas que pensar en ellos.
            </h1>
            <p className="text-lg text-black/70 max-w-xl leading-relaxed">
              Limpieza de oficinas, comunidades y locales con un único interlocutor y un plan adaptado a cada inmueble.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/25 flex items-center justify-center gap-2 text-base">
                <span>Solicitar presupuesto</span>
                <ArrowRight className="w-5 h-5 text-servilia-yellow" />
              </Link>
              <Link href="#servicios" className="border-2 border-black/10 font-bold px-8 py-4 rounded-2xl hover:border-servilia-blue hover:text-servilia-blue transition-colors text-center text-base">
                Ver servicios
              </Link>
            </div>

            {/* Metrics trust bar */}
            <div className="grid grid-cols-4 gap-4 pt-8 border-t border-black/10 mt-6">
              <div>
                <div className="flex items-center gap-1 font-black text-xl text-servilia-dark">
                  <span>4,9</span> <Star className="w-4 h-4 fill-servilia-yellow text-servilia-yellow" />
                </div>
                <div className="text-xs text-black/60">valoración media</div>
              </div>
              <div>
                <div className="font-black text-xl text-servilia-dark">86</div>
                <div className="text-xs text-black/60">opiniones</div>
              </div>
              <div>
                <div className="font-black text-xl text-servilia-dark">100+</div>
                <div className="text-xs text-black/60">clientes</div>
              </div>
              <div>
                <div className="font-black text-xl text-servilia-dark">1 h</div>
                <div className="text-xs text-black/60">plazo respuesta</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Card (Bento Style) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 border border-black/10">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1000&auto=format&fit=crop" 
                alt="Operario de limpieza profesional" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-sm font-bold bg-servilia-blue/90 px-3 py-1.5 rounded-xl">Vilassar de Mar y comarca</span>
              </div>
            </div>

            <div className="bento-card bg-servilia-dark text-white p-6 relative overflow-hidden shadow-xl">
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-servilia-yellow font-bold">Configurador Rápido</span>
                  <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
                <h3 className="text-xl font-black">Presupuesto online en tres datos</h3>
                
                <div className="flex flex-col gap-3 bg-white/10 p-4 rounded-2xl border border-white/20">
                  <div>
                    <label className="text-xs text-white block mb-1.5 font-bold uppercase tracking-wide">Tipo de espacio</label>
                    <select value={spaceType} onChange={(e) => setSpaceType(e.target.value)} className="w-full bg-servilia-dark border border-white/30 rounded-xl p-3 text-white text-sm font-bold focus:outline-none focus:border-servilia-yellow">
                      <option className="bg-servilia-dark text-white" value="Oficina">Oficina</option>
                      <option className="bg-servilia-dark text-white" value="Comunidad">Comunidad</option>
                      <option className="bg-servilia-dark text-white" value="Garaje o trastero">Garaje o trastero</option>
                      <option className="bg-servilia-dark text-white" value="Local comercial">Local comercial</option>
                      <option className="bg-servilia-dark text-white" value="Servicio puntual">Servicio puntual</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-white block mb-1.5 font-bold uppercase tracking-wide">Superficie</label>
                      <input type="text" value={surface} onChange={(e) => setSurface(e.target.value)} className="w-full bg-servilia-dark border border-white/30 rounded-xl p-3 text-white text-sm font-bold focus:outline-none focus:border-servilia-yellow" />
                    </div>
                    <div>
                      <label className="text-xs text-white block mb-1.5 font-bold uppercase tracking-wide">Frecuencia</label>
                      <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full bg-servilia-dark border border-white/30 rounded-xl p-3 text-white text-sm font-bold focus:outline-none focus:border-servilia-yellow">
                        <option className="bg-servilia-dark text-white" value="Puntual">Puntual</option>
                        <option className="bg-servilia-dark text-white" value="Semanal">Semanal</option>
                        <option className="bg-servilia-dark text-white" value="Varias veces por semana">Varias veces por semana</option>
                        <option className="bg-servilia-dark text-white" value="Diaria">Diaria</option>
                      </select>
                    </div>
                  </div>
                </div>

                <Link href="/presupuesto" className="w-full bg-servilia-yellow text-servilia-dark font-black py-3 rounded-xl hover:bg-yellow-400 transition-colors text-center shadow-lg flex items-center justify-center gap-2 text-sm">
                  <span>Continuar mi solicitud</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest block mb-2">Espacios que cuidamos</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-servilia-dark">Cada inmueble, su propio plan de limpieza.</h2>
          </div>
          <p className="text-black/70 max-w-md text-base">
            No se limpia igual una oficina que un portal o un garaje. Tras una visita, te proponemos por escrito las tareas, la frecuencia y el horario.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/servicios/oficinas" className="bento-card group flex flex-col justify-between gap-6 hover:border-servilia-blue">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-servilia-blue text-white flex items-center justify-center text-xl font-bold shadow-md shadow-servilia-blue/20">01</div>
              <h3 className="text-2xl font-black group-hover:text-servilia-blue transition-colors">Oficinas y despachos</h3>
              <p className="text-black/70 text-sm">Fuera de horario, con protocolo de llaves y accesos para que cada mañana esté impecable.</p>
            </div>
            <div className="flex items-center gap-2 text-servilia-blue font-bold text-sm">
              <span>Ver servicio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link href="/servicios/comunidades" className="bento-card group flex flex-col justify-between gap-6 hover:border-servilia-yellow">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-servilia-yellow text-servilia-dark flex items-center justify-center text-xl font-bold shadow-md">02</div>
              <h3 className="text-2xl font-black group-hover:text-servilia-blue transition-colors">Comunidades de propietarios</h3>
              <p className="text-black/70 text-sm">Portales, escaleras y zonas comunes con calendario fijo y transparente.</p>
            </div>
            <div className="flex items-center gap-2 text-servilia-blue font-bold text-sm">
              <span>Ver servicio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link href="/servicios/garajes" className="bento-card group flex flex-col justify-between gap-6 hover:border-servilia-dark">
            <div className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-2xl bg-servilia-dark text-white flex items-center justify-center text-xl font-bold shadow-md">03</div>
              <h3 className="text-2xl font-black group-hover:text-servilia-blue transition-colors">Garajes y trasteros</h3>
              <p className="text-black/70 text-sm">Plazas, rampas, accesos y trasteros de comunidades y particulares limpios sin polvo.</p>
            </div>
            <div className="flex items-center gap-2 text-servilia-blue font-bold text-sm">
              <span>Ver servicio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Sectores B2B */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-servilia-blue font-bold text-xs uppercase tracking-widest">Sectores con plan propio</span>
            <Link href="/servicios" className="text-sm font-bold text-servilia-blue inline-flex items-center gap-1 hover:gap-2 transition-all">
              Ver los 16 servicios <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sectores.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-servilia-gray/60 border border-black/5 rounded-2xl p-4 flex items-center gap-3 hover:bg-white hover:border-servilia-blue transition-colors"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="flex flex-col">
                  <span className="font-bold text-sm text-servilia-dark">{item.title}</span>
                  <span className="text-xs text-black/60">{item.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-servilia-gray/40 py-20 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Cómo trabajamos</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-servilia-dark">De tu llamada al primer servicio.</h2>
            <p className="text-black/70">Un proceso corto y claro, para que sepas en todo momento qué viene a continuación.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-servilia-blue text-white font-bold flex items-center justify-center">1</div>
              <h3 className="text-xl font-black">Nos cuentas qué necesitas</h3>
              <p className="text-black/70 text-sm">Por teléfono, WhatsApp o presupuesto online en pocos clics.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-servilia-blue text-white font-bold flex items-center justify-center">2</div>
              <h3 className="text-xl font-black">Visitamos y presupuestamos</h3>
              <p className="text-black/70 text-sm">Vemos el espacio presencialmente y te enviamos una propuesta detallada.</p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-black/5 flex flex-col gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-servilia-blue text-white font-bold flex items-center justify-center">3</div>
              <h3 className="text-xl font-black">Empezamos el servicio</h3>
              <p className="text-black/70 text-sm">Equipo y horario acordados, con un único interlocutor directo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
          <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Opiniones de clientes</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-servilia-dark">Lo que dicen quienes ya trabajan con Servilia.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bento-card flex flex-col justify-between gap-6">
            <p className="text-black/80 italic text-sm leading-relaxed">
              “Lo que más valoramos es su rapidez y adaptabilidad. Lo que más nos preocupaba eran los tiempos de respuesta. Los recomendaría por su transparencia y profesionalidad.”
            </p>
            <div>
              <div className="font-bold text-servilia-dark">David</div>
              <div className="text-xs text-black/60">Gerente · Embalajes Amador</div>
            </div>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <p className="text-black/80 italic text-sm leading-relaxed">
              “Lo que más valoramos es su servicio y profesionalidad. Generamos eventos con poco tiempo y que estén siempre disponibles es un plus. Los recomendaría por sus servicios excelentes.”
            </p>
            <div>
              <div className="font-bold text-servilia-dark">Ari</div>
              <div className="text-xs text-black/60">Responsable de compras · Digitalofi</div>
            </div>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <p className="text-black/80 italic text-sm leading-relaxed">
              “Lo que más valoramos es su servicio y profesionalidad. Hemos trabajado con otras empresas y no hay comparación. Los recomendaría por su profesionalismo.”
            </p>
            <div>
              <div className="font-bold text-servilia-dark">Pedro</div>
              <div className="text-xs text-black/60">Manager · Bmlogist</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-servilia-blue text-white rounded-3xl p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-col gap-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">¿Hablamos de tu espacio?</h2>
            <p className="text-white/80 max-w-xl text-base">
              Pide tu presupuesto online o llámanos directamente. Te responderemos en menos de una hora.
            </p>
          </div>
          <div className="flex items-center gap-4 relative z-10 shrink-0">
            <Link href="/presupuesto" className="bg-servilia-yellow text-servilia-dark font-black px-8 py-4 rounded-2xl hover:bg-yellow-400 transition-colors shadow-lg">
              Solicitar presupuesto →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
