# CRM Módulo Contactos - Frontend

Aplicación web desarrollada con Next.js para la gestión de clientes del CRM.

## Tecnologías

- **Next.js** v16 - Framework de React con App Router
- **React** v19 - Librería UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** v4 - Estilos utilitarios
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos

## Arquitectura

El proyecto utiliza el App Router de Next.js con una estructura modular:

```
src/
├── app/                         # Rutas de la aplicación
│   ├── clientes/
│   │   └── page.tsx             # Página de clientes
│   ├── globals.css              # Estilos globales
│   ├── layout.tsx               # Layout principal
│   └── page.tsx                 # Redirección a /clientes
│
├── components/                  # Componentes reutilizables
│   ├── ClientesTable.tsx        # Tabla de clientes
│   ├── CreateClienteModal.tsx   # Modal de creación
│   ├── Pagination.tsx           # Paginación
│   ├── Sidebar.tsx              # Barra lateral
│   └── StatsCard.tsx            # Tarjetas de estadísticas
│
├── lib/                         # Utilidades y configuración
│   └── api.ts                   # Cliente API con Axios
│
└── types/                       # Definiciones TypeScript
    └── cliente.ts               # Tipos de cliente
```

## Componentes

### Layout

- **Sidebar** - Navegación lateral con menú de módulos
- **Layout** - Estructura base con sidebar + contenido

### Página de Clientes

- **StatsCard** - Tarjetas con estadísticas (activos, inactivos, prospectos)
- **ClientesTable** - Tabla con datos de clientes, badges y acciones
- **Pagination** - Control de paginación (8 items por página)
- **CreateClienteModal** - Modal con tabs para crear cliente

### Modal de Creación

El modal tiene dos tabs:

**Tab "Datos Generales":**
- Nombre o Razón Social (requerido)
- Documento de Identificación (requerido)
- Fecha de Nacimiento
- Tipo (dropdown: Cliente/Prospecto)

**Tab "Contactos":**
- Lista dinámica de contactos
- Tipo de contacto (dropdown desde API)
- Descripción/valor del contacto
- Botones agregar/eliminar

## Configuración

### Variables de entorno (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## API Client

El archivo `lib/api.ts` centraliza todas las llamadas al backend:

```typescript
clientesApi.getAll()           // GET /clientes
clientesApi.create(data)       // POST /clientes
clientesApi.getTiposCliente()  // GET /clientes/tipos-cliente
clientesApi.getTiposContacto() // GET /clientes/tipos-contacto
```

## Scripts

```bash
# Desarrollo (puerto 3001)
npm run dev

# Producción
npm run build
npm run start

# Linting
npm run lint
```

## Flujo de datos

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Página    │────▶│   API Lib   │────▶│   Backend   │
│  (React)    │◀────│   (Axios)   │◀────│   (NestJS)  │
└─────────────┘     └─────────────┘     └─────────────┘
```

## Estilos

El proyecto usa Tailwind CSS con una paleta personalizada:

- **Sidebar**: `bg-[#1e3a5f]` (azul oscuro)
- **Botones primarios**: `bg-blue-600`
- **Estados activos**: Verde (`green-500`)
- **Estados inactivos**: Rojo (`red-500`)
- **Prospectos**: Morado (`purple-600`)

## Características

- Búsqueda por nombre o documento
- Paginación del lado del cliente
- Validación de formularios
- Mensajes de éxito/error
- Carga de datos dinámicos desde API
- Diseño responsive
