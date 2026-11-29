import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-servilia-dark text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          {/* Col 1 */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-servilia-blue flex items-center justify-center text-white font-black text-xl">
                S
              </div>
              <span className="font-black text-2xl tracking-tight uppercase">Servilia</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Limpieza profesional de oficinas, comunidades y locales desde Vilassar de Mar. Espacios cuidados, sin que tengas que pensar en ellos.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://wa.me/34660323721" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-green-600/20 text-green-400 flex items-center justify-center hover:bg-green-600/30 transition-colors" title="WhatsApp">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="tel:+34660323721" className="w-10 h-10 rounded-full bg-servilia-blue/20 text-servilia-blue flex items-center justify-center hover:bg-servilia-blue/30 transition-colors" title="Teléfono">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg uppercase tracking-wider text-servilia-yellow">Servicios</h3>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li><Link href="/servicios/comunidades" className="hover:text-white transition-colors">Comunidades de propietarios</Link></li>
              <li><Link href="/servicios/oficinas" className="hover:text-white transition-colors">Oficinas y despachos</Link></li>
              <li><Link href="/servicios/garajes" className="hover:text-white transition-colors">Garajes y trasteros</Link></li>
              <li><Link href="/servicios/locales_comerciales" className="hover:text-white transition-colors">Locales comerciales</Link></li>
              <li><Link href="/servicios/puntuales" className="hover:text-white transition-colors">Servicios puntuales</Link></li>
              <li><Link href="/servicios/hogar" className="hover:text-white transition-colors">Limpieza de hogar</Link></li>
              <li><Link href="/servicios/alfombras" className="hover:text-white transition-colors">Alfombras y tapicerías</Link></li>
              <li><Link href="/servicios/apartamentos-turisticos" className="hover:text-white transition-colors">Apartamentos turísticos</Link></li>
              <li><Link href="/servicios/fachadas" className="hover:text-white transition-colors">Fachadas y cristales</Link></li>
              <li><Link href="/servicios/fin-de-alquiler" className="hover:text-white transition-colors">Fin de alquiler y mudanza</Link></li>
              <li><Link href="/servicios/restaurantes" className="hover:text-white transition-colors">Restaurantes y bares</Link></li>
              <li><Link href="/servicios/hoteles" className="hover:text-white transition-colors">Hoteles y alojamientos</Link></li>
              <li><Link href="/servicios/colegios" className="hover:text-white transition-colors">Colegios y escuelas</Link></li>
              <li><Link href="/servicios/gimnasios" className="hover:text-white transition-colors">Gimnasios</Link></li>
              <li><Link href="/servicios/clinicas" className="hover:text-white transition-colors">Clínicas y centros sanitarios</Link></li>
              <li><Link href="/servicios/naves-industriales" className="hover:text-white transition-colors">Naves industriales</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg uppercase tracking-wider text-servilia-yellow">Empresa</h3>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/empresa" className="hover:text-white transition-colors">Sobre nosotros</Link></li>
              <li><Link href="/precios" className="hover:text-white transition-colors">Precios</Link></li>
              <li><Link href="/presupuesto" className="hover:text-white transition-colors">Solicitar presupuesto</Link></li>
              <li><Link href="/contacto" className="hover:text-white transition-colors">Contacto</Link></li>
              <li><Link href="/servicios" className="hover:text-white transition-colors">Todos los servicios</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-lg uppercase tracking-wider text-servilia-yellow">Contacto</h3>
            <ul className="flex flex-col gap-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-servilia-blue shrink-0 mt-0.5" />
                <span>Calle Santa María, 14, 3.º 2.ª · 08340 Vilassar de Mar (Barcelona)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-servilia-blue shrink-0" />
                <a href="tel:+34660323721" className="hover:text-white">+34 660 323 721</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-servilia-blue shrink-0" />
                <a href="mailto:servilia@gmail.com" className="hover:text-white">servilia@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <div>© {new Date().getFullYear()} Servilia. Todos los derechos reservados.</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacidad" className="hover:text-white transition-colors">Política de privacidad</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Política de cookies</Link>
            <span>Limpieza profesional en Vilassar de Mar · Servilia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
