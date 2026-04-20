# SEC Necochea - Sindicato de Empleados de Comercio

## Requisitos previos
- Node.js 18+
- MySQL 8+
- npm

---

## Instalación y puesta en marcha

### 1. Crear la base de datos en MySQL

```sql
CREATE DATABASE sec_necochea CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Configurar el backend

```bash
cd backend
npm install
```

Editar `backend/.env` con los datos de tu MySQL:
```
DB_USER=root
DB_PASSWORD=tu_password
```

### 3. Cargar los datos de ejemplo (seed)

```bash
cd backend
npm run seed
```

Esto crea:
- Usuario admin: **admin** / contraseña: **admin123**
- Clínicas: Penovi Centro y Penovi Playa
- 8 especialidades médicas
- +20 profesionales con horarios
- Prácticas médicas por clínica
- 6 actividades sindicales de ejemplo

### 4. Iniciar el backend

```bash
cd backend
npm run dev
```

El servidor corre en http://localhost:3001

### 5. Instalar y ejecutar el frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend corre en http://localhost:5173

---

## URLs

| URL | Descripción |
|-----|------------|
| http://localhost:5173 | Sitio web público - Inicio |
| http://localhost:5173/sindical | Sección sindical con actividades |
| http://localhost:5173/clinica-centro | Clínica Penovi Centro |
| http://localhost:5173/clinica-playa | Clínica Penovi Playa |
| http://localhost:5173/admin | Panel de administración |
| http://localhost:5173/admin/login | Login administrador |

---

## Panel de administración

Acceder con: **admin** / **admin123**

Desde el panel se puede:
- Publicar/editar/eliminar actividades sindicales (con foto)
- Agregar/editar/eliminar profesionales médicos con horarios
- Administrar prácticas y servicios por clínica
- Editar datos de contacto de las clínicas (dirección, teléfono, WhatsApp)
- Gestionar especialidades médicas

---

## Configurar los números de WhatsApp

Los números de WhatsApp se configuran en dos lugares:

1. **Backend** - Base de datos (desde el panel admin en "Clínicas"):
   - Clínica Centro: número para turnos
   - Clínica Playa: número para turnos

2. **Frontend** - `src/components/layout/Layout.jsx`:
   - Cambiar los números en el objeto `WA_NUMBERS` (líneas 8-12)
   - Formato: `5492262XXXXXX` (código país + código área sin 0 + número sin 15)

---

## Stack tecnológico

- **Frontend**: React 18, Vite, Tailwind CSS, React Router, React Hook Form
- **Backend**: Node.js, Express, Sequelize ORM
- **Base de datos**: MySQL 8
- **Auth**: JWT
- **Uploads**: Multer
