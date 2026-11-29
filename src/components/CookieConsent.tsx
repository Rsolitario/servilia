"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, Cookie } from "lucide-react";

const STORAGE_KEY = "servilia_cookies_ok";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    try {
      localStorage.setItem(STORAGE_KEY, new Date().toISOString());
    } catch {
      /* almacenamiento no disponible: se oculta igualmente */
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Aviso de cookies"
        className="max-w-3xl mx-auto bg-white border border-black/10 rounded-3xl shadow-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
      >
        <div className="w-11 h-11 rounded-2xl bg-servilia-yellow/30 text-servilia-dark flex items-center justify-center shrink-0">
          <Cookie className="w-5 h-5" />
        </div>

        <div className="flex flex-col gap-1 flex-1">
          <h2 className="font-black text-servilia-dark">Cookies</h2>
          <p className="text-sm text-black/70 leading-relaxed">
            Usamos solo cookies técnicas necesarias para que la web funcione; no hay analítica ni publicidad.{" "}
            <Link href="/cookies" className="text-servilia-blue font-bold hover:underline">
              Saber más
            </Link>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={close}
            className="bg-servilia-blue text-white font-bold px-6 py-3 rounded-2xl hover:bg-blue-700 transition-colors text-sm"
          >
            Aceptar
          </button>
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar aviso de cookies"
            className="w-11 h-11 rounded-2xl border border-black/10 flex items-center justify-center hover:bg-servilia-gray transition-colors"
          >
            <X className="w-5 h-5 text-servilia-dark" />
          </button>
        </div>
      </div>
    </div>
  );
}
