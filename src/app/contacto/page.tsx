import Link from "next/link";
import { Phone, MessageSquare, MapPin, Mail, Clock, ArrowRight } from "lucide-react";

export default function ContactoPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Header */}
      <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span>/</span>
            <span>Contacto</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-servilia-dark">
            Hablemos de tu espacio.
          </h1>
          <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
            Te respondemos en una hora. Elige cómo prefieres empezar.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bento-card flex flex-col justify-between gap-8 border-servilia-blue">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-servilia-blue uppercase tracking-widest">Quiero un precio</span>
            <h2 className="text-3xl font-black">Cuéntanos qué espacio quieres limpiar.</h2>
            <p className="text-black/70 text-sm">
              Responde unas preguntas sencillas en nuestro configurador y te preparamos una propuesta a medida, sin compromiso.
            </p>
          </div>
          <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-6 py-4 rounded-2xl hover:bg-blue-700 transition-colors flex items-center justify-between shadow-lg">
            <span>Pedir presupuesto online</span>
            <ArrowRight className="w-5 h-5 text-servilia-yellow" />
          </Link>
        </div>

        <div className="bento-card flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-servilia-blue uppercase tracking-widest">Tengo una consulta</span>
            <h2 className="text-3xl font-black">Llámanos o escríbenos directamente.</h2>
            <p className="text-black/70 text-sm">
              Resolvemos tus dudas sobre servicios, frecuencia o precios de forma inmediata.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:+34660323721" className="flex-1 bg-servilia-dark text-white font-bold p-4 rounded-2xl hover:bg-black transition-colors flex items-center justify-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-servilia-yellow" />
              <span>+34 660 323 721</span>
            </a>
            <a href="https://wa.me/34660323721" target="_blank" rel="noopener noreferrer" className="flex-1 bg-green-600 text-white font-bold p-4 rounded-2xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2 text-sm">
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Dónde estamos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bento-card bg-servilia-dark text-white p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-servilia-yellow font-bold uppercase tracking-widest text-xs">Dónde estamos</span>
            <h3 className="text-3xl font-black">Una empresa local, en Vilassar de Mar.</h3>
            <p className="text-white/70 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-servilia-blue" />
              Calle Santa María, 14, 3.º 2.ª · 08340 Vilassar de Mar (Barcelona)
            </p>
            <p className="text-white/70 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-servilia-yellow" />
              Lunes a viernes de 8:00 a 22:00 h · Sábados de 9:00 a 16:00 h
            </p>
          </div>
          <a href="mailto:servilia@gmail.com" className="bg-servilia-yellow text-servilia-dark font-black px-8 py-4 rounded-2xl hover:bg-yellow-400 transition-colors shrink-0 flex items-center gap-2">
            <Mail className="w-5 h-5" />
            <span>servilia@gmail.com</span>
          </a>
        </div>
      </section>
    </div>
  );
}
