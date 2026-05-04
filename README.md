# 🧠 Brainny English Platform

Plataforma educativa de inglés full-stack desarrollada como proyecto profesional. Permite a estudiantes aprender inglés de niveles **A1 y A2** mediante lecciones interactivas, ejercicios, sistema de asignaciones del profesor y exámenes finales desbloqueables por unidad.

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Frontend | React + TypeScript + Vite + Tailwind CSS |
| Backend | Django + Django REST Framework |
| Base de datos | PostgreSQL 16 |
| Contenedores | Docker + Docker Compose |
| Admin DB | pgAdmin 4 |

---

## 🚀 Instalación y puesta en marcha (desde cero)

### ✅ Requisitos previos
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo.
- Git instalado.

---

### Paso 1 — Clonar el repositorio
```bash
git clone https://github.com/Alfredo-Canchila/Professional_project.git
cd Professional_project/english-platform
```

---

### Paso 2 — Levantar todos los contenedores
```bash
docker compose up -d --build
```
> ⏳ La primera vez tarda 2-3 minutos mientras descarga las imágenes de Docker.

Verifica que todo esté corriendo:
```bash
docker compose ps
```
Deberías ver 4 servicios activos: `db`, `backend`, `frontend` y `pgadmin`.

---

### Paso 3 — Aplicar las migraciones
```bash
docker compose exec backend python manage.py migrate
```

---

### Paso 4 — ⭐ Cargar TODO el contenido con un solo comando
```bash
docker compose exec backend python manage.py seed_all
```
Este comando carga automáticamente:
- 📚 **Nivel A1** — 7 unidades, 35 lecciones, ejercicios interactivos y exámenes finales
- 📚 **Nivel A2** — 3 unidades, 15 lecciones, ejercicios interactivos y exámenes finales
- 📅 Datos de disponibilidad y clases para profesores
- 👤 **3 cuentas demo** listas para usar (ver abajo)

---

## 🌐 URLs de acceso

| Servicio | URL |
|---|---|
| 🖥️ **Plataforma (Frontend)** | **http://localhost:5173** |
| ⚙️ API Backend | http://localhost:8000/api |
| 🔧 Panel Admin Django | http://localhost:8000/admin |
| 🐘 pgAdmin (Base de datos) | http://localhost:5050 |

---

## 🔑 Cuentas Demo (creadas automáticamente por `seed_all`)

| Rol | Email | Contraseña |
|---|---|---|
| 👨‍💼 **Administrador** | admin@brainny.com | `Brainny2026!` |
| 👨‍🏫 **Profesor** | teacher@brainny.com | `Brainny2026!` |
| 👩‍🎓 **Estudiante** | student@brainny.com | `Brainny2026!` |

---

## 📚 Contenido del Curso

### Nivel A1 — Beginner (7 Unidades)
| Unidad | Temas |
|---|---|
| Unit 1: The Basics | Greetings, Alphabet, Numbers 1-10, Numbers 11-100, Jobs |
| Unit 2: Personal Info & World | Pronouns, Countries, Family, Everyday Objects, Colors |
| Unit 3: Nouns & Adjectives | Adjectives, Rooms, Food, Clothes, Body Parts |
| Unit 4: Articles, Plurals & Time | Articles (a/an/the), Plurals, Days, Months, Telling Time |
| Unit 5: Daily Life | Daily Routines, Simple Present, Prepositions (time), Shopping |
| Unit 6: Preferences & Possession | Like/Dislike/Love, Possessive Adjectives, House & Home |
| Unit 7: Abilities & Locations | Can/Can't, Prepositions (place), There is/are, Directions |

### Nivel A2 — Elementary (3 Unidades)
| Unidad | Temas |
|---|---|
| Unit 1: Past & Comparisons | Past Simple (regular & irregular), Past Continuous, Comparatives, Superlatives |
| Unit 2: Future, Modals & Quantities | Going to vs Will, Can/Could/Be able to, Should/Must/Have to, First Conditional, Countable/Uncountable |
| Unit 3: Advanced Expression | Present Perfect, Adverbs, Gerunds & Infinitives, Prepositions of movement, Passive Voice |

---

## 📋 Funcionalidades implementadas

### 🎓 Panel del Estudiante
- ✅ Registro e inicio de sesión con JWT (tokens seguros)
- ✅ Onboarding wizard para nuevos estudiantes
- ✅ Dashboard con progreso, racha diaria y puntos XP
- ✅ Catálogo de módulos A1 y A2 con barra de progreso por unidad
- ✅ Buscador de lecciones en tiempo real
- ✅ Lecciones interactivas con teoría, ejemplos y tips gramaticales
- ✅ Ejercicios interactivos: Fill in the Gaps y Reorder sentences
- ✅ Sistema de badges y gamificación (logros)
- ✅ Actividades asignadas por el profesor con estado (pendiente/completado)
- ✅ Exámenes finales por unidad (se desbloquean al completar todas las lecciones)
- ✅ Resultado inmediato con puntaje y estado (aprobado/reprobado)
- ✅ Reserva de clases con profesores disponibles
- ✅ Perfil del estudiante editable
- ✅ Página 404 personalizada

### 👨‍🏫 Panel del Profesor (Teacher Dashboard)
- ✅ Registro y gestión de estudiantes (crear, editar, eliminar)
- ✅ Asignación de lecciones específicas a estudiantes
- ✅ Markbook: seguimiento del progreso de todos los estudiantes en tiempo real
- ✅ Visualización de resultados de exámenes finales
- ✅ Descarga de resultados de exámenes en formato JSON
- ✅ Gestión de disponibilidad horaria para clases
- ✅ Vista de reservas pendientes y completadas

---

## 🗂️ Estructura del proyecto

```
Professional_project/
├── english-platform/
│   ├── backend/                  # Django REST API
│   │   ├── apps/
│   │   │   ├── learning/         # Módulos, lecciones, ejercicios, exámenes, asignaciones
│   │   │   │   └── management/
│   │   │   │       └── commands/
│   │   │   │           └── seed_all.py  ← Comando maestro de datos
│   │   │   ├── users/            # Autenticación JWT y perfiles
│   │   │   └── scheduling/       # Reservas y clases
│   │   └── core/                 # Configuración Django (settings, urls)
│   ├── frontend/                 # React + TypeScript (Vite)
│   │   └── src/
│   │       ├── pages/            # LoginPage, Dashboard, ModulesPage, ExamPage...
│   │       ├── components/       # AdminExams, AdminAssignments, Markbook...
│   │       ├── store/            # Estado global con Zustand
│   │       └── utils/            # Axios API client
│   ├── nginx/                    # Configuración del servidor Nginx
│   └── docker-compose.yml        # Orquestación de los 4 contenedores
```

---

## 🐘 Acceso a la base de datos con pgAdmin

1. Ir a **http://localhost:5050**
2. Login: `admin@brainny.com` / `admin`
3. Crear nueva conexión:
   - **Host:** `localhost`
   - **Port:** `5432`
   - **Database:** `english_db`
   - **Username:** `admin`
   - **Password:** `secure_password`

---

## 👨‍💻 Autor

**Alfredo Canchila**
Proyecto desarrollado como trabajo profesional — 2026.
