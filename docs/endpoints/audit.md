# Auditoría Endpoints

## GET /api/audit

Recupera todos los registros de la tabla de auditoría.

-   **Middleware:** `verifyToken`, `checkRole(['ADMIN'])`
-   **Descripción:** Este endpoint permite a un administrador obtener un listado de todas las acciones registradas en el sistema. Es una ruta protegida y solo los usuarios con el rol de 'ADMIN' pueden acceder a ella.
-   **Respuestas Exitosas:**
    -   `200 OK`: Retorna un array de objetos, donde cada objeto es un registro de auditoría.
-   **Respuestas de Error:**
    -   `401 Unauthorized`: Si el token no es válido.
    -   `403 Forbidden`: Si el usuario no tiene el rol de 'ADMIN'.
    -   `500 Internal Server Error`: Si ocurre un error en el servidor.
