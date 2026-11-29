"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone, MessageSquare, Sparkles, RotateCcw } from "lucide-react";
import {
  SERVICIOS,
  FRECUENCIAS,
  calcularPresupuesto,
  eur,
  type Frecuencia,
} from "@/lib/pricing";

const PASOS = 5;

export default function PresupuestoPage() {
  const [step, setStep] = useState(1);
  const [space, setSpace] = useState("Comunidad de propietarios");
  const [surface, setSurface] = useState(150);
  const [frequency, setFrequency] = useState<Frecuencia>("Semanal");
  const [contactData, setContactData] = useState({ name: "", phone: "", email: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const presupuesto = calcularPresupuesto(space, surface, frequency);
  const mensualMin = Math.round((presupuesto.min * presupuesto.visitas) / 5) * 5;
  const mensualMax = Math.round((presupuesto.max * presupuesto.visitas) / 5) * 5;

  const handleNext = () => {
    if (step < PASOS) setStep(step + 1);
    else setSubmitted(true);
  };

  const reset = () => {
    setStep(1);
    setSubmitted(false);
  };

  const whatsappText = encodeURIComponent(
    `Hola, he calculado un presupuesto en la web: ${space}, ${surface} m², ${frequency.toLowerCase()}. ` +
      `La estimación es ${eur(presupuesto.min)}–${eur(presupuesto.max)} ${
        presupuesto.esPuntual ? "por el servicio" : "por visita"
      }. ¿Me lo podéis confirmar?`
  );

  return (
    <div className="flex flex-col gap-12 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
      {/* Top breadcrumb */}
      <div className="flex flex-col gap-4">
        <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
          <Link href="/" className="hover:underline">Inicio</Link>
          <span>/</span>
          <span>Presupuesto</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-servilia-dark">
          Calcula tu presupuesto.
        </h1>
        <p className="text-black/70 text-base">
          Elige el servicio, la superficie y la frecuencia: al final verás una estimación al instante.
          El precio final se confirma tras la visita, sin compromiso.
        </p>
      </div>

      {!submitted ? (
        <div className="bento-card bg-white border-2 border-black/5 flex flex-col gap-8 shadow-xl">
          {/* Progress bar */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold text-black/60 uppercase">
              <span>Paso {step} de {PASOS}</span>
              <span>{Math.round((step / PASOS) * 100)}% completado</span>
            </div>
            <div className="w-full h-2 bg-servilia-gray rounded-full overflow-hidden">
              <div className="h-full bg-servilia-blue transition-all duration-300" style={{ width: `${(step / PASOS) * 100}%` }} />
            </div>
          </div>

          {/* Step 1: Service type */}
          {step === 1 && (
            <div className="flex flex-col gap-6 animate-in fade-in">
              <h2 className="text-2xl font-black">¿Qué necesitas limpiar?</h2>
              <p className="text-sm text-black/60">Elige el servicio para ajustar la tarifa y las preguntas siguientes.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICIOS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSpace(item)}
                    className={`p-4 rounded-2xl border-2 text-left font-bold text-sm transition-all flex items-center justify-between gap-2 ${
                      space === item ? "border-servilia-blue bg-servilia-blue/5 text-servilia-blue" : "border-black/10 hover:border-black/30"
                    }`}
                  >
                    <span>{item}</span>
                    {space === item && <Check className="w-5 h-5 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Surface */}
          {step === 2 && (
            <div className="flex flex-col gap-6 animate-in fade-in">
              <h2 className="text-2xl font-black">¿Qué superficie aproximada tiene?</h2>
              <p className="text-sm text-black/60">
                Metros cuadrados del espacio a limpiar. En alfombras o tapicerías, la superficie del tejido.
              </p>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  min={10}
                  max={20000}
                  value={surface}
                  onChange={(e) => setSurface(Number(e.target.value))}
                  className="text-4xl font-black border-2 border-black/10 rounded-2xl p-4 w-48 text-center focus:outline-none focus:border-servilia-blue"
                />
                <span className="text-xl font-bold text-black/60">m² aprox.</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[60, 100, 150, 300, 600].map((m2) => (
                  <button
                    key={m2}
                    type="button"
                    onClick={() => setSurface(m2)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-colors ${
                      surface === m2 ? "border-servilia-blue text-servilia-blue bg-servilia-blue/5" : "border-black/10 hover:border-black/30"
                    }`}
                  >
                    {m2} m²
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Frequency */}
          {step === 3 && (
            <div className="flex flex-col gap-6 animate-in fade-in">
              <h2 className="text-2xl font-black">¿Con qué frecuencia lo necesitas?</h2>
              <p className="text-sm text-black/60">A más recurrencia, menor coste por visita.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(Object.keys(FRECUENCIAS) as Frecuencia[]).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setFrequency(freq)}
                    className={`p-5 rounded-2xl border-2 text-left font-bold transition-all flex items-center justify-between ${
                      frequency === freq ? "border-servilia-blue bg-servilia-blue/5 text-servilia-blue" : "border-black/10 hover:border-black/30"
                    }`}
                  >
                    <span className="flex flex-col gap-1">
                      <span>{freq}</span>
                      <span className="text-xs font-medium text-black/50">{FRECUENCIAS[freq].detalle}</span>
                    </span>
                    {frequency === freq && <Check className="w-5 h-5 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Summary + estimate */}
          {step === 4 && (
            <div className="flex flex-col gap-6 animate-in fade-in">
              <h2 className="text-2xl font-black">Tu presupuesto estimado</h2>
              <p className="text-sm text-black/60">Revisa los datos. Puedes volver atrás para cambiarlos.</p>

              <div className="bg-servilia-gray p-6 rounded-2xl flex flex-col gap-4">
                <div className="flex justify-between border-b border-black/10 pb-3 gap-4">
                  <span className="text-black/60 font-medium">Servicio</span>
                  <span className="font-bold text-servilia-dark text-right">{space}</span>
                </div>
                <div className="flex justify-between border-b border-black/10 pb-3">
                  <span className="text-black/60 font-medium">Superficie</span>
                  <span className="font-bold text-servilia-dark">{surface} m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-black/60 font-medium">Frecuencia</span>
                  <span className="font-bold text-servilia-dark">{frequency}</span>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-servilia-blue/20 bg-servilia-blue/5 p-6 flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-servilia-blue font-bold">
                  Estimación
                </span>
                <div className="text-3xl sm:text-4xl font-black text-servilia-dark">
                  {eur(presupuesto.min)} – {eur(presupuesto.max)}
                  <span className="text-base font-bold text-black/50">
                    {presupuesto.esPuntual ? " / servicio" : " / visita"}
                  </span>
                </div>
                {!presupuesto.esPuntual && (
                  <span className="text-sm text-black/60">
                    ≈ {eur(mensualMin)} – {eur(mensualMax)} al mes · {FRECUENCIAS[frequency].detalle}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Step 5: Contact details */}
          {step === 5 && (
            <div className="flex flex-col gap-6 animate-in fade-in">
              <h2 className="text-2xl font-black">¿Quieres que te lo enviemos?</h2>
              <p className="text-sm text-black/60">
                Opcional: déjanos tus datos y te llamamos para confirmar el precio. Tu estimación ya está calculada.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase text-black/60">Nombre o empresa</label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Pérez"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    className="p-4 rounded-xl border-2 border-black/10 focus:outline-none focus:border-servilia-blue text-sm font-semibold"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase text-black/60">Teléfono</label>
                  <input
                    type="tel"
                    placeholder="Ej. +34 600 000 000"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    className="p-4 rounded-xl border-2 border-black/10 focus:outline-none focus:border-servilia-blue text-sm font-semibold"
                  />
                </div>
              </div>
              <p className="text-xs text-black/40">
                Demostración: en esta versión de la web no se envía ni se guarda ningún dato.
              </p>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase text-black/60">Correo electrónico</label>
                <input
                  type="email"
                  placeholder="ejemplo@correo.com"
                  value={contactData.email}
                  onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  className="p-4 rounded-xl border-2 border-black/10 focus:outline-none focus:border-servilia-blue text-sm font-semibold"
                />
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-black/10">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 rounded-xl border border-black/10 font-bold text-sm hover:bg-servilia-gray transition-colors"
              >
                ← Anterior
              </button>
            ) : <div />}

            <button
              type="button"
              onClick={handleNext}
              className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors shadow-lg flex items-center gap-2 text-sm"
            >
              <span>{step === PASOS ? "Ver mi presupuesto" : "Continuar"}</span>
              <ArrowRight className="w-4 h-4 text-servilia-yellow" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bento-card bg-white border-2 border-black/5 shadow-xl flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 bg-servilia-yellow/30 border border-servilia-yellow px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-servilia-dark w-fit">
              <Sparkles className="w-4 h-4 text-servilia-blue" />
              <span>Presupuesto orientativo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              {contactData.name ? `Gracias, ${contactData.name}. ` : ""}Tu presupuesto para {space.toLowerCase()}.
            </h2>
            <p className="text-sm text-black/60">
              Calculado con {surface} m² y frecuencia {frequency.toLowerCase()}. Es una estimación sin IVA;
              el precio final se confirma tras la visita.
            </p>
          </div>

          <div className="rounded-2xl bg-servilia-dark text-white p-8 flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-servilia-yellow font-bold">
              {presupuesto.esPuntual ? "Precio estimado del servicio" : "Precio estimado por visita"}
            </span>
            <div className="text-4xl sm:text-5xl font-black tracking-tight">
              {eur(presupuesto.min)} – {eur(presupuesto.max)}
            </div>
            {!presupuesto.esPuntual && (
              <span className="text-white/70 text-sm">
                ≈ {eur(mensualMin)} – {eur(mensualMax)} al mes · {FRECUENCIAS[frequency].detalle}
              </span>
            )}
            {presupuesto.esPuntual && (
              <span className="text-white/70 text-sm">una sola intervención, sin compromiso de continuidad</span>
            )}
          </div>

          {/* Desglose */}
          <div className="flex flex-col divide-y divide-black/10 border-y border-black/10">
            {[
              ["Servicio", space],
              ["Superficie", `${surface} m²`],
              ["Frecuencia", `${frequency} · ${FRECUENCIAS[frequency].detalle}`],
              [
                "Tarifa aplicada",
                presupuesto.aplicaMinimo
                  ? `Mínimo por visita (${eur(presupuesto.base)})`
                  : `${eur(presupuesto.base)} por visita`,
              ],
              ...(presupuesto.esPuntual
                ? [["Visitas incluidas", "1 servicio"]]
                : [
                    ["Coste por visita", `${eur(presupuesto.min)} – ${eur(presupuesto.max)}`],
                    ["Estimación mensual", `${eur(mensualMin)} – ${eur(mensualMax)}`],
                  ]),
              ["IVA", "No incluido"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3 text-sm">
                <span className="text-black/60 font-medium">{label}</span>
                <span className="font-bold text-servilia-dark text-right">{value}</span>
              </div>
            ))}
          </div>

          <p className="text-xs text-black/50 leading-relaxed">
            La horquilla depende del estado del espacio, los accesos y los extras (cristales, tapicerías, fuera de horario).
            Confirma el precio por WhatsApp o pide una visita sin coste.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/34660323721?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-600 text-white font-bold px-6 py-4 rounded-2xl hover:bg-green-700 transition-colors inline-flex items-center justify-center gap-2 text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Confirmar por WhatsApp
            </a>
            <a
              href="tel:+34660323721"
              className="flex-1 bg-servilia-blue text-white font-bold px-6 py-4 rounded-2xl hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2 text-sm"
            >
              <Phone className="w-4 h-4" />
              +34 660 323 721
            </a>
            <button
              type="button"
              onClick={reset}
              className="flex-1 border-2 border-black/10 font-bold px-6 py-4 rounded-2xl hover:bg-servilia-gray transition-colors inline-flex items-center justify-center gap-2 text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              Calcular otro
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
