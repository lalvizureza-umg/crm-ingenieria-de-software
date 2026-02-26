# CRM Módulo Contactos - Backend

API REST desarrollada con NestJS para la gestión de clientes del CRM.

## Tecnologías

- **NestJS** v9 - Framework de Node.js
- **TypeORM** v0.3 - ORM para bases de datos
- **SQL Server** - Base de datos
- **class-validator** - Validación de DTOs
- **class-transformer** - Transformación de objetos

## Arquitectura

El proyecto sigue una arquitectura modular basada en el patrón de NestJS:

```
src/
├── clientes/                    # Módulo de clientes
│   ├── dto/                     # Data Transfer Objects
│   │   └── create-cliente.dto.ts
│   ├── entities/                # Entidades de TypeORM
│   │   └── cliente.entity.ts
│   ├── clientes.controller.ts   # Controlador HTTP
│   ├── clientes.service.ts      # Lógica de negocio
│   └── clientes.module.ts       # Definición del módulo
│
├── common/                      # Entidades compartidas
│   └── entities/
│       ├── contacto.entity.ts
│       ├── tipo-cliente.entity.ts
│       └── tipo-contacto.entity.ts
│
├── empleados/                   # Módulo de empleados
├── proveedores/                 # Módulo de proveedores
│
├── app.module.ts                # Módulo raíz
└── main.ts                      # Punto de entrada
```

## Patrón de diseño

Cada módulo sigue el patrón de capas:

1. **Controller** - Maneja las peticiones HTTP y respuestas
2. **Service** - Contiene la lógica de negocio
3. **Entity** - Define el modelo de datos (TypeORM)
4. **DTO** - Define la estructura de datos de entrada con validaciones

## Endpoints

### Clientes

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/clientes` | Listar todos los clientes |
| POST | `/clientes` | Crear un nuevo cliente |
| GET | `/clientes/tipos-cliente` | Obtener tipos de cliente |
| GET | `/clientes/tipos-contacto` | Obtener tipos de contacto |

### POST /clientes - Request Body

```json
{
  "nombreRazonSocial": "string (requerido)",
  "documentoIdentificacion": "string (requerido, único)",
  "fechaNacimiento": "YYYY-MM-DD (opcional)",
  "tipo": "Cliente | Prospecto (requerido)",
  "estaActivo": "boolean (opcional, default: true)",
  "contactos": [
    {
      "tipoContactoId": "number",
      "descripcion": "string"
    }
  ]
}
```

## Validaciones de negocio

- **Documento único**: No permite duplicados en `documentoIdentificacion`
- **Campos obligatorios**: `nombreRazonSocial`, `documentoIdentificacion`, `tipo`
- **Tipo controlado**: Solo acepta "Cliente" o "Prospecto"
- **Estado por defecto**: `estaActivo = true` al crear

## Configuración

### Variables de entorno (.env)

```env
PORT=3000
DB_HOST=localhost
DB_PORT=1433
DB_USERNAME=usuario
DB_PASSWORD=contraseña
DB_NAME=CrmIngSoftwareDB
```

## Scripts

```bash
# Desarrollo
npm run start:dev

# Producción
npm run build
npm run start:prod

# Tests
npm run test
npm run test:e2e
```

## Base de datos

El proyecto usa `synchronize: false`, por lo que las migraciones deben hacerse manualmente.

### Tablas requeridas

- `Cliente` - Datos principales del cliente
- `TipoCliente` - Catálogo (Cliente, Prospecto)
- `Contacto` - Información de contacto
- `TipoContacto` - Catálogo (Email, Teléfono, etc.)

### Script SQL inicial

```sql
-- Insertar tipos de cliente
INSERT INTO TipoCliente (descripcion) VALUES ('Cliente'), ('Prospecto');

-- Insertar tipos de contacto
INSERT INTO TipoContacto (descripcion) VALUES 
  ('Email'), 
  ('Teléfono'), 
  ('Celular'), 
  ('WhatsApp');
```
