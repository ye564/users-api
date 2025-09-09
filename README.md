# API de userNames (Express + JWT + MongoDB)

Operaciones:
- **Registro** (`POST /api/auth/register`)
- **Login** (`POST /api/auth/login`)
- **Consulta de userNames** (`GET /api/users`) — requiere header `x-token`
- **Logout** (`POST /api/auth/logout`) — invalida el token (lista negra con TTL)

Tecnologías: **Express**, **JWT**, **MongoDB**, **Docker**

## Campos y validaciones (Registro)
- `name`* (max 40, solo letras y espacios, sin caracteres especiales).
- `firstName`* (max 40, solo letras y espacios, sin caracteres especiales).
- `secondName` (max 40, solo letras y espacios, sin caracteres especiales).
- `phone`* (exactamente 10 dígitos).
- `email` (max 40, formato de email).
- `userName`* (max 30, alfanumérico, sin caracteres especiales).
- `password`* (max 20, mínimo 6 por seguridad).

> Los campos marcados con * son obligatorios.

## Login
- `phone` **o** `userName`
- `password`

Devuelve: datos del userName (sin contraseña) y `token` JWT.

## Autenticación
- Header: `x-token: <JWT>` (también acepta `Authorization: Bearer <JWT>`).
- Los tokens se invalidan en logout guardándolos en una **lista negra** con expiración automática (TTL) según el `exp` del JWT.

---

## Cómo ejecutar (local)
1. **Requisitos**: Node.js 20+, MongoDB 6+ (o Docker).
2. Instala dependencias:
   ```bash
   npm install
   ```
3. `.env` y edítalo (MONGODB_URI, JWT_SECRET, etc.).
4. Inicia en desarrollo (con reinicio en cambios):
   ```bash
   npm run dev
   ```
   ó producción:
   ```bash
   npm start
   ```

## Cómo ejecutar (Docker Compose)
1. .env y ajusta variables.
2. Levanta servicios:
   ```bash
   docker compose up --build
   ```
   La API quedará en `http://localhost:<PORT>` (por defecto `3000`).

---

## Endpoints

### Registro
`POST /api/auth/register`
```json
{
  "name": "Juan",
  "firstName": "Pérez",
  "secondName": "Gomez",
  "phone": "5512345678",
  "email": "juan@example.com",
  "userName": "juanperez",
  "password": "Secreta12"
}


### Login
`POST /api/auth/login`
```json
{
  "userName": "juanperez",
  "password": "Secreta12"
}
```
ó
```json
{
  "phone": "5512345678",
  "password": "Secreta12"
}
```
