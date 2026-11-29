"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, Sparkles, ArrowRight } from "lucide-react";

const SESSION_KEY = "servilia_oferta_salida";

export default function ExitOffer() {
  const [open, setOpen] = useState(false);
  const shownRef = useRef(false);

  const reveal = useCallback(() => {
    if (shownRef.current) return;
    shownRef.current = true;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* sin sessionStorage: se muestra solo durante esta página */
    }
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) {
      shownRef.current = true;
      return;
    }

    // Escritorio: el puntero sale por la parte superior de la ventana (intención de cerrar).
    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) reveal();
    };

    // Móvil y pantallas táctiles: no hay salida de puntero, así que se usa
    // el gesto de volver arriba después de haber bajado por la página.
    let lastY = window.scrollY;
    let maxY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      maxY = Math.max(maxY, y);
      if (maxY > 600 && y < 120 && y < lastY - 40) reveal();
      lastY = y;
    };

    document.addEventListener("mouseout", onMouseOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reveal]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Cerrar oferta"
        onClick={close}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="oferta-titulo"
        className="relative w-full max-w-lg bg-servilia-dark text-white rounded-3xl shadow-2xl p-8 sm:p-10 flex flex-col gap-5"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 bg-servilia-yellow text-servilia-dark px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider w-fit">
          <Sparkles className="w-4 h-4" />
          Antes de irte
        </div>

        <h2 id="oferta-titulo" className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
          Un <span className="text-servilia-yellow">10 % de descuento</span> en tu primera limpieza.
        </h2>

        <p className="text-white/70 text-sm leading-relaxed">
          Úsalo en el presupuesto que calcules hoy: aplicamos el descuento sobre el primer servicio, sea
          mantenimiento mensual o una limpieza puntual. Sin permanencia.
        </p>

        <div className="flex items-center justify-between gap-4 bg-white/10 border border-dashed border-white/30 rounded-2xl px-5 py-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-bold">Tu código</span>
            <span className="font-black tracking-widest text-lg">BIENVENIDA10</span>
          </div>
          <span className="text-xs text-white/50 text-right max-w-[40%]">
            Válido 7 días desde tu primer presupuesto
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <Link
            href="/presupuesto"
            onClick={close}
            className="flex-1 bg-servilia-yellow text-servilia-dark font-black px-6 py-4 rounded-2xl hover:bg-yellow-300 transition-colors inline-flex items-center justify-center gap-2 text-sm"
          >
            Calcular mi presupuesto
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={close}
            className="flex-1 border border-white/20 text-white/80 font-bold px-6 py-4 rounded-2xl hover:bg-white/10 transition-colors text-sm"
          >
            No, gracias
          </button>
        </div>
      </div>
    </div>
  );
}
