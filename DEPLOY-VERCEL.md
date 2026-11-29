# Subir Servilia a Vercel

Guía paso a paso para publicar este frontend (Next.js 13.4 + Tailwind) en Vercel.

---

## 0. Antes de empezar

- **No hay variables de entorno ni secretos.** La web es solo frontend: la calculadora de presupuesto, los modales y el formulario no llaman a ninguna API ni base de datos.
- **No hay rutas de API** ni cron jobs, así que no hace falta configurar nada de backend.
- Necesitas una cuenta en [vercel.com](https://vercel.com) (el plan gratuito Hobby sirve) y este proyecto en un repositorio de Git (GitHub, GitLab o Bitbucket).

> Ojo con la carpeta: este proyecto vive dentro de `temp/whangamedia/Frontend`. Para Vercel, **la raíz del proyecto es esta carpeta `Frontend`**, no la carpeta que la contiene.

---

## 1. Preparar el repositorio

Si aún no es un repo propio:

```bash
cd temp/whangamedia/Frontend
git init
git add .
git commit -m "Servilia: web de servicios de limpieza"
```

Crea el repositorio vacío en GitHub y conecta:

```bash
git remote add origin https://github.com/TU-USUARIO/servilia-frontend.git
git branch -M main
git push -u origin main
```

El `.gitignore` de esta carpeta ya excluye `node_modules/`, `.next/`, `screenshots/`, los `*.txt` de trabajo y los dos `.jpg` de la raíz, así que el repo queda con el código de la web. Las carpetas `content/` y `scripts/` **sí se suben** (son la investigación SEO y los generadores de páginas, pesan poco). Revisa con `git status` antes de hacer push: no debe aparecer `node_modules`.

---

## 2. Opción A — Importar desde el panel (recomendada)

1. Entra en [vercel.com/new](https://vercel.com/new) y elige **Import Git Repository**.
2. Selecciona el repositorio `servilia-frontend`.
3. En **Configure Project**:
   - **Framework Preset**: `Next.js` (lo detecta solo).
   - **Root Directory**: déjalo en `./` si el repo contiene la carpeta `Frontend` como raíz. Si has subido un repo con `Frontend` dentro de una carpeta padre, pulsa **Edit** y selecciona `Frontend`.
   - **Build Command**: `next build` (por defecto).
   - **Output Directory**: dejar vacío (Next.js gestiona su propio output).
   - **Install Command**: `npm ci` (por defecto con `package-lock.json`).
   - **Node.js Version**: 20.x o 22.x, cualquiera funciona con este Next.
4. **Environment Variables**: ninguna. Pulsa **Deploy**.
5. En 1–2 minutos tendrás una URL tipo `servilia-frontend.vercel.app`.

---

## 3. Opción B — Desde la terminal con la CLI

```bash
cd temp/whangamedia/Frontend
npm i -g vercel     # o: npx vercel
vercel login
vercel              # despliegue de preview; la primera vez pregunta el proyecto
vercel --prod       # despliegue a producción
```

En las preguntas iniciales:

- **Set up and deploy?** → `y`
- **Which scope?** → tu cuenta
- **Link to existing project?** → `n` la primera vez
- **What's your project's name?** → `servilia-frontend`
- **In which directory is your code located?** → `./`
- **Want to modify these settings?** → `n` (Next.js se detecta solo)

---

## 4. Dominio propio (opcional)

1. En el proyecto: **Settings → Domains → Add**.
2. Escribe el dominio (por ejemplo `servilia.es`) y elige si quieres `www` también.
3. Vercel te da los registros DNS:
   - Dominio raíz (`servilia.es`): registro **A** → `76.76.21.21`.
   - Subdominio (`www.servilia.es`): registro **CNAME** → `cname.vercel-dns.com`.
4. Crea esos registros en tu proveedor de dominio y espera la propagación (de minutos a unas horas). El certificado HTTPS se emite solo.

---

## 5. Comprobar tras el despliegue

Abre la URL de producción y verifica:

- [ ] `/` carga con las 16 tarjetas de servicios y el bloque "Sectores con plan propio".
- [ ] `/servicios` lista los 16 servicios y todos los enlaces abren.
- [ ] `/presupuesto` calcula: prueba por ejemplo *Oficina o despacho*, 100 m², *Varias veces por semana* → debe dar una horquilla por visita y una estimación mensual.
- [ ] El aviso de cookies aparece abajo, se cierra y **no vuelve** al recargar.
- [ ] La oferta de salida aparece al sacar el ratón por arriba y no se repite en la misma sesión.
- [ ] `/privacidad`, `/cookies`, `/precios`, `/empresa` y `/contacto` responden.
- [ ] La consola del navegador no muestra errores.

---

## 6. Actualizar la web

Cada `git push` a `main` despliega automáticamente a producción; el resto de ramas generan una *Preview URL*.

```bash
git add .
git commit -m "Ajuste de precios"
git push
```

---

## 7. Notas técnicas y problemas frecuentes

- **Imágenes**: la foto del hero se carga desde Unsplash con `<img>` normal, no con `next/image`, así que no hace falta configurar `remotePatterns` en `next.config.js`. Si algún día usas `next/image` con dominios externos, añádelos ahí.
- **Aviso `@next/swc-win32-x64-msvc is not a valid Win32 application`**: aparece solo en local en este equipo (mezcla de binarios de Next). No afecta al build de Vercel, que instala sus propias dependencias en Linux.
- **No subir `node_modules` ni `.next`**: el `.gitignore` ya los excluye. Si el push tarda muchísimo, es que se colaron.
- **404 en las subpáginas** (`/servicios/oficinas`, etc.): significa que el *Root Directory* apunta a la carpeta equivocada. Vuelve a **Settings → General → Root Directory** y selecciona `Frontend`.
- **Fallo de build por Node**: fija la versión en **Settings → General → Node.js Version** a 20.x.
- **El formulario no envía nada**: es una demo sin backend. Para recibir solicitudes reales hay que conectar un servicio de formularios o una ruta de API; la calculadora del presupuesto funciona al 100 % en el navegador.
- **Oferta de salida en iOS/Safari**: no se puede interceptar el cierre de pestaña; allí solo salta con el gesto de subir tras haber bajado por la página. Es una limitación del navegador, no un fallo.

---

## 8. Checklist rápido

```
[ ] Repo creado con .gitignore
[ ] push a GitHub
[ ] Import en vercel.com/new (Root Directory correcto)
[ ] Deploy sin variables de entorno
[ ] Revisar las rutas y la calculadora en producción
[ ] (Opcional) Dominio propio + DNS
```
