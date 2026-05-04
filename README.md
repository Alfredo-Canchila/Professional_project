# 🧠 Brainny English Platform

Plataforma educativa de inglés full-stack desarrollada como proyecto profesional. Permite a estudiantes aprender inglés de nivel A1/A2 mediante lecciones interactivas, ejercicios, sistema de asignaciones y exámenes finales por unidad.

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Frontend | React + TypeScript + Vite + Tailwind CSS |
| Backend | Django + Django REST Framework |
| Base de datos | PostgreSQL 16 |
| Contenedores | Docker + Docker Compose |
| Admin DB | pgAdmin 4 |

---

## 🚀 Cómo correr el proyecto (desde cero)

### Requisitos previos
- Tener [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo.
- Git instalado.

### 1. Clonar el repositorio
```bash
git clone https://github.com/Alfredo-Canchila/Professional_project.git
cd Professional_project/english-platform
```

### 2. Crear el archivo de variables de entorno
En la carpeta `english-platform`, crear un archivo llamado `.env` con el siguiente contenido:
```env
EMAIL_HOST_USER=tu_correo@gmail.com
EMAIL_HOST_PASSWORD=tu_contraseña_de_app
```
> ⚠️ Estos valores son opcionales para revisar la plataforma. Si no los tienes, la app funciona igual, solo no enviará correos.

### 3. Levantar todos los contenedores
```bash
docker compose up -d --build
```
Esperar aproximadamente 1-2 minutos a que todo inicie correctamente.

### 4. Aplicar las migraciones de la base de datos
```bash
docker compose exec backend python manage.py migrate
```

### 5. Cargar todo el contenido del curso A1
```bash
docker compose exec backend python manage.py seed_a1_full
```

### 6. (Opcional) Cargar datos de clases y profesores
```bash
docker compose exec backend python manage.py seed_scheduling_data
```

### 7. Crear un usuario administrador/profesor
```bash
docker compose exec backend python manage.py createsuperuser
```
Seguir las instrucciones en pantalla para ingresar usuario, email y contraseña.

---

## 🌐 URLs de acceso

| Servicio | URL |
|---|---|
| 🖥️ Plataforma (Frontend) | http://localhost:5173 |
| ⚙️ API Backend | http://localhost:8000/api |
| 🔧 Panel Admin Django | http://localhost:8000/admin |
| 🐘 pgAdmin (Base de datos) | http://localhost:5050 |

### Credenciales pgAdmin
- **Email:** admin@brainny.com
- **Password:** admin
- **Conexión a PostgreSQL:**
  - Host: `localhost`
  - Puerto: `5432`
  - Base de datos: `english_db`
  - Usuario: `admin`
  - Contraseña: `secure_password`

---

## 📚 Funcionalidades implementadas

### Panel del Estudiante
- ✅ Registro e inicio de sesión con JWT
- ✅ Onboarding wizard para nuevos estudiantes
- ✅ Dashboard con progreso, racha diaria y XP
- ✅ Módulos de aprendizaje con 7 unidades A1 y +35 lecciones
- ✅ Lecciones interactivas con explicaciones gramaticales y ejercicios
- ✅ Sistema de badges y gamificación
- ✅ Visualización de actividades asignadas por el profesor
- ✅ Exámenes finales desbloqueables por unidad

### Panel del Profesor (Teacher Dashboard)
- ✅ Registro y gestión de estudiantes (crear, editar, eliminar)
- ✅ Asignación de lecciones específicas a estudiantes
- ✅ Markbook: seguimiento del progreso en tiempo real
- ✅ Visualización de resultados de exámenes
- ✅ Descarga de resultados en formato JSON
- ✅ Gestión de disponibilidad y reservas de clases

---

## 🗂️ Estructura del proyecto

```
Professional_project/
├── english-platform/
│   ├── backend/              # Django API
│   │   ├── apps/
│   │   │   ├── learning/     # Módulos, lecciones, exámenes, asignaciones
│   │   │   ├── users/        # Autenticación y perfiles
│   │   │   └── scheduling/   # Reservas y clases
│   │   └── core/             # Configuración Django
│   ├── frontend/             # React + TypeScript
│   │   └── src/
│   │       ├── pages/        # Todas las páginas
│   │       ├── components/   # Componentes reutilizables
│   │       ├── store/        # Estado global (Zustand)
│   │       └── utils/        # API client
│   ├── nginx/                # Configuración Nginx
│   └── docker-compose.yml    # Orquestación de contenedores
```

---

## 👨‍💻 Autor
**Alfredo Canchila**  
Proyecto desarrollado como trabajo profesional.
