# Wati Admin Panel

Panel web administrativo para el servicio IoT **Wati**: mapa interactivo de Santa Cruz, gestión de clientes y registro de instalaciones por técnicos.

## Características

- Mapa Leaflet + OpenStreetMap con distritos en GeoJSON y marcadores de dispositivos
- Listado y búsqueda de clientes (`users` con `role: client`)
- Formulario de registro de clientes (datos, ubicación, dispositivo IoT)
- Autenticación Google + control de roles (`admin` / `technician`)
- Cloud Functions: `registerClient`, `setAdminClaim`
- Modo demo local sin Firebase (`VITE_DEMO_MODE=true`)

## Inicio rápido

```bash
npm install
npm run dev
```

Con `.env` que incluya `VITE_DEMO_MODE=true` (ya incluido por defecto) puedes explorar el panel con datos de ejemplo.

## Configuración Firebase

1. Crea una app web en el proyecto Firebase del equipo mobile.
2. Copia `.env.example` a `.env` y completa las variables `VITE_FIREBASE_*`.
3. Desactiva el modo demo: `VITE_DEMO_MODE=false`.
4. Habilita **Google Sign-In** en Authentication.
5. Añade el correo del admin en la variable de entorno de la función:
   `ALLOWED_ADMIN_EMAILS=admin@tuempresa.com`
6. Tras el primer login, invoca `setAdminClaim` (desde la consola o un script) y vuelve a iniciar sesión.

## Despliegue

```bash
npm run build
firebase deploy --only hosting,functions,firestore:rules
```

## Estructura

```
src/
  components/   MapView, ClientList, RegisterClientForm, LocationPicker
  hooks/        useFirebaseAuth, useClients, useDevices
  layouts/      DashboardLayout
  pages/        Login, Map, Clients, ClientDetail, RegisterClient
  services/     firebase.js
public/geodata/ santa-cruz-districts.geojson
functions/      registerClient, setAdminClaim
```

## Paleta de colores

| Uso        | Color     |
|------------|-----------|
| Primary    | `#4A9B8A` |
| Secondary  | `#C46D5E` |
| Accent     | `#C77966` |
| Neutral    | `#747876` |
| Background | `#f5f5f5` |

Fuentes: **Space Grotesk** (títulos), **Inter** (cuerpo).

## Nota sobre GeoJSON

El archivo `public/geodata/santa-cruz-districts.geojson` usa polígonos aproximados para desarrollo. Sustitúyelo por el shapefile oficial de distritos municipales cuando esté disponible.
