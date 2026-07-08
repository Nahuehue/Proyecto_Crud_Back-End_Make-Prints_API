# Make Prints API - Backend

API REST desarrollada para la administración del catálogo de productos y la tienda oficial de **Make Prints**, optimizada para impresiones 3D y accesorios de anime. El sistema está construido con una arquitectura en capas, persistencia en la nube y rutas protegidas mediante autenticación.

## Tecnologías y Dependencias

El proyecto utiliza **Node.js** con sintaxis de **ESModules** (`"type": "module"`). 

- **Express**: servidor HTTP y enrutamiento.
- **Firebase**: conexión a Firestore para persistencia de datos.
- **JSON Web Token (JWT)**: generación y validación de tokens.
- **dotenv**: manejo de variables de entorno.
- **body-parser**: parseo de JSON en peticiones.
- **cors**: configuración de orígenes cruzados.

---

## Estructura del Proyecto

- **`src/config/`**: configuración e inicialización de Firebase/Firestore.
- **`src/routes/`**: definición de rutas y endpoints.
- **`src/controllers/`**: manejo de peticiones y respuestas.
- **`src/services/`**: lógica de negocio.
- **`src/models/`**: acceso a Firestore.
- **`src/middlewares/`**: protección y validación de rutas.

---

## Variables de Entorno (`.env`)

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
JWT_SECRET=tu_clave_secreta_jwt

FIREBASE_API_KEY=tu_api_key
FIREBASE_AUTH_DOMAIN=tu_auth_domain
FIREBASE_PROJECT_ID=tu_project_id
FIREBASE_STORAGE_BUCKET=tu_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
FIREBASE_APP_ID=tu_app_id
```

---

## Endpoints de la API

### Autenticación
- `POST /auth/login`
  - Recibe `email` y `password` en el cuerpo de la petición.
  - Retorna un token Bearer si las credenciales son válidas.
  - Respuesta esperada: `401 Unauthorized` si son inválidas.

### Productos
- `GET /api/products`
  - Público.
  - Devuelve todos los productos.
  - Respuesta: `200 OK`.

- `GET /api/products/:id`
  - Público.
  - Devuelve un producto por su `id`.
  - Respuesta: `404 Not Found` si el producto no existe.

- `POST /api/products/create`
  - Protegido.
  - Requiere token Bearer en la cabecera `Authorization`.
  - Crea un nuevo producto.
  - Respuesta: `201 Created`.

- `DELETE /api/products/:id`
  - Protegido.
  - Requiere token Bearer válido.
  - Elimina el producto especificado.
  - Respuesta: `200 OK`.

---

## Instalación

Desde la raíz del proyecto ejecuta:

```bash
npm install
```

Crea el archivo `.env` en la raíz del proyecto con las variables indicadas en la sección anterior.

## Scripts disponibles

Desde la raíz del proyecto ejecuta:

- `npm run start`
  - Inicia el servidor en modo producción.
- `npm run dev`
  - Inicia el servidor en modo desarrollo con recarga automática.
- `node seeder.js`
  - Ejecuta el script de seeder para poblar datos de prueba.
- `npm run test`
  - Ejecuta la suite de pruebas (`test/api.test.js`).

> Nota: Para ejecutar los tests, el servidor debe estar corriendo en paralelo, normalmente en el puerto `3000`.
