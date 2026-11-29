"use client";

import Link from "next/link";
import { useState } from "react";
import { Phone, Menu, X, ChevronDown, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-servilia-blue flex items-center justify-center text-white font-black text-xl shadow-lg shadow-servilia-blue/20 group-hover:scale-105 transition-transform">
            S
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl tracking-tight uppercase">Servilia</span>
            <span className="text-[10px] tracking-widest text-servilia-blue font-bold uppercase">Limpieza Profesional</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-sm">
          {/* Services Dropdown */}
          <div className="relative" onMouseEnter={() => setServicesDropdown(true)} onMouseLeave={() => setServicesDropdown(false)}>
            <button className="flex items-center gap-1 hover:text-servilia-blue transition-colors py-2">
              Servicios <ChevronDown className="w-4 h-4" />
            </button>
            {servicesDropdown && (
              <div className="absolute top-full left-0 w-[52rem] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-black/5 p-3 grid grid-cols-3 gap-1 animate-in fade-in slide-in-from-top-2">
                <div className="flex flex-col gap-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-black/40 font-bold">Inmuebles y empresas</div>
                  <Link href="/servicios/oficinas" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-blue/10 text-servilia-blue flex items-center justify-center font-bold">🏢</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Oficinas y despachos</div>
                      <div className="text-xs text-black/60">Fuera de horario y accesos</div>
                    </div>
                  </Link>
                  <Link href="/servicios/comunidades" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-yellow/20 text-servilia-dark flex items-center justify-center font-bold">🏘️</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Comunidades de propietarios</div>
                      <div className="text-xs text-black/60">Portales, escaleras y ascensores</div>
                    </div>
                  </Link>
                  <Link href="/servicios/garajes" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-dark/10 text-servilia-dark flex items-center justify-center font-bold">🚗</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Garajes y trasteros</div>
                      <div className="text-xs text-black/60">Plazas, rampas y accesos</div>
                    </div>
                  </Link>
                  <Link href="/servicios/locales_comerciales" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-green/10 text-servilia-green flex items-center justify-center font-bold">🏪</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Locales comerciales</div>
                      <div className="text-xs text-black/60">Tiendas, escaparates y oficinas</div>
                    </div>
                  </Link>
                  <Link href="/servicios/puntuales" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-purple/10 text-servilia-purple flex items-center justify-center font-bold">✨</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Servicios puntuales</div>
                      <div className="text-xs text-black/60">Fin de obra, cristales, a fondo</div>
                    </div>
                  </Link>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-black/40 font-bold">Hogar y más</div>
                  <Link href="/servicios/hogar" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-blue/10 text-servilia-blue flex items-center justify-center font-bold">🏠</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Limpieza de hogar</div>
                      <div className="text-xs text-black/60">Casas y pisos, por horas</div>
                    </div>
                  </Link>
                  <Link href="/servicios/alfombras" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-yellow/20 text-servilia-dark flex items-center justify-center font-bold">🛋️</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Alfombras y tapicerías</div>
                      <div className="text-xs text-black/60">Sofás, colchones y moquetas</div>
                    </div>
                  </Link>
                  <Link href="/servicios/apartamentos-turisticos" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-green/10 text-servilia-green flex items-center justify-center font-bold">🔑</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Apartamentos turísticos</div>
                      <div className="text-xs text-black/60">Airbnb y limpieza entre huéspedes</div>
                    </div>
                  </Link>
                  <Link href="/servicios/fachadas" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-dark/10 text-servilia-dark flex items-center justify-center font-bold">🌆</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Fachadas y cristales</div>
                      <div className="text-xs text-black/60">Cristales en altura y persianas</div>
                    </div>
                  </Link>
                  <Link href="/servicios/fin-de-alquiler" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-purple/10 text-servilia-purple flex items-center justify-center font-bold">🚚</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Fin de alquiler y mudanza</div>
                      <div className="text-xs text-black/60">Entrega de llaves y pre/post mudanza</div>
                    </div>
                  </Link>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-black/40 font-bold">Sectores</div>
                  <Link href="/servicios/restaurantes" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-blue/10 text-servilia-blue flex items-center justify-center font-bold">🍽️</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Restaurantes y bares</div>
                      <div className="text-xs text-black/60">Cocinas, campanas y sala</div>
                    </div>
                  </Link>
                  <Link href="/servicios/hoteles" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-yellow/20 text-servilia-dark flex items-center justify-center font-bold">🛏️</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Hoteles y alojamientos</div>
                      <div className="text-xs text-black/60">Housekeeping y zonas comunes</div>
                    </div>
                  </Link>
                  <Link href="/servicios/colegios" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-green/10 text-servilia-green flex items-center justify-center font-bold">🎓</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Colegios y escuelas</div>
                      <div className="text-xs text-black/60">Aulas, patios y comedores</div>
                    </div>
                  </Link>
                  <Link href="/servicios/gimnasios" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-purple/10 text-servilia-purple flex items-center justify-center font-bold">🏋️</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Gimnasios</div>
                      <div className="text-xs text-black/60">Máquinas, vestuarios y duchas</div>
                    </div>
                  </Link>
                  <Link href="/servicios/clinicas" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-red/10 text-servilia-red flex items-center justify-center font-bold">🩺</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Clínicas</div>
                      <div className="text-xs text-black/60">Desinfección sanitaria</div>
                    </div>
                  </Link>
                  <Link href="/servicios/naves-industriales" className="p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-servilia-dark/10 text-servilia-dark flex items-center justify-center font-bold">🏭</div>
                    <div>
                      <div className="font-bold text-servilia-dark">Naves industriales</div>
                      <div className="text-xs text-black/60">Suelos, techos y maquinaria</div>
                    </div>
                  </Link>
                </div>
                <Link href="/servicios" className="col-span-3 p-3 rounded-xl hover:bg-servilia-gray transition-colors flex items-start gap-3 border-t border-black/5 pt-4 mt-2">
                  <div className="w-8 h-8 rounded-lg bg-servilia-blue/10 text-servilia-blue flex items-center justify-center font-bold">📋</div>
                  <div>
                    <div className="font-bold text-servilia-dark">Todos los servicios</div>
                    <div className="text-xs text-black/60">Ver las 16 categorías</div>
                  </div>
                </Link>
              </div>
            )}
          </div>

          <Link href="/precios" className="hover:text-servilia-blue transition-colors">Precios</Link>
          <Link href="/empresa" className="hover:text-servilia-blue transition-colors">Empresa</Link>
          <Link href="/contacto" className="hover:text-servilia-blue transition-colors">Contacto</Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+34660323721" className="flex items-center gap-2 text-sm font-bold text-servilia-dark hover:text-servilia-blue transition-colors">
            <div className="w-9 h-9 rounded-full bg-servilia-yellow flex items-center justify-center text-servilia-dark shadow-sm">
              <Phone className="w-4 h-4" />
            </div>
            <span>+34 660 323 721</span>
          </a>
          <Link href="/presupuesto" className="bg-servilia-blue text-white font-bold px-5 py-3 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg shadow-servilia-blue/25 flex items-center gap-2 text-sm">
            <Sparkles className="w-4 h-4 text-servilia-yellow" />
            <span>Solicitar presupuesto</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-servilia-dark">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-black/10 px-4 py-6 flex flex-col gap-4 animate-in fade-in">
          <div className="font-bold text-servilia-blue text-xs uppercase tracking-widest">Servicios</div>
          <Link href="/servicios/oficinas" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Oficinas y despachos</Link>
          <Link href="/servicios/comunidades" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Comunidades de propietarios</Link>
          <Link href="/servicios/garajes" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Garajes y trasteros</Link>
          <Link href="/servicios/locales_comerciales" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Locales comerciales</Link>
          <Link href="/servicios/puntuales" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Servicios puntuales</Link>
          <div className="font-bold text-servilia-blue text-xs uppercase tracking-widest pt-3">Hogar y más</div>
          <Link href="/servicios/hogar" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Limpieza de hogar</Link>
          <Link href="/servicios/alfombras" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Alfombras y tapicerías</Link>
          <Link href="/servicios/apartamentos-turisticos" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Apartamentos turísticos</Link>
          <Link href="/servicios/fachadas" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Fachadas y cristales</Link>
          <Link href="/servicios/fin-de-alquiler" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Fin de alquiler y mudanza</Link>
          <div className="font-bold text-servilia-blue text-xs uppercase tracking-widest pt-3">Sectores</div>
          <Link href="/servicios/restaurantes" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Restaurantes y bares</Link>
          <Link href="/servicios/hoteles" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Hoteles y alojamientos</Link>
          <Link href="/servicios/colegios" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Colegios y escuelas</Link>
          <Link href="/servicios/gimnasios" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Gimnasios y centros deportivos</Link>
          <Link href="/servicios/clinicas" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Clínicas y centros sanitarios</Link>
          <Link href="/servicios/naves-industriales" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2">Naves industriales</Link>
          <Link href="/servicios" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium pl-2 border-t border-black/5 pt-2">Todos los servicios</Link>
          <hr className="border-black/10 my-2" />
          <Link href="/precios" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Precios</Link>
          <Link href="/empresa" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Empresa</Link>
          <Link href="/contacto" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">Contacto</Link>
          <div className="flex flex-col gap-3 pt-4">
            <a href="tel:+34660323721" className="flex items-center justify-center gap-2 bg-servilia-yellow/20 p-3 rounded-2xl font-bold">
              <Phone className="w-4 h-4" /> +34 660 323 721
            </a>
            <Link href="/presupuesto" onClick={() => setMobileMenuOpen(false)} className="bg-servilia-blue text-white text-center font-bold p-3 rounded-2xl shadow-lg">
              Solicitar presupuesto
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
