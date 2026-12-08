# Shellcore Hardware — Tech Store Full-Stack

Aplicación web Full-Stack (SPA, mobile-first) de comercio electrónico especializada en hardware de alto rendimiento, tarjetas gráficas, estaciones de trabajo y equipamiento de audio profesional, desarrollada como proyecto final para **The Bridge**.

---

## Tabla de contenidos

- [Características principales](#características-principales)
- [Stack tecnológico](#stack-tecnológico)
- [Arquitectura y estructura del proyecto](#arquitectura-y-estructura-del-proyecto)
- [Modelo de datos](#modelo-de-datos)
- [Instalación y puesta en marcha](#instalación-y-puesta-en-marcha)
- [Documentación de la API y del código](#documentación-de-la-api-y-del-código)
- [Validaciones y manejo de errores](#validaciones-y-manejo-de-errores)

---

## Características principales

- **Portada comercial (`HomeView`):** Campañas destacadas, accesos rápidos por categoría (GPUs, Audio, Portátiles, Workstations, Monitores, Placas base y Periféricos) y selección de productos destacados.
- **Catálogo paginado, ordenable y filtrable (`CatalogView`):** Listado de productos (10 por página) con búsqueda insensible a mayúsculas/minúsculas (`Op.iLike`) por nombre de producto o fabricante, filtro rápido por fabricante y ordenación alternante (`ASC`/`DESC`) por relevancia, precio o nombre.
- **Vista de detalle (`ProductDetailView`):** Especificaciones técnicas estructuradas (`JSONB`), categoría, precio formateado en euros y datos completos del fabricante asociado (nombre, CIF y dirección).
- **Lista de deseados (`WishlistView`):** Gestión de artículos favoritos persistidos en `localStorage` con contador en tiempo real en la cabecera.
- **Carrito, checkout simulado y recibo (`CartView` y `OrderReceiptView`):** Control de cantidades, elección de envío simulado (Estándar o Express), formulario validado con datos de cliente y tarjeta, creación de pedido en backend con código único (`SHC-YYYYMMDD-XXXX`), desglose de base imponible e IVA (21%), persistencia del recibo en `sessionStorage` y temporizador de despacho en vivo.
- **Navegación SPA con rutas reales:** Enrutado mediante `react-router-dom` (`/home`, `/catalog`, `/products/:id`, `/wishlist`, `/cart`, `/receipt`).

---

## Stack tecnológico

| Capa | Tecnologías |
| :--- | :--- |
| **Frontend** | React 19, Vite, `react-router-dom`, CSS modularizado con variables globales (`variables.css`, `global.css`) |
| **Backend** | Node.js, Express, Swagger (`swagger-jsdoc`, `swagger-ui-express`), CORS, dotenv |
| **ORM y Base de datos** | Sequelize, PostgreSQL |
| **Documentación** | OpenAPI 3.0.3 (Swagger UI) y JSDoc en frontend y backend |

---

## Arquitectura y estructura del proyecto

El backend sigue una arquitectura por capas (**Routes → Controllers → Services → Models**) con inyección de dependencias en controladores y servicios, y un middleware centralizado de gestión de errores. El frontend separa vistas, componentes reutilizables, hooks de estado/peticiones y servicios HTTP.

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
│   │   ├── tests/           # Suite de pruebas del backend
│   │   ├── app.js           # Configuración de Express, middlewares y rutas
│   │   ├── seed.js          # Script de población inicial de datos
│   │   └── server.js        # Punto de entrada y conexión a PostgreSQL
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── images/          # Recursos gráficos de productos y campañas
│   ├── src/
│   │   ├── components/      # Header, Main, Footer, ProductCard
│   │   ├── hooks/           # useProducts, useManufacturers, useProductDetail, useWishlist, useCart
│   │   ├── services/        # apiClient, productService, manufacturerService, orderService
│   │   ├── styles/          # variables.css y global.css
│   │   ├── utils/           # Formateo de moneda (formatCurrency.js) y validadores (validators.js)
│   │   ├── views/           # HomeView, CatalogView, ProductDetailView, WishlistView, CartView, OrderReceiptView
│   │   ├── App.jsx          # Definición de rutas y conexión de estado global
│   │   └── main.jsx         # Punto de entrada de React con BrowserRouter
│   └── package.json
├── diagram/                 # Diagrama Entidad-Relación de la base de datos
├── queries/                 # Volcado SQL de PostgreSQL (esquema y datos)
└── README.md
```

---

## Modelo de datos

La base de datos relacional en PostgreSQL consta de cuatro tablas principales con relaciones `1:N`:

- **`manufacturers` (1) → `products` (N):** Cada producto pertenece a un fabricante (`manufacturerId`) e incluye especificaciones técnicas en formato `JSONB`.
- **`users` (1) → `orders` (N):** Cada pedido está asociado a un usuario/cliente (`userId`) y guarda el detalle de artículos comprados en formato `JSONB`.

El diagrama entidad-relación se encuentra en `diagram/` y el volcado SQL listo para restaurar en `queries/`.

---

## Instalación y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone https://github.com/LunayGModder145/shellcore-hardware.git
cd shellcore-hardware
```

### 2. Configurar variables de entorno

Crea un archivo `.env` dentro de `backend/`:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=shellcore_hardware
DB_USER=postgres
DB_PASSWORD=tu_password
```

Y un archivo `.env` dentro de `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api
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
- **O restaurando el volcado SQL incluido** en `queries/`:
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

## Documentación de la API y del código

- **Swagger UI:** `http://localhost:3000/api/docs`
- **Especificación OpenAPI JSON:** `http://localhost:3000/api/docs.json`
- **JSDoc:** Todas las capas del frontend (`services`, `hooks`, `utils`, `components`, `views`) y del backend (`controllers`, `services`, `middlewares`, `models`, `routes`) cuentan con bloques JSDoc y comentarios descriptivos.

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

- **Validación en Frontend y Backend:** Tanto el formulario de checkout (`frontend/src/views/CartView/CartView.jsx` y `frontend/src/utils/validators.js`) como el servicio de pedidos (`backend/src/services/orderService.js`) validan el nombre del cliente (`/^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,80}$/`), el correo electrónico (`/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`) y los campos de pago simulado, recalculando siempre los totales en el servidor.
- **Gestión centralizada de errores:** El middleware `errorHandler.js` captura instancias de `AppError` y devuelve respuestas JSON uniformes (`{ "error": "..." }`) con el código HTTP correspondiente (`400`, `404`, `500`).

## Pruebas y despliegue

- **Testing:** Pruebas automatizadas en backend (Jest + Supertest) y frontend (Vitest).
- **Entornos y despliegue:** Desarrollo local con variables `.env` y Docker Compose; base de datos PostgreSQL alojada en Supabase y aplicaciones desplegadas en Render (con ping periódico mediante `cron-job.org` para mantener activo el servicio).