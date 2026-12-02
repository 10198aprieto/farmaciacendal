# Desplegar Farmacia Cendal en Vercel

Vale para `farmaciacendal.vercel.app` y para el dominio propio `farmaciacendal.es`.
La web publicada en Lovable (`farmaciacendal.lovable.app`) sigue activa: Vercel es
una copia aparte que se actualiza al subir código nuevo.

## 1. Subir el código a un repositorio que Vercel pueda leer

Vercel no puede leer el repositorio interno de Lovable, así que hace falta uno de
estos dos:

- **Sincronización con GitHub (recomendado):** en el editor de Lovable,
  Project settings → **Git sync** → conecta tu cuenta de GitHub y elige el
  repositorio. Cada cambio que se guarda en Lovable se sube ahí solo.
- **Subida manual:** descarga el código del proyecto y súbelo a un repositorio
  tuyo de GitHub o GitLab.

## 2. Crear el proyecto en Vercel

1. En Vercel: **Add New → Project** → importa el repositorio, rama `main`.
2. Framework: **Vite**.
3. Build command: `bun run build` (si Vercel usa npm: `npm run build`).
4. Install command: `bun install --frozen-lockfile` (con npm: `npm install`).
5. Node.js: **22**.
6. **Output directory: déjalo vacío.** La build genera sola `.vercel/output` y
   Vercel lo detecta; ponerlo a mano estropea el despliegue.

## 3. Variables de entorno (Environment Variables)

Añádelas en Vercel → Project → Settings → Environment Variables (Production) y
vuelve a desplegar.

| Variable                        | Valor                                                                | Para qué                                |
| ------------------------------- | -------------------------------------------------------------------- | --------------------------------------- |
| `VITE_SUPABASE_URL`             | `https://c--31474cd0-87c0-41d1-8bd3-482ea1093c63-prod.lovable.cloud` | El navegador habla con la base de datos |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_w1Hcqp5BRQArvqHcK6qLWg_Q85CypVm`                     | Clave pública del navegador             |
| `SUPABASE_URL`                  | el mismo valor de arriba                                             | El servidor habla con la base de datos  |
| `SUPABASE_PUBLISHABLE_KEY`      | el mismo valor de arriba                                             | Clave pública del servidor              |
| `GOOGLE_API_KEY`                | la clave secreta de Google Places                                    | Reseñas de Google en la portada         |

`GOOGLE_API_KEY` es secreta: cópiala de Lovable → Project settings → Secrets, no
la subas al repositorio.

Opcional: `VITE_LOVABLE_OAUTH_BROKER_URL` solo si alguna vez cambia la dirección
publicada en Lovable de la que ahora usa el acceso con Google.

## 4. Autorizar las direcciones para «Continuar con Google»

El acceso con Google lo gestiona Lovable y solo devuelve la sesión a direcciones
autorizadas. Añádelas en Lovable: **More → Users → Auth settings → Advanced →
Redirect URLs**, una por línea:

```
https://farmaciacendal.vercel.app/**
https://farmaciacendal.es/**
https://www.farmaciacendal.es/**
```

(`/**` al final es importante: autoriza también `/auth`, `/admin`… y el límite
es de 50 direcciones.)

Con el correo y la contraseña no hace falta nada de esto: funcionan en cualquier
dirección.

## 5. Dominio propio

En Vercel → Project → Settings → Domains, añade `farmaciacendal.es` y apunta el
DNS que Vercel te pida (normalmente un registro `A`/`CNAME` en tu registrador).
Después de eso, repite el paso 4 con las direcciones definitivas y revisa que el
enlace del correo de confirmación lleve al dominio nuevo.

## 6. Comprobar después de desplegar

- Abrir la home: horarios, avisos, foto de la fachada y la tira de reseñas
  (las reseñas y los contenidos editables los sirve el servidor).
- Entrar en `/auth` con el correo y la contraseña del equipo y ver `/admin`.
- Probar «Continuar con Google» con una cuenta autorizada.
- Enviar el formulario de contacto y verlo en el panel.
- Ver la galería de fotos del panel (las URLs firmadas valen en cualquier
  dominio).

## Cosas a tener en cuenta

- Los cambios de base de datos y de contenido hechos desde el panel afectan a
  las dos webs a la vez: usan la misma base de datos.
- El aviso de cookies y Google Analytics funcionan igual; Analytics empieza a
  recibir datos del dominio nuevo en cuanto alguien acepta las cookies.
- Si cambias la dirección de Vercel (por ejemplo de `farmaciacendal.vercel.app`
  a otra), hay que autorizar la nueva en el paso 4.
