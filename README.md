# Hexa — Full-Stack Starter

Boilerplate de arquitectura limpia para construir aplicaciones web empresariales.  
**Frontend**: React 19 + TypeScript + Vite + TailwindCSS  
**Backend**: Node.js + Express 5 + PostgreSQL + WebSockets

---

## Tabla de contenidos

1. [Estructura del proyecto](#estructura-del-proyecto)
2. [Inicio rápido](#inicio-rápido)
3. [Variables de entorno](#variables-de-entorno)
4. [Arquitectura del frontend](#arquitectura-del-frontend)
5. [Cómo crear un módulo nuevo](#cómo-crear-un-módulo-nuevo)
6. [Cómo registrar una página en el sidebar](#cómo-registrar-una-página-en-el-sidebar)
7. [Tiempo real (WebSocket)](#tiempo-real-websocket)
8. [Acceso desde el celular](#acceso-desde-el-celular)
9. [Arquitectura del backend](#arquitectura-del-backend)
10. [Base de datos y migraciones](#base-de-datos-y-migraciones)
11. [Tests](#tests)
12. [Convenciones de código](#convenciones-de-código)

---

## Estructura del proyecto

```
Hexa/
├── my-react-app/        ← Frontend React
└── my-node-backend/     ← Backend Node.js
```

### Frontend (`my-react-app/src/`)

```
src/
├── app/
│   ├── main.tsx              ← Punto de entrada (ReactDOM)
│   ├── App.tsx               ← Providers raíz (QueryClient, Router, Toaster)
│   ├── router.tsx            ← Definición de rutas
│   └── pages.registry.ts     ← Metadatos de páginas (label, icono, grupo)
│
├── modules/                  ← Un directorio por dominio
│   ├── auth/                 ← Login, registro, JWT
│   ├── module-x/             ← Módulo de ejemplo — COPIA ESTO
│   │   ├── adapters/
│   │   │   └── module-x.api.ts     ← Llamadas HTTP al backend
│   │   ├── domain/
│   │   │   └── module-x.entity.ts  ← Interfaces / tipos de dominio
│   │   ├── use-cases/
│   │   │   └── module-x.hooks.ts   ← React Query hooks
│   │   └── ui/pages/
│   │       └── ExamplePage.tsx     ← Página CRUD completa
│   └── realtime/
│       └── ui/pages/
│           └── RealtimePage.tsx    ← Demo WebSocket / modo simulado
│
├── shared/
│   ├── api/                  ← APIs compartidas (preferences)
│   ├── components/           ← PrivateRoute, ErrorBoundary
│   ├── hooks/                ← useAuth, usePagination, useRealtime…
│   ├── store/                ← Zustand stores (auth, theme, ui, nav)
│   ├── ui/                   ← Librería de componentes UI
│   └── utils/                ← http client, color utils, format…
│
├── ui/
│   └── components/
│       └── layout/           ← PageWrapper, Sidebar, Navbar
│
└── styles/
    └── index.css             ← Variables CSS, tokens, dark mode
```

---

## Inicio rápido

### Requisitos

- Node.js ≥ 18
- PostgreSQL ≥ 14
- (Opcional) Redis ≥ 6

### 1. Clonar e instalar

```bash
git clone https://github.com/andersoncoronado-art/Hexa.git
cd Hexa

# Frontend
cd my-react-app && npm install

# Backend
cd ../my-node-backend && npm install
```

### 2. Configurar variables de entorno

```bash
# Backend
cd my-node-backend
cp .env.example .env
# → Edita DB_HOST, DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET

# Frontend
cd ../my-react-app
cp .env.example .env
# → Ajusta VITE_API_URL y VITE_WS_URL si es necesario
```

### 3. Base de datos

```bash
cd my-node-backend
npm run migrate   # crea las tablas
npm run seed      # datos de prueba (opcional)
```

### 4. Arrancar

```bash
# Terminal 1 — Backend
cd my-node-backend && npm run dev

# Terminal 2 — Frontend
cd my-react-app && npm run dev
```

Frontend: http://localhost:5173  
Backend:  http://localhost:3000  
API docs: http://localhost:3000/api-docs

---

## Variables de entorno

### Backend (`my-node-backend/.env`)

| Variable | Default | Descripción |
|---|---|---|
| `PORT` | `3000` | Puerto del servidor |
| `NODE_ENV` | `development` | Entorno |
| `DB_HOST` | `localhost` | Host de PostgreSQL |
| `DB_PORT` | `5432` | Puerto de PostgreSQL |
| `DB_NAME` | `hexa_db` | Nombre de la base de datos |
| `DB_USER` | `postgres` | Usuario de PostgreSQL |
| `DB_PASSWORD` | — | Contraseña |
| `JWT_SECRET` | — | **Requerido** — clave secreta para JWT |
| `JWT_EXPIRES_IN` | `7d` | Expiración del token |
| `REDIS_URL` | — | Opcional — mejora rendimiento de sesiones |
| `CORS_ORIGIN` | `http://localhost:5173` | Origen permitido |

### Frontend (`my-react-app/.env`)

| Variable | Default | Descripción |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3000/api` | URL base del backend |
| `VITE_WS_URL` | `ws://localhost:3000/ws` | URL del WebSocket |
| `VITE_GOOGLE_CLIENT_ID` | — | Opcional — OAuth Google |

---

## Arquitectura del frontend

Cada módulo sigue el patrón **Ports & Adapters** (Hexagonal):

```
módulo/
├── adapters/         ← Implementación: HTTP calls, localStorage, etc.
├── domain/           ← Entidades e interfaces puras (sin dependencias)
├── ports/            ← Interfaces que definen contratos (opcional)
├── use-cases/        ← Hooks React Query (lógica de negocio UI)
└── ui/
    ├── components/   ← Componentes reutilizables del módulo
    └── pages/        ← Páginas completas (una por ruta)
```

### Flujo de datos

```
Página (UI)
  └─ hook (use-cases/module.hooks.ts)
       └─ React Query
            └─ API adapter (adapters/module.api.ts)
                 └─ http client (shared/utils/http.ts)
                      └─ Backend REST API
```

### Stores (Zustand)

| Store | Archivo | Qué guarda |
|---|---|---|
| `useAuthStore` | `shared/store/auth.store.ts` | Usuario, tokens, estado de login |
| `useThemeStore` | `shared/store/theme.store.ts` | Color primario, dark mode, tamaño fuente |
| `useNavStore` | `shared/store/nav.store.ts` | Grupos y páginas del sidebar |
| `useUIStore` | `shared/store/ui.store.ts` | Estado del sidebar (colapso, mobile) |

---

## Cómo crear un módulo nuevo

### Paso 1 — Copia el módulo de ejemplo

```bash
cp -r my-react-app/src/modules/module-x my-react-app/src/modules/productos
```

### Paso 2 — Renombra los archivos y tipos

```
modules/productos/
├── adapters/productos.api.ts      ← cambia moduleXApi → productosApi, endpoint → /productos
├── domain/producto.entity.ts      ← define tu interfaz Producto { id, nombre, precio, … }
├── use-cases/productos.hooks.ts   ← cambia moduleXApi → productosApi, KEY → 'productos'
└── ui/pages/ProductosPage.tsx     ← adapta los campos del formulario y tabla
```

### Paso 3 — Registra la ruta

En `src/app/router.tsx`:

```tsx
import { ProductosPage } from '@/modules/productos/ui/pages/ProductosPage'

// Dentro de los children:
{ path: 'productos', element: <ProductosPage /> },
```

### Paso 4 — Registra la página

En `src/app/pages.registry.ts`:

```ts
import { Package } from 'lucide-react'

// Agrega al array PAGES_REGISTRY:
{
  path: '/productos',
  label: 'Productos',
  icon: Package,
  description: 'Gestión del catálogo de productos',
  group: 'Inventario',
},
```

### Paso 5 — El sidebar se actualiza solo

El `nav.store` persiste la configuración. Si quieres que aparezca por defecto, agrega el path a `DEFAULT_GROUPS` en `shared/store/nav.store.ts`.

---

## Cómo registrar una página en el sidebar

El sidebar lee de `useNavStore().groups`. Hay dos formas de agregar páginas:

### Automático (por defecto)

Edita `DEFAULT_GROUPS` en `src/shared/store/nav.store.ts`:

```ts
const DEFAULT_GROUPS: NavGroup[] = [
  {
    id: 'mi-grupo',
    label: 'Mi Grupo',
    items: [
      { id: 'mi-pagina', path: '/mi-pagina' },
    ],
  },
]
```

### Manual (configuración de apariencia)

El sidebar tiene un panel de **Apariencia** en la parte inferior.  
Próximamente: editor visual de navegación integrado en el sidebar.

---

## Tiempo real (WebSocket)

### Cómo funciona

1. `RealtimePage` abre una conexión WebSocket a `VITE_WS_URL`.
2. Si la conexión falla en 3 s, activa el **modo simulado** (genera eventos ficticios con `setInterval`).
3. Cada mensaje JSON del servidor se parsea como `{ type, payload }` y aparece en el feed.

### Protocolo de mensajes del backend

El backend debe enviar mensajes con esta forma:

```json
{ "type": "created", "payload": { "entity": "Producto", "id": 42 } }
{ "type": "updated", "payload": { "entity": "Pedido",   "id": 7  } }
{ "type": "deleted", "payload": { "entity": "Usuario",  "id": 3  } }
{ "type": "ping",    "payload": { "uptime": 12345 } }
```

### Usar realtime en tu módulo

```ts
import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

// Dentro de tu componente:
useEffect(() => {
  const ws = new WebSocket(import.meta.env.VITE_WS_URL)
  ws.onmessage = (msg) => {
    const { type } = JSON.parse(msg.data)
    if (type === 'created' || type === 'updated' || type === 'deleted') {
      queryClient.invalidateQueries({ queryKey: ['tu-clave'] })
    }
  }
  return () => ws.close()
}, [])
```

---

## Acceso desde el celular

El servidor Vite ya está configurado con `host: true` en `vite.config.ts`, lo que expone la app en toda la red local.

1. Asegúrate de que ambos dispositivos estén en la misma red Wi-Fi.
2. Inicia el servidor: `npm run dev`
3. Vite mostrará algo así en la terminal:
   ```
   ➜  Local:    http://localhost:5173/
   ➜  Network:  http://192.168.1.XX:5173/
   ```
4. Abre esa IP en el navegador de tu celular.

Si usas VS Code con **Port Forwarding**:
1. `Ctrl+Shift+P` → "Forward a Port" → puerto `5173`.
2. VS Code genera una URL pública `https://*.devtunnels.ms/`.
3. Comparte esa URL para acceso remoto (fuera de la red local).

---

## Arquitectura del backend

```
my-node-backend/src/
├── app.ts              ← Express app (middleware, rutas)
├── server.ts           ← Arranque del servidor
├── config/
│   ├── env.ts          ← Validación de variables de entorno (Zod)
│   ├── database.ts     ← Pool de PostgreSQL
│   ├── redis.ts        ← Cliente Redis (opcional)
│   └── swagger.ts      ← Configuración OpenAPI
├── modules/            ← Módulos de dominio (misma estructura que frontend)
│   ├── auth/           ← Login, registro, refresh token, Google OAuth
│   ├── user/           ← CRUD de usuarios
│   ├── role/           ← Roles y permisos
│   ├── preferences/    ← Preferencias del usuario
│   └── module-x/       ← Módulo de ejemplo
├── shared/
│   ├── errors/         ← Clases de error y handler global
│   ├── middlewares/    ← Auth, rate-limit, validación
│   ├── realtime/       ← Adaptadores WebSocket y SSE
│   └── utils/          ← Logger (Pino), paginación
└── database/
    ├── migrations/     ← Migraciones SQL
    └── seeds/          ← Datos iniciales
```

### Crear un módulo en el backend

```
modules/productos/
├── adapters/
│   ├── entry/
│   │   ├── productos.controller.ts   ← Handlers HTTP
│   │   └── productos.routes.ts       ← Express Router
│   └── exit/
│       └── productos.repository.ts   ← Consultas PostgreSQL
├── domain/
│   └── producto.entity.ts
├── dtos/
│   ├── create-producto.dto.ts
│   └── update-producto.dto.ts
├── ports/
│   └── productos.repository.port.ts  ← Interfaz (para tests)
└── use-cases/
    ├── __tests__/
    ├── createProducto.ts
    ├── getProductos.ts
    ├── updateProducto.ts
    └── deleteProducto.ts
```

Registra el router en `src/app.ts`:

```ts
import productosRoutes from '@/modules/productos/adapters/entry/productos.routes'
app.use('/api/productos', authMiddleware, productosRoutes)
```

---

## Base de datos y migraciones

Las migraciones son archivos TypeScript numerados:

```
database/migrations/
├── 001_create_sessions.ts
├── 002_create_users.ts
└── run.ts       ← Ejecuta todas las migraciones en orden
```

### Crear una migración

```ts
// database/migrations/005_create_productos.ts
import { pool } from '@/config/database'

export async function up() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS productos (
      id          SERIAL PRIMARY KEY,
      nombre      TEXT NOT NULL,
      precio      NUMERIC(10,2) NOT NULL,
      status      TEXT NOT NULL DEFAULT 'active',
      created_at  TIMESTAMPTZ DEFAULT NOW(),
      updated_at  TIMESTAMPTZ DEFAULT NOW()
    )
  `)
}

export async function down() {
  await pool.query('DROP TABLE IF EXISTS productos')
}
```

Ejecutar:
```bash
npm run migrate
```

---

## Tests

```bash
# Frontend
cd my-react-app && npm test

# Backend
cd my-node-backend && npm test
```

Los tests están en carpetas `__tests__/` junto al código que prueban:
- **Frontend**: `src/modules/*/use-cases/__tests__/`
- **Backend**: `src/modules/*/use-cases/__tests__/`

Framework: **Vitest** + React Testing Library (frontend).

---

## Convenciones de código

| Convención | Ejemplo |
|---|---|
| Nombres de módulos | `kebab-case`: `module-x`, `user-profile` |
| Componentes React | `PascalCase`: `ExamplePage`, `UserCard` |
| Hooks | `camelCase` con prefijo `use`: `useModuleX`, `useAuth` |
| API adapters | `camelCase` con sufijo `Api`: `moduleXApi`, `authApi` |
| Stores | `camelCase` con sufijo `Store`: `useNavStore`, `useThemeStore` |
| Entidades | `PascalCase` sin sufijo: `ModuleX`, `User` |
| DTOs | Sufijo `Dto`: `CreateModuleXDto`, `UpdateUserDto` |
| Rutas backend | Plural + kebab-case: `/api/module-x`, `/api/user-profiles` |
| Rutas frontend | Sin `/api`, kebab-case: `/module-x`, `/user-profile` |

---

## Scripts disponibles

### Frontend

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # previsualizar build
npm test         # ejecutar tests
```

### Backend

```bash
npm run dev      # servidor con hot-reload (nodemon)
npm run build    # compilar TypeScript
npm start        # iniciar build compilado
npm run migrate  # ejecutar migraciones
npm run seed     # insertar datos de prueba
npm test         # ejecutar tests
```

---

## Roadmap

- [ ] Editor visual de navegación del sidebar
- [ ] Módulo de Usuarios y Roles completo
- [ ] Notificaciones push (SSE)
- [ ] Internacionalización (i18n)
- [ ] Docker Compose listo para producción
- [ ] CI/CD con GitHub Actions

---

Hecho con ❤️ usando la arquitectura Hexagonal / Ports & Adapters.
