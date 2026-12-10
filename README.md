User Management – Full Stack App

Aplicación full-stack para la gestión de usuarios, desarrollada con React en el frontend y Node.js + Express en el backend, utilizando MySQL como base de datos.

🚀 Features

Crear usuarios

Listar usuarios

Validación de datos (frontend y backend)

Prevención de registros duplicados

Manejo de errores y feedback visual

Arquitectura por capas

🧱 Arquitectura

Frontend

React (Vite)
 └── API client (fetch)


Backend

Routes → Controllers → Services → Models → MySQL


Separación clara de responsabilidades para facilitar escalabilidad y mantenimiento.

🛠️ Tech Stack

React

Vite

Node.js

Express

MySQL

▶️ Run the project locally
Backend
cd backend
npm install
npm run dev

Frontend
cd react-github-practice
npm install
npm run dev

## Vista actual

![Panel actualizado de gestión de usuarios](docs/images/user-management-preview.jpg)

Aprendizajes

Integración frontend–backend

Manejo de estado y efectos en React

Validaciones y reglas de negocio en backend

Uso de variables de entorno

Buenas prácticas de arquitectura

## Notes
This repository is actively being improved as part of my learning journey.

## Seguridad y alcance

Esta aplicación está preparada para ejecutarse localmente. El backend escucha en `127.0.0.1` por defecto y los archivos `.env` no se versionan.

La API todavía no tiene autenticación. No expongas el backend a una red pública ni uses datos reales hasta añadir inicio de sesión y permisos. CORS y el límite de solicitudes son defensas adicionales, no sustituyen la autenticación.

## Author
Rode – Full-Stack Developer in training

