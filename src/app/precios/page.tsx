import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function PreciosPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Header */}
      <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span>/</span>
            <span>Precios</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
            Precios claros, presupuesto a tu medida.
          </h1>
          <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
            Tarifas de partida por tipo de servicio. El precio final depende de tu espacio, superficie y frecuencia.
          </p>
        </div>
      </section>

      {/* Grupo 1: Mantenimiento Periódico */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Grupo 1</span>
          <h2 className="text-3xl font-black">Mantenimiento periódico</h2>
          <p className="text-black/70 text-sm">Limpieza recurrente con un plan fijo por escrito: frecuencia, horario y tareas acordadas.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Garajes y trasteros</h3>
              <p className="text-xs text-black/60">Plazas, rampas y accesos. Según número de plazas y frecuencia.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">90 € <span className="text-sm font-normal text-black/60">/mes</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6 border-servilia-blue shadow-lg">
            <div className="flex flex-col gap-3">
              <div className="bg-servilia-blue text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full w-fit">Popular</div>
              <h3 className="font-black text-xl">Comunidades</h3>
              <p className="text-xs text-black/60">Portal, escaleras y ascensor. Según frecuencia y viviendas.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">150 € <span className="text-sm font-normal text-black/60">/mes</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-blue text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors">
              Solicitar →
            </Link>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Locales comerciales</h3>
              <p className="text-xs text-black/60">Zona de venta o atención, escaparates, almacén y aseos.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">180 € <span className="text-sm font-normal text-black/60">/mes</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Oficinas y despachos</h3>
              <p className="text-xs text-black/60">Puestos, salas, aseos y office. Fuera de horario.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">220 € <span className="text-sm font-normal text-black/60">/mes</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>
        </div>
      </section>

      {/* Grupo 2: Servicios Puntuales */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Grupo 2</span>
          <h2 className="text-3xl font-black">Servicios puntuales</h2>
          <p className="text-black/70 text-sm">Una limpieza concreta, sin compromiso de continuidad. Precio cerrado tras valorar el espacio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Cristales y fachadas</h3>
              <p className="text-xs text-black/60">Interior y exterior accesible: ventanas y escaparates.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">3 € <span className="text-sm font-normal text-black/60">/m²</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Fin de obra</h3>
              <p className="text-xs text-black/60">Retirada de restos, cristales, suelos y sanitarios.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">5 € <span className="text-sm font-normal text-black/60">/m²</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>

          <div className="bento-card flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h3 className="font-black text-xl">Limpieza a fondo</h3>
              <p className="text-xs text-black/60">Limpieza completa según superficie y estado.</p>
            </div>
            <div>
              <div className="text-xs text-black/50 uppercase font-bold">desde</div>
              <div className="text-4xl font-black text-servilia-blue">250 € <span className="text-sm font-normal text-black/60">/servicio</span></div>
            </div>
            <Link href="/presupuesto" className="w-full bg-servilia-dark text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-black transition-colors">
              Solicitar →
            </Link>
          </div>
        </div>
      </section>

      {/* Examples calculation */}
      <section className="bg-servilia-gray/40 py-20 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Ejemplos</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">¿Cuánto cuesta mantener tu espacio?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bento-card bg-white flex flex-col gap-4">
              <h3 className="text-xl font-black">Oficina de 100 m²</h3>
              <p className="text-xs text-black/60">Limpieza fuera de horario, 3 veces por semana.</p>
              <div className="text-3xl font-black text-servilia-blue pt-2">380 € <span className="text-xs font-normal text-black/60">al mes</span></div>
            </div>
            <div className="bento-card bg-white flex flex-col gap-4">
              <h3 className="text-xl font-black">Comunidad de 24 viviendas</h3>
              <p className="text-xs text-black/60">Portal y escaleras, 2 veces por semana.</p>
              <div className="text-3xl font-black text-servilia-blue pt-2">290 € <span className="text-xs font-normal text-black/60">al mes</span> (≈12€/vivienda)</div>
            </div>
            <div className="bento-card bg-white flex flex-col gap-4">
              <h3 className="text-xl font-black">Garaje de 30 plazas</h3>
              <p className="text-xs text-black/60">Plazas y rampas, una vez al mes.</p>
              <div className="text-3xl font-black text-servilia-blue pt-2">95 € <span className="text-xs font-normal text-black/60">al mes</span></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
