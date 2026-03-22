# Rastreador API

API para un sistema de rastreo de personas, desarrollada como parte de un proyecto de calidad de software.

## Descripción

Este proyecto es el backend de una aplicación de rastreo. Provee una API RESTful para gestionar usuarios, clientes, geocercas, alertas y localizaciones en tiempo real. Incluye funcionalidades de autenticación, autorización por roles y un sistema de auditoría.

## Características

-   Gestión de Usuarios (CRUD)
-   Autenticación y Sesiones por JWT (JSON Web Tokens)
-   Sistema de Roles (Admin, Supervisor, Usuario)
-   Gestión de Clientes y asignación a Usuarios
-   Creación y monitoreo de Geocercas
-   Registro de localizaciones y eventos de geocercas
-   Generación de Alertas
-   Sistema de Auditoría para acciones críticas

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    ```
2.  Navega al directorio del proyecto:
    ```bash
    cd pruebaRastreador
    ```
3.  Instala las dependencias:
    ```bash
    npm install
    ```
4.  Crea un archivo `.env` a partir de `env-ejemplo` y configura tus variables de entorno (base de datos, puerto, etc.).

## Uso

Para iniciar el servidor en modo de desarrollo (con recarga automática):
```bash
npm run dev
```

Para iniciar el servidor en modo de producción:
```bash
npm start
```

El servidor se ejecutará en el puerto especificado en tu archivo `.env` (por defecto `3000`).

## Base de Datos

El esquema inicial de la base de datos se encuentra en `database/data/schema.sql`. Puedes usar este archivo para configurar tu base de datos MySQL.

## Documentación de la API

La documentación detallada de cada endpoint se encuentra en el directorio `/docs`. Cada archivo `.md` en `/docs/endpoints` describe un conjunto de rutas, sus parámetros, respuestas y los roles requeridos para acceder.
