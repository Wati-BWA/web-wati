# Wati Admin Panel

Panel administrativo frontend para la gestión de clientes y dispositivos IoT del proyecto **Wati**. Incluye mapas interactivos, registro de instalaciones y control de acceso por roles.

**Estado:** listo para desarrollo local (Vite + React). Vite 8 usado en este repo.

## Contenido

- Descripción
- Requisitos
- Instalación y desarrollo
- Configuración de Firebase
- Scripts disponibles
- Estructura del proyecto
- Despliegue

## Descripción

Proyecto React (Vite) que proporciona:

- Vista de mapa con distritos (GeoJSON) y marcadores de dispositivos.
- CRUD básico de clientes y registro de instalaciones.
- Autenticación con Google y control de roles (`admin`, `technician`).
- Modo demo local para desarrollo sin Firebase.

## Requisitos

- Node.js >= 18 (probado con Node 22)
- npm

## Instalación

1. Instala dependencias:

```bash
npm install
```

1. Levantar modo desarrollo:

```bash
npm run dev
# Visita: http://localhost:5173
```

1. Generar build de producción:

```bash
npm run build
```

## Variables de entorno

- Copia `.env.example` a `.env` y añade tus valores (si existe). Opciones importantes:
  - `VITE_DEMO_MODE=true` — activa datos demo locales.
  - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, etc. — credenciales Firebase.

No incluya credenciales sensibles en el repositorio.

## Configuración de Firebase

1. Crea la app web en Firebase Console.
2. Completa las variables `VITE_FIREBASE_*` en `.env`.
3. Habilita Google Sign-In en Authentication.
4. Si usas funciones cloud, despliega con `firebase deploy --only functions` y configura `ALLOWED_ADMIN_EMAILS` según corresponda.

Nota: para desarrollo rápido puedes mantener `VITE_DEMO_MODE=true`.

## Scripts (resumen)

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Previsualizar el build
npm run lint     # Ejecutar ESLint
```

## Estructura principal

```
package.json
src/
  main.jsx              # Entrada
  App.jsx               # Rutas y layout
  components/           # Componentes UI (MapView, ClientList, etc.)
  pages/                # Páginas por ruta
  hooks/                # Hooks personalizados
  services/firebase.js  # Inicialización Firebase
public/geodata/         # GeoJSON de distritos
```

## Despliegue

Ejemplo con Firebase Hosting:

```bash
npm run build
firebase deploy --only hosting,firestore:rules,functions
```

Otras plataformas (Netlify/Vercel) aceptan la carpeta `dist/` generada por `npm run build`.

## Troubleshooting

- Si Vite falla con errores de "native binding" (rolldown), elimina `node_modules` y `package-lock.json` y ejecuta `npm install` de nuevo.
- Para exponer el servidor en la LAN: `npm run dev -- --host`.

## Contribuir

- Crea una rama por feature y abre un PR.
- Ejecuta `npm run lint` antes de subir.

## Contacto

- Autor: Moisés

---
Archivo actualizado por asistente para mejorar estructura y claridad. Ajusta las secciones de configuración según tu entorno.
