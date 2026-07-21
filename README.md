# SEC Necochea — Sindicato de Empleados de Comercio

Sitio web institucional del Sindicato de Empleados de Comercio de Necochea, Buenos Aires.

## Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

## Funcionalidades

- Sitio institucional con información del sindicato
- Gestión de novedades y contenidos
- Panel de administración
- Base de datos relacional con Sequelize ORM

## Instalación

```bash
# Base de datos MySQL
CREATE DATABASE sec_necochea CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Backend
cd backend && npm install && cp .env.example .env && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```
