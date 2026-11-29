import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de privacidad — Servilia",
  description:
    "Política de privacidad de Servilia: qué datos personales tratamos, con qué finalidad, durante cuánto tiempo y cómo ejercer tus derechos (RGPD y LOPDGDD).",
  robots: { index: true, follow: true },
};

const secciones = [
  {
    titulo: "1. Responsable del tratamiento",
    parrafos: [
      "El responsable del tratamiento de los datos personales recogidos en este sitio web es Servilia, con domicilio en Calle Santa María, 14, 3.º 2.ª, 08340 Vilassar de Mar (Barcelona), teléfono +34 660 323 721 y correo electrónico servilia@gmail.com.",
      "Puedes contactar con nosotros por cualquiera de esas vías para cualquier cuestión relacionada con tus datos personales.",
    ],
  },
  {
    titulo: "2. Qué datos tratamos",
    parrafos: [
      "Tratamos únicamente los datos que nos facilitas voluntariamente cuando nos pides un presupuesto, nos escribes por correo electrónico, nos llamas o nos contactas por WhatsApp: nombre o empresa, teléfono, correo electrónico y la información sobre el inmueble o el servicio que necesitas (tipo de espacio, superficie, frecuencia y notas que quieras añadir).",
      "No solicitamos datos especialmente protegidos (salud, ideología, religión, etc.) y te pedimos que no nos los envíes.",
    ],
  },
  {
    titulo: "3. Para qué usamos los datos y con qué base legal",
    parrafos: [
      "Usamos tus datos para responder a tu solicitud, elaborar y enviarte el presupuesto, organizar una visita y, si contratas, prestar el servicio y gestionar la facturación.",
      "La base jurídica es tu consentimiento al enviarnos la solicitud (art. 6.1.a RGPD), la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD) y, cuando ya eres cliente, el cumplimiento de la relación contractual y de nuestras obligaciones legales y fiscales (art. 6.1.b y 6.1.c RGPD).",
      "No usamos tus datos para enviarte comunicaciones comerciales que no hayas solicitado.",
    ],
  },
  {
    titulo: "4. Cuánto tiempo los conservamos",
    parrafos: [
      "Los datos de solicitudes que no llegan a convertirse en un servicio se conservan durante un máximo de un año desde el último contacto. Si contratas, se conservan mientras dure la relación y, después, durante los plazos exigidos por la normativa fiscal y contable (con carácter general, seis años).",
    ],
  },
  {
    titulo: "5. A quién se comunican",
    parrafos: [
      "No cedemos tus datos a terceros, salvo obligación legal. Solo acceden a ellos los proveedores que necesitamos para que la web y el servicio funcionen (alojamiento web y proveedor de correo electrónico), que actúan como encargados del tratamiento con contrato y con garantías adecuadas.",
      "Si el proveedor está fuera del Espacio Económico Europeo, la transferencia se ampara en una decisión de adecuación o en cláusulas contractuales tipo de la Comisión Europea.",
    ],
  },
  {
    titulo: "6. Tus derechos",
    parrafos: [
      "Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a servilia@gmail.com, indicando el derecho que ejercitas y adjuntando un documento que acredite tu identidad.",
      "Te responderemos en el plazo máximo de un mes. Si no quedas satisfecho, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
    ],
  },
  {
    titulo: "7. Seguridad y menores",
    parrafos: [
      "Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a accesos no autorizados, pérdida o alteración.",
      "Los servicios de esta web se dirigen a personas mayores de 18 años. No recogemos conscientemente datos de menores; si detectamos alguno, lo eliminamos.",
    ],
  },
  {
    titulo: "8. Cambios en esta política",
    parrafos: [
      "Podemos actualizar esta política para adaptarla a cambios normativos o del servicio. La versión vigente es la publicada en esta página.",
    ],
  },
];

export default function PrivacidadPage() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      <section className="bg-servilia-gray/40 py-16 border-b border-black/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="text-xs uppercase tracking-widest text-servilia-blue font-bold flex items-center gap-2">
            <Link href="/" className="hover:underline">Inicio</Link>
            <span>/</span>
            <span>Política de privacidad</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-servilia-dark">
            Política de privacidad
          </h1>
          <p className="text-lg text-black/70 max-w-2xl leading-relaxed">
            Cómo tratamos tus datos personales cuando nos pides un presupuesto o contactas con Servilia.
          </p>
          <p className="text-sm text-black/50">Última actualización: noviembre de 2026.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        {secciones.map((s) => (
          <div key={s.titulo} className="flex flex-col gap-3">
            <h2 className="text-xl sm:text-2xl font-black text-servilia-dark">{s.titulo}</h2>
            {s.parrafos.map((p, i) => (
              <p key={i} className="text-black/70 leading-relaxed">{p}</p>
            ))}
          </div>
        ))}

        <div className="bg-servilia-gray rounded-3xl p-8 flex flex-col gap-4">
          <h2 className="text-xl font-black">¿Tienes dudas sobre tus datos?</h2>
          <p className="text-black/70 text-sm leading-relaxed">
            Escríbenos a <a href="mailto:servilia@gmail.com" className="text-servilia-blue font-bold hover:underline">servilia@gmail.com</a> o
            llámanos al <a href="tel:+34660323721" className="text-servilia-blue font-bold hover:underline">+34 660 323 721</a>.
            También puedes leer nuestra <Link href="/cookies" className="text-servilia-blue font-bold hover:underline">política de cookies</Link>.
          </p>
        </div>

        <Link
          href="/presupuesto"
          className="bg-servilia-blue text-white font-bold px-8 py-4 rounded-2xl hover:bg-blue-700 transition-colors inline-flex items-center gap-2 w-fit"
        >
          <span>Solicitar presupuesto</span>
          <ArrowRight className="w-5 h-5 text-servilia-yellow" />
        </Link>
      </section>
    </div>
  );
}
