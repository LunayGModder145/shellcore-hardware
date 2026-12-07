# Shellcore Hardware — Tech Store Full-Stack

Aplicación web Full-Stack de comercio electrónico especializada en hardware, estaciones de trabajo y equipamiento de audio profesional, desarrollada como proyecto final para **The Bridge**.

---

## Tabla de contenidos

- [Características principales](#características-principales)
- [Stack tecnológico](#stack-tecnológico)
- [Arquitectura y estructura del proyecto](#arquitectura-y-estructura-del-proyecto)
- [Modelo de datos](#modelo-de-datos)
- [Instalación y puesta en marcha](#instalación-y-puesta-en-marcha)
- [Documentación de la API (Swagger)](#documentación-de-la-api-swagger)
- [Validaciones y manejo de errores](#validaciones-y-manejo-de-errores)

---

## Características principales

- **Catálogo paginado y filtrable:** Listado de productos (10 por página) con búsqueda insensible a mayúsculas/minúsculas (`Op.iLike`) por nombre de producto o fabricante y ordenación por relevancia, nombre o precio (`ASC`/`DESC`).
- **Vista de detalle:** Especificaciones técnicas en formato estructurado (`JSONB`), categoría, precio formateado en euros y datos del fabricante asociado.
- **Lista de deseados y carrito de compra:** Gestión de artículos favoritos y carrito persistente en el cliente con cálculo de subtotal, envío simulado (estándar o exprés) y desglose de IVA.
- **Checkout simulado y recibo:** Creación de pedidos con cálculo de importes verificado en servidor, código único (`SHC-YYYYMMDD-XXXX`), temporizador de seguimiento simulado y asociación de cliente.
- **API REST documentada:** Especificación OpenAPI 3.0.3 interactiva mediante Swagger UI.

---

## Stack tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React, Vite, CSS modularizado con variables globales (`variables.css`, `global.css`) |
| **Backend** | Node.js, Express, Swagger (`swagger-jsdoc`, `swagger-ui-express`), CORS, dotenv |
| **ORM y Base de datos** | Sequelize, PostgreSQL 18 |

---

## Arquitectura y estructura del proyecto

El backend sigue una arquitectura por capas (**Routes → Controllers → Services → Models**) con inyección de dependencias en controladores y servicios, y un middleware centralizado de gestión de errores.

```text
shellcore-hardware/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuración de Sequelize (database.js) y Swagger (swagger.js)
│   │   ├── controllers/     # Controladores HTTP (manufacturer, product, order)
│   │   ├── middlewares/     # Manejo centralizado de errores (AppError, notFoundHandler, errorHandler)
│   │   ├── models/          # Modelos Sequelize y asociaciones 1:N (Manufacturer, Product, User, Order)
│   │   ├── routes/          # Definición de rutas REST y anotaciones @openapi
│   │   ├── services/        # Lógica de negocio, paginación y validaciones
│   │   ├── app.js           # Configuración de Express, middlewares y rutas
│   │   ├── seed.js          # Script de población inicial de datos
│   │   └── server.js        # Punto de entrada y conexión a PostgreSQL
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Header, Main, ProductCard, etc.
│   │   ├── hooks/           # Hooks personalizados
│   │   ├── services/        # Cliente HTTP para comunicación con la API
│   │   ├── styles/          # Variables y estilos globales
│   │   ├── utils/           # Formateo de moneda (formatCurrency.js) y validadores Regex (validators.js)
│   │   └── views/           # CatalogView, ProductDetailView, WishListView, CartView, OrderReceiptView
│   └── package.json
├── docs/
│   └── er-diagram.png       # Diagrama Entidad-Relación de la base de datos
├── queries/
│   └── shellcore_hardware.sql # Volcado completo (esquema + datos) de PostgreSQL en UTF-8
└── README.md
```

---

## Modelo de datos

La base de datos relacional en PostgreSQL consta de cuatro tablas principales con relaciones `1:N`:

- **`manufacturers` (1) → `products` (N):** Cada producto pertenece a un fabricante (`manufacturerId`).
- **`users` (1) → `orders` (N):** Cada pedido está asociado a un usuario/cliente (`userId`) y almacena el detalle de líneas en formato `JSONB`.

El diagrama entidad-relación está disponible en `docs/er-diagram.png` y el volcado SQL listo para restaurar se encuentra en `queries/shellcore_hardware.sql`.

---

## Instalación y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/LunayGModder145/shellcore-hardware.git
cd shellcore-hardware
```

### 2. Configurar variables de entorno

Crea un archivo `.env` dentro de la carpeta `backend/` con las credenciales de tu instancia de PostgreSQL:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=shellcore_hardware
DB_USER=postgres
DB_PASSWORD=tu_password
```

### 3. Instalar dependencias y preparar la base de datos

```bash
cd backend
npm install
```

Puedes inicializar la base de datos de dos formas:

- **Mediante el script de seed de Sequelize** (recrea tablas e inserta fabricantes, productos, usuarios y pedidos de ejemplo):
  ```bash
  node src/seed.js
  ```
- **O restaurando el volcado SQL incluido** en `queries/shellcore_hardware.sql`:
  ```bash
  psql -U postgres -d shellcore_hardware -f ../queries/shellcore_hardware.sql
  ```

### 4. Arrancar el servidor Backend

```bash
npm run dev
```

El servidor quedará escuchando en `http://localhost:3000`.

### 5. Instalar y arrancar el Frontend

En una nueva terminal desde la raíz del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abre la URL local indicada por Vite (habitualmente `http://localhost:5173`).

---

## Documentación de la API (Swagger)

Con el backend en ejecución, la documentación interactiva está disponible en:

- **Swagger UI:** `http://localhost:3000/api/docs`
- **Especificación OpenAPI JSON:** `http://localhost:3000/api/docs.json`

### Endpoints principales

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Comprobación de estado del servidor |
| `GET` | `/api/products` | Listado paginado de productos (`page`, `q`, `sortBy`, `order`) |
| `GET` | `/api/products/:id` | Detalle de un producto y su fabricante |
| `GET` | `/api/manufacturers` | Listado de fabricantes ordenados alfabéticamente |
| `GET` | `/api/manufacturers/:id` | Detalle de un fabricante y sus productos asociados |
| `GET` | `/api/orders` | Listado de pedidos registrados |
| `POST` | `/api/orders` | Creación de un pedido simulado (`items` + `userId` o `customerName`/`customerEmail`) |
| `GET` | `/api/orders/:id` | Consulta del detalle de un pedido por ID |

---

## Validaciones y manejo de errores

- **Validación en Frontend y Backend con Regex:** Tanto el formulario de checkout (`frontend/src/utils/validators.js`) como el servicio de pedidos (`backend/src/services/orderService.js`) validan el nombre del cliente (`/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}$/`) y el correo electrónico (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`).
- **Gestión centralizada de errores:** El middleware `errorHandler.js` captura instancias de `AppError` y devuelve respuestas JSON uniformes (`{ "error": "..." }`) con el código HTTP correspondiente (`400`, `404`, `500`).