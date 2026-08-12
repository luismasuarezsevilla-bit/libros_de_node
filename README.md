# Libros Node API

Pequeña API en Node.js + TypeScript para gestionar libros y reservas (sin interfaz gráfica).

**Descripción**
- API REST simple para crear, listar, obtener, actualizar y eliminar libros.
- Gestión básica de reservas: crear reserva y devolver libro.
- Persiste datos en PostgreSQL usando Sequelize.

**Estructura principal**
- `src/index.ts`: punto de entrada, configura Express y registra rutas.
- `src/models/`: modelos Sequelize (`libro.ts`, `usuario.ts`, `reserva.ts`).
- `src/controllers/`: lógica de las rutas (`libroController.ts`, `reservaController.ts`).
- `src/routes/`: define endpoints para `libros` y `reservas`.
- `src/database/index.ts`: conexión a la base de datos.

**Modelos (resumen)**
- `Libro`: `id`, `titulo`, `autor`, `disponible`, `descripcion`.
- `Usuario`: `id`, `nombre`, `email`.
- `Reserva`: `id`, `UsuarioId`, `LibroId`, `estado` (`pendiente`, `completada`, `cancelada`).

**Endpoints principales**
- Libros (`/api/libros`):
  - `POST /api/libros` -> crear libro (body: `titulo`, `autor`, `descripcion?`).
  - `GET /api/libros` -> listar todos los libros.
  - `GET /api/libros/:id` -> obtener libro por id.
  - `PUT /api/libros/:id` -> actualizar libro.
  - `DELETE /api/libros/:id` -> eliminar libro.

- Reservas (`/api/reservas`):
  - `POST /api/reservas` -> crear reserva (body: `usuarioId`, `libroId`).
  - `POST /api/reservas/devolver` -> devolver libro (body: `reservaId` o `usuarioId`+`libroId`).

**Variables de entorno**
Crea un archivo `.env` en la raíz con: (ejemplo)

```
DB_NAME=nombre_db
DB_USER=usuario
DB_PASSWORD=contraseña
DB_HOST=localhost
DB_PORT=5432
PORT=3000
```

**Instalación y ejecución**

Instalar dependencias:

```bash
npm install
```

Modo desarrollo (recarga rápida):

```bash
npm run dev
```

Compilar TypeScript:

```bash
npm run build
```

Ejecutar producción (tras `npm run build`):

```bash
npm start
```

Comprobar tipos sin generar archivos:

```bash
npx tsc --noEmit
```

**Notas y consideraciones**
- Proyecto intencionalmente simple y sin interfaz.
- Utiliza PostgreSQL como motor (ver `src/database/index.ts`).
- Los modelos fueron simplificados para evitar tipos complejos de Sequelize en TypeScript.
- Para pruebas rápidas puedes usar `curl` o Postman para consumir los endpoints.

Ejemplos rápidos con `curl`:

- Crear libro:
```
curl -X POST http://localhost:3000/api/libros -H "Content-Type: application/json" -d '{"titulo":"Mi Libro","autor":"Autor"}'
```

- Listar libros:
```
curl http://localhost:3000/api/libros
```

- Crear reserva:
```
curl -X POST http://localhost:3000/api/reservas -H "Content-Type: application/json" -d '{"usuarioId":1,"libroId":2}'
```

**Siguientes pasos sugeridos**
- Añadir validaciones y manejo de errores más robusto.
- Proteger endpoints con autenticación si se requiere.
- Añadir tests automatizados.

---

Si quieres, puedo agregar ejemplos de Postman, scripts de migración o un `docker-compose.yml` para PostgreSQL.# libros_de_node
# libros_de_node
