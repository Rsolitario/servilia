import Link from "next/link";
import { ArrowRight, ShieldCheck, Users, Award, MapPin, CheckCircle2 } from "lucide-react";

export default function EmpresaPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Header */}
      <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span>/</span>
            <span>Empresa</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
            Mucho más que limpieza. Cuidamos lo que importa.
          </h1>
          <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
            Servilia nace en 2015 en Vilassar de Mar de la mano de Marta Soler, una profesional del sector que decidió crear una empresa de limpieza diferente, basada en la cercanía y la atención al detalle.
          </p>
          <div className="pt-4">
            <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/20 inline-flex items-center gap-2">
              <span>Solicitar presupuesto</span>
              <ArrowRight className="w-5 h-5 text-servilia-yellow" />
            </Link>
          </div>
        </div>
      </section>

      {/* History & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Nuestra historia</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Una trayectoria marcada por el compromiso y la confianza.</h2>
          <p className="text-black/70 leading-relaxed">
            Lo que comenzó como un pequeño proyecto local se ha convertido en una empresa especializada en servicios integrales de limpieza, con un equipo de profesionales que comparte una misma filosofía: hacer bien las cosas, incluso aquellas que nadie ve.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="border-l-2 border-servilia-blue pl-4">
              <div className="font-black text-2xl text-servilia-dark">2015</div>
              <div className="text-sm text-black/60">Nace Servilia en Vilassar de Mar.</div>
            </div>
            <div className="border-l-2 border-servilia-yellow pl-4">
              <div className="font-black text-2xl text-servilia-dark">2021</div>
              <div className="text-sm text-black/60">Productos respetuosos con el entorno.</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bento-card bg-servilia-dark text-white p-12 flex flex-col gap-6 relative overflow-hidden">
            <h3 className="text-2xl font-black text-servilia-yellow">Servilia en cifras</h3>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="text-4xl font-black text-white">10+</div>
                <div className="text-sm text-white/70">Años de experiencia</div>
              </div>
              <div>
                <div className="text-4xl font-black text-servilia-yellow">18</div>
                <div className="text-sm text-white/70">Profesionales en plantilla</div>
              </div>
              <div>
                <div className="text-4xl font-black text-white">100+</div>
                <div className="text-sm text-white/70">Clientes satisfechos</div>
              </div>
              <div>
                <div className="text-4xl font-black text-servilia-yellow">20+</div>
                <div className="text-sm text-white/70">Municipios atendidos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-servilia-gray/40 py-20 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
            <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Los valores que nos definen</span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Cómo entendemos nuestro trabajo.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Compromiso</h3>
              <p className="text-black/70 text-sm">Cumplimos nuestra palabra y asumimos la responsabilidad de cada servicio.</p>
            </div>
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Excelencia</h3>
              <p className="text-black/70 text-sm">Cuidamos los pequeños detalles porque sabemos que marcan grandes diferencias.</p>
            </div>
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Cercanía</h3>
              <p className="text-black/70 text-sm">Ofrecemos un trato humano, directo y personalizado con un único interlocutor.</p>
            </div>
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Confianza</h3>
              <p className="text-black/70 text-sm">Construimos relaciones duraderas a través de la transparencia y el trabajo bien hecho.</p>
            </div>
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Sostenibilidad</h3>
              <p className="text-black/70 text-sm">Priorizamos el uso responsable de los recursos y productos respetuosos con el medioambiente.</p>
            </div>
            <div className="bento-card bg-white">
              <h3 className="text-xl font-black mb-2 text-servilia-blue">Puntualidad</h3>
              <p className="text-black/70 text-sm">Respetamos estrictamente los horarios y la planificación acordada con nuestros clientes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Guarantees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-4">
          <span className="text-servilia-blue font-bold text-sm uppercase tracking-widest">Calidad, seguridad y tranquilidad</span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Trabajamos con garantías.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            "Seguro de responsabilidad civil.",
            "Formación en prevención de riesgos laborales.",
            "Protocolos internos de control de calidad.",
            "Productos de limpieza de uso profesional.",
            "Maquinaria y equipamiento especializado.",
            "Supervisión y seguimiento continuo de los servicios."
          ].map((item, idx) => (
            <div key={idx} className="bento-card flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-servilia-blue shrink-0 mt-1" />
              <span className="font-bold text-servilia-dark">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Local Base */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bento-card bg-servilia-dark text-white p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-servilia-yellow font-bold uppercase tracking-widest text-xs">Una empresa local</span>
            <h3 className="text-3xl font-black">Siempre cerca de ti en el Maresme y Barcelona.</h3>
            <p className="text-white/70 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-servilia-blue" />
              Calle Santa María, 14, 3.º 2.ª · 08340 Vilassar de Mar (Barcelona)
            </p>
          </div>
          <Link href="/contacto" className="bg-servilia-yellow text-servilia-dark font-black px-8 py-4 rounded-2xl hover:bg-yellow-400 transition-colors shrink-0">
            Contactar ahora →
          </Link>
        </div>
      </section>
    </div>
  );
}
