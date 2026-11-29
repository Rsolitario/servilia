# Servilia

Sitio web corporativo y configurador de presupuestos para **Servilia Limpieza Profesional**, empresa ubicada en Vilassar de Mar y dedicada a la limpieza de viviendas, oficinas, comunidades, locales y otros sectores del Maresme y Barcelona.

La aplicación está construida con Next.js 13, React 18, TypeScript y Tailwind CSS. El presupuesto se calcula íntegramente en el navegador y no requiere API, base de datos ni variables de entorno.

## Funcionalidades

- Catálogo de 16 servicios de limpieza.
- Páginas individuales con contenido orientado a cada servicio y SEO local.
- Calculadora de presupuesto en cinco pasos:
  - tipo de servicio;
  - superficie;
  - frecuencia;
  - estimación orientativa;
  - datos de contacto opcionales.
- Estimación por visita o por servicio puntual y equivalencia mensual.
- Acceso directo por teléfono y WhatsApp desde el resumen del presupuesto.
- Menú responsive con listado desplegable de servicios.
- Aviso de consentimiento de cookies y oferta de salida.
- Diseño responsive basado en componentes con estilo tipo _bento_.
- Metadatos SEO y datos estructurados `CollectionPage`/`ItemList`.

## Stack tecnológico

- [Next.js 13](https://nextjs.org/) con App Router
- [React 18](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) para iconos
- App Router y componentes cliente cuando se necesita interactividad

## Requisitos

- Node.js 20 o 22
- npm

## Inicio rápido

Instalar las dependencias:

```bash
npm ci
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el entorno de desarrollo de Next.js |
| `npm run build` | Genera la versión optimizada de producción |
| `npm start` | Sirve el resultado de producción |
| `npm run lint` | Ejecuta la comprobación de lint de Next.js |

## Rutas principales

| Ruta | Contenido |
| --- | --- |
| `/` | Presentación general y servicios destacados |
| `/servicios` | Catálogo completo |
| `/presupuesto` | Calculadora y resumen de presupuesto |
| `/precios` | Información de tarifas y preguntas frecuentes |
| `/empresa` | Datos corporativos y forma de trabajo |
| `/contacto` | Información de contacto |
| `/cookies` | Política de cookies |
| `/privacidad` | Política de privacidad |

### Páginas de servicios

- `/servicios/oficinas`
- `/servicios/comunidades`
- `/servicios/garajes`
- `/servicios/locales_comerciales`
- `/servicios/puntuales`
- `/servicios/hogar`
- `/servicios/alfombras`
- `/servicios/apartamentos-turisticos`
- `/servicios/fachadas`
- `/servicios/fin-de-alquiler`
- `/servicios/restaurantes`
- `/servicios/hoteles`
- `/servicios/colegios`
- `/servicios/gimnasios`
- `/servicios/clinicas`
- `/servicios/naves-industriales`

## Estructura del proyecto

```text
src/
├── app/
│   ├── layout.tsx          # Layout global y metadatos
│   ├── page.tsx            # Página de inicio
│   ├── presupuesto/        # Calculadora de presupuesto
│   ├── servicios/          # Índice y páginas de servicios
│   ├── precios/
│   ├── empresa/
│   ├── contacto/
│   ├── cookies/
│   └── privacidad/
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── CookieConsent.tsx
│   └── ExitOffer.tsx
└── lib/
    └── pricing.ts          # Tarifas y motor de cálculo
```

Otros directorios del repositorio:

- `content/`: textos de apoyo, páginas, palabras clave e investigaciones SEO.
- `scripts/`: generadores y utilidades de contenido.
- `screenshots/`: capturas de referencia visual.
- `public/`: recursos estáticos, si se añaden al proyecto.

## Motor de presupuestos

La lógica se encuentra en [src/lib/pricing.ts](src/lib/pricing.ts). Define:

- tarifa por metro cuadrado de cada servicio;
- tarifa mínima por visita;
- frecuencia de mantenimiento;
- número de visitas mensuales estimadas;
- ajuste por recurrencia;
- horquilla orientativa del resultado.

El cálculo:

1. limita la superficie entre 10 y 20.000 m²;
2. compara la tarifa por superficie con el mínimo del servicio;
3. aplica el factor correspondiente a la frecuencia;
4. redondea el resultado a múltiplos de 5 €;
5. genera una horquilla cercana al 88 %–112 % del importe base.

Para los servicios puntuales se presenta el precio del servicio completo. Para los servicios recurrentes se muestran el coste por visita y una estimación mensual.

> Los importes son orientativos y no incluyen IVA. El precio definitivo puede variar según el estado del espacio, los accesos y los extras solicitados.

## Variables de entorno

La aplicación no necesita variables de entorno. El configurador, el menú, los modales y las páginas funcionan sin servicios externos ni credenciales.

Las imágenes remotas del sitio se cargan mediante etiquetas `<img>`; no es necesario configurar `remotePatterns` en `next.config.js` mientras se conserve este comportamiento.

## Desarrollo y producción

Comprobar la versión de producción localmente:

```bash
npm ci
npm run build
npm start
```

La aplicación se sirve por defecto en `http://localhost:3000`.

## Despliegue

El proyecto está preparado para desplegarse como aplicación Next.js en Vercel.

Consultar [DEPLOY-VERCEL.md](DEPLOY-VERCEL.md) para la guía completa, incluyendo:

- creación y conexión del repositorio;
- importación en Vercel;
- configuración del directorio raíz;
- dominio propio y DNS;
- comprobaciones posteriores al despliegue;
- problemas frecuentes.

Resumen:

```text
Framework: Next.js
Build Command: next build
Install Command: npm ci
Root Directory: ./
Environment Variables: ninguna
```

Cada cambio enviado a la rama principal puede generar un despliegue de producción.

## Limitaciones actuales

- El formulario de datos de contacto no envía ni almacena información.
- Los datos del calculador no se persisten en una base de datos.
- No existe autenticación ni área privada.
- WhatsApp y teléfono son los canales configurados para continuar una solicitud.
- Las estadísticas y las opiniones mostradas en la interfaz deben mantenerse coordinadas con las fuentes comerciales reales.

## Licencia

Proyecto privado de Servilia. Añadir aquí la licencia o las condiciones de uso antes de publicar el código en repositorios públicos.
