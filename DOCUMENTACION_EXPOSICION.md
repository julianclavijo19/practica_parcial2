# 🎮 GAMERHUB PRO - DOCUMENTACIÓN COMPLETA PARA EXPOSICIÓN

## 📋 ÍNDICE

1. [Descripción General del Proyecto](#descripción-general-del-proyecto)
2. [Tecnologías y Frameworks](#tecnologías-y-frameworks)
3. [Arquitectura del Proyecto](#arquitectura-del-proyecto)
4. [Funcionalidades Principales](#funcionalidades-principales)
5. [Estructura de Carpetas](#estructura-de-carpetas)
6. [Explicación Detallada de Componentes](#explicación-detallada-de-componentes)
7. [Sistema de Autenticación](#sistema-de-autenticación)
8. [Consumo de API Externa](#consumo-de-api-externa)
9. [Sistema de Rutas y Navegación](#sistema-de-rutas-y-navegación)
10. [Buenas Prácticas Implementadas](#buenas-prácticas-implementadas)
11. [Flujo de Datos](#flujo-de-datos)
12. [Guía de Instalación y Uso](#guía-de-instalación-y-uso)

---

## 📝 DESCRIPCIÓN GENERAL DEL PROYECTO

### ¿Qué es GamerHub Pro?

**GamerHub Pro** es una aplicación web de tipo **Dashboard Administrativo** diseñada para la gestión de una tienda especializada en **PC Gaming y Periféricos**. Es un sistema completo que permite:

- **Autenticación de usuarios** con roles (admin, vendedor, usuario)
- **Gestión de productos** (CRUD completo)
- **Gestión de categorías** de productos gaming
- **Gestión de clientes**
- **Visualización de estadísticas** y métricas
- **Interfaz responsiva** y moderna

### Tipo de Negocio
Tienda de Hardware Gaming especializada en:
- PC Gamer
- Periféricos Gaming
- Componentes de computadora
- Accesorios móviles

### Objetivo del Proyecto
Demostrar competencias en:
- Desarrollo frontend con Vue.js 3
- Arquitectura modular y componentización
- Consumo de APIs REST externas
- Diseño responsivo
- Enrutamiento SPA
- Autenticación y autorización
- Buenas prácticas de desarrollo

---

## 🛠️ TECNOLOGÍAS Y FRAMEWORKS

### Frontend Framework
- **Vue.js 3.4.21** - Framework JavaScript progresivo
  - Composition API
  - Reactividad
  - Componentes reutilizables

### Enrutamiento
- **Vue Router 4.3.0** - Enrutamiento para aplicaciones SPA
  - Guards de navegación
  - Rutas anidadas
  - Protección de rutas

### Estilos y UI
- **Bootstrap 5.3.3** - Framework CSS
  - Sistema de grid
  - Componentes UI
  - Utilidades de espaciado
- **Bootstrap Icons 1.11.3** - Librería de iconos
- **CSS Personalizado** - Estilos customizados

### Consumo de APIs
- **Axios 1.6.8** - Cliente HTTP para peticiones
  - Interceptores
  - Manejo de errores
  - Configuración centralizada

### Backend y Autenticación
- **Supabase** - Backend as a Service (BaaS)
  - Autenticación
  - Base de datos PostgreSQL
  - Row Level Security (RLS)
  - Edge Functions

### API Externa
- **DummyJSON API** - API REST para datos de prueba
  - Endpoint: `https://dummyjson.com`
  - Productos de ejemplo
  - Categorías
  - Operaciones CRUD simuladas

### Build Tool
- **Vite 5.2.0** - Herramienta de construcción
  - Hot Module Replacement (HMR)
  - Build rápido
  - Optimización de assets

### Gráficos y Visualización
- **ApexCharts 5.3.6** - Librería de gráficos
- **Vue3-ApexCharts 1.10.0** - Wrapper de Vue para ApexCharts

### Herramientas de Desarrollo
- **Node.js** - Entorno de ejecución
- **npm** - Gestor de paquetes
- **Git** - Control de versiones

---

## 🏗️ ARQUITECTURA DEL PROYECTO

### Patrón de Arquitectura
El proyecto sigue una **arquitectura modular** basada en:

1. **Separación de Responsabilidades (SoC)**
   - Componentes (UI)
   - Servicios (Lógica de negocio)
   - Composables (Lógica reutilizable)
   - Utilidades (Funciones auxiliares)

2. **Arquitectura de Componentes**
   - Componentes reutilizables
   - Componentes de layout
   - Vistas (páginas)

3. **Patrón Singleton**
   - Servicios como instancias únicas
   - Cliente de API centralizado

4. **Composition API**
   - Lógica reutilizable en composables
   - Estado reactivo
   - Lifecycle hooks

### Flujo de Datos

```
Usuario → Componente Vue → Composable → Servicio → API Externa
                ↓
            Estado Reactivo
                ↓
            Actualización UI
```

---

## ⚙️ FUNCIONALIDADES PRINCIPALES

### 1. Sistema de Autenticación

#### Características:
- ✅ Login con email/username y contraseña
- ✅ Registro de nuevos usuarios
- ✅ Recuperación de contraseña
- ✅ Sesiones persistentes
- ✅ Roles de usuario (admin, vendedor, usuario)
- ✅ Protección de rutas

#### Implementación:
- Autenticación con Supabase (producción)
- Fallback a sistema local (desarrollo)
- Guards de navegación en Vue Router
- Verificación de sesión asíncrona

### 2. Gestión de Productos (CRUD)

#### Operaciones:
- **Create**: Crear nuevos productos
- **Read**: Listar y ver productos
- **Update**: Editar productos existentes
- **Delete**: Eliminar productos

#### Funcionalidades Adicionales:
- Búsqueda en tiempo real
- Filtrado por categorías
- Vista de detalles
- Gestión de imágenes
- Validación de formularios

### 3. Gestión de Categorías

- Listado de categorías gaming
- Filtrado de productos por categoría
- Navegación entre categorías
- Información detallada de categorías

### 4. Gestión de Clientes

- Listado de clientes
- Búsqueda de clientes
- Información de contacto
- Historial de compras (preparado)

### 5. Dashboard y Estadísticas

- Métricas en tiempo real
- Gráficos y visualizaciones
- Actividad reciente
- Accesos rápidos
- Información del sistema

### 6. Interfaz de Usuario

- Diseño responsivo (mobile-first)
- Tema claro y moderno
- Animaciones sutiles
- Navegación intuitiva
- Feedback visual

---

## 📂 ESTRUCTURA DE CARPETAS

```
Parcial_II_Desarrollo_web/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── common/         # Componentes comunes
│   │   │   └── ProductCardComponent.vue
│   │   └── layout/         # Componentes de layout
│   │       ├── NavbarComponent.vue
│   │       ├── SidebarComponent.vue
│   │       └── FooterComponent.vue
│   │
│   ├── views/              # Vistas (páginas)
│   │   ├── LoginView.vue
│   │   ├── DashboardView.vue
│   │   ├── HomeView.vue
│   │   ├── ProductView.vue
│   │   ├── CategoryView.vue
│   │   ├── ClientView.vue
│   │   ├── StatisticsView.vue
│   │   └── UsersView.vue
│   │
│   ├── services/           # Servicios (lógica de negocio)
│   │   ├── api/           # Servicios de API
│   │   │   ├── productService.js
│   │   │   ├── categoryService.js
│   │   │   ├── clientService.js
│   │   │   └── index.js
│   │   ├── authService.js  # Servicio de autenticación
│   │   └── userService.js  # Servicio de usuarios
│   │
│   ├── composables/        # Composables (lógica reutilizable)
│   │   ├── useAuth.js
│   │   ├── useProducts.js
│   │   └── useStatistics.js
│   │
│   ├── router/             # Configuración de rutas
│   │   └── index.js
│   │
│   ├── config/             # Configuración
│   │   ├── api.js         # Configuración de API
│   │   └── constants.js   # Constantes
│   │
│   ├── utils/              # Utilidades
│   │   ├── helpers.js     # Funciones auxiliares
│   │   ├── validators.js  # Validadores
│   │   └── formatters.js  # Formateadores
│   │
│   ├── styles/             # Estilos CSS
│   │   ├── base/          # Estilos base
│   │   ├── common/        # Estilos comunes
│   │   ├── components/    # Estilos de componentes
│   │   ├── layout/        # Estilos de layout
│   │   └── views/         # Estilos de vistas
│   │
│   ├── supabase/           # Configuración de Supabase
│   │   ├── client.js      # Cliente de Supabase
│   │   ├── auth.js        # Autenticación
│   │   ├── config.js      # Configuración
│   │   └── *.sql          # Scripts SQL
│   │
│   ├── App.vue             # Componente raíz
│   └── main.js             # Punto de entrada
│
├── public/                 # Archivos públicos
├── node_modules/           # Dependencias
├── package.json            # Configuración del proyecto
├── vite.config.js          # Configuración de Vite
├── index.html              # HTML principal
└── README.md               # Documentación
```

---

## 🔧 EXPLICACIÓN DETALLADA DE COMPONENTES

### 1. Componentes de Layout

#### NavbarComponent.vue
**Propósito**: Barra de navegación superior
**Funcionalidades**:
- Búsqueda global
- Notificaciones
- Menú de usuario
- Información de rol
- Logout

#### SidebarComponent.vue
**Propósito**: Menú lateral de navegación
**Funcionalidades**:
- Navegación entre secciones
- Menú colapsable en móvil
- Indicadores de ruta activa
- Accesos rápidos

#### FooterComponent.vue
**Propósito**: Pie de página
**Funcionalidades**:
- Información de la aplicación
- Enlaces útiles
- Copyright

### 2. Componentes Comunes

#### ProductCardComponent.vue
**Propósito**: Tarjeta de producto
**Props**:
- `product` (Object): Datos del producto
**Eventos**:
- `@view`: Ver producto
- `@edit`: Editar producto
- `@delete`: Eliminar producto

### 3. Vistas (Páginas)

#### LoginView.vue
**Propósito**: Página de inicio de sesión
**Funcionalidades**:
- Formulario de login
- Validación de campos
- Recuperación de contraseña
- Manejo de errores

#### DashboardView.vue
**Propósito**: Contenedor principal del dashboard
**Funcionalidades**:
- Layout con navbar y sidebar
- Rutas anidadas
- Gestión de autenticación
- Estado del usuario

#### HomeView.vue
**Propósito**: Página de inicio
**Funcionalidades**:
- Estadísticas generales
- Accesos rápidos
- Actividad reciente
- Información del sistema

#### ProductView.vue
**Propósito**: Gestión de productos
**Funcionalidades**:
- Listado de productos
- Búsqueda y filtrado
- CRUD de productos
- Vista de detalles

---

## 🔐 SISTEMA DE AUTENTICACIÓN

### Flujo de Autenticación

1. **Login**
   - Usuario ingresa credenciales
   - Validación de campos
   - Autenticación con Supabase
   - Almacenamiento de sesión
   - Redirección al dashboard

2. **Verificación de Sesión**
   - Verificación asíncrona
   - Actualización de usuario
   - Refresh de tokens

3. **Logout**
   - Limpieza de sesión
   - Redirección al login
   - Limpieza de estado

### Roles de Usuario

- **admin**: Acceso completo
  - Gestión de usuarios
  - Todas las operaciones CRUD
  - Panel de administración

- **vendedor**: Acceso limitado
  - Visualización de productos
  - Gestión de clientes
  - Operaciones básicas

- **usuario**: Acceso básico
  - Visualización solamente
  - Sin permisos de edición

### Protección de Rutas

- **Guards de navegación**: Verificación antes de acceder
- **Meta fields**: `requiresAuth`, `requiresAdmin`
- **Redirección automática**: Si no está autenticado

---

## 📡 CONSUMO DE API EXTERNA

### DummyJSON API

**Base URL**: `https://dummyjson.com`

#### Endpoints Utilizados:

1. **GET /products**
   - Obtener todos los productos
   - Parámetros: `limit`, `skip`

2. **GET /products/{id}**
   - Obtener producto por ID

3. **GET /products/category/{category}**
   - Obtener productos por categoría

4. **GET /products/search?q={query}**
   - Buscar productos

5. **GET /products/categories**
   - Obtener todas las categorías

6. **POST /products/add**
   - Crear nuevo producto

7. **PUT /products/{id}**
   - Actualizar producto

8. **DELETE /products/{id}**
   - Eliminar producto

### Configuración de API

- Cliente Axios centralizado
- Interceptores de request/response
- Manejo de errores
- Timeout configurado
- Headers personalizados

### Filtrado de Categorías

Solo se muestran categorías gaming:
- `laptops`
- `smartphones`
- `tablets`
- `mobile-accessories`

---

## 🛣️ SISTEMA DE RUTAS Y NAVEGACIÓN

### Rutas Principales

```
/ → Redirect a /login
/login → LoginView (pública)
/dashboard → DashboardView (protegida)
  ├─ / → HomeView (protegida)
  ├─ /productos → ProductView (protegida)
  ├─ /categorias → CategoryView (protegida)
  ├─ /clientes → ClientView (protegida)
  ├─ /estadisticas → StatisticsView (protegida)
  └─ /usuarios → UsersView (protegida, requiere admin)
```

### Guards de Navegación

- **beforeEach**: Verificación antes de cada navegación
- **Verificación de autenticación**: Comprobación de sesión
- **Verificación de roles**: Comprobación de permisos
- **Redirección automática**: Si no tiene permisos

### Meta Fields

- `requiresAuth`: Ruta requiere autenticación
- `requiresAdmin`: Ruta requiere rol de administrador
- `title`: Título de la página

---

## ✅ BUENAS PRÁCTICAS IMPLEMENTADAS

### 1. Separación de Responsabilidades
- Componentes solo para UI
- Servicios para lógica de negocio
- Composables para lógica reutilizable
- Utilidades para funciones auxiliares

### 2. Componentización
- Componentes reutilizables
- Props con validación
- Eventos personalizados
- Slots para contenido dinámico

### 3. Manejo de Estado
- Estado reactivo con Vue 3
- Composables para estado compartido
- LocalStorage para persistencia
- Estado centralizado en servicios

### 4. Manejo de Errores
- Try-catch en operaciones asíncronas
- Mensajes de error user-friendly
- Logging de errores
- Fallbacks para operaciones críticas

### 5. Validación
- Validación de formularios
- Validación de props
- Validación de datos de API
- Validación de rutas

### 6. Optimización
- Lazy loading de componentes
- Code splitting
- Optimización de imágenes
- Caching de datos

### 7. Accesibilidad
- ARIA labels
- Navegación por teclado
- Contraste de colores
- Textos alternativos

### 8. Responsive Design
- Mobile-first approach
- Breakpoints de Bootstrap
- Media queries
- Diseño adaptativo

---

## 🔄 FLUJO DE DATOS

### Flujo General

1. **Usuario interactúa con la UI**
2. **Componente emite evento o llama método**
3. **Composable o servicio procesa la acción**
4. **Servicio hace petición a API**
5. **API responde con datos**
6. **Servicio procesa respuesta**
7. **Estado se actualiza**
8. **UI se re-renderiza automáticamente**

### Ejemplo: Cargar Productos

```
ProductView.vue
  ↓ (mounted)
useProducts.js (loadProducts)
  ↓
productService.js (getAllProducts)
  ↓
api.js (axios.get)
  ↓
DummyJSON API
  ↓
productService.js (procesa respuesta)
  ↓
useProducts.js (actualiza estado)
  ↓
ProductView.vue (muestra productos)
```

---

## 🚀 GUÍA DE INSTALACIÓN Y USO

### Requisitos Previos

- Node.js 16+ instalado
- npm o yarn instalado
- Cuenta de Supabase (opcional)
- Git instalado

### Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd Parcial_II_Desarrollo_web
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno** (opcional)
Crear archivo `.env`:
```
VITE_SUPABASE_URL=tu_url_de_supabase
VITE_SUPABASE_ANON_KEY=tu_clave_anonima
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

5. **Build para producción**
```bash
npm run build
```

6. **Preview de producción**
```bash
npm run preview
```

### Usuarios de Prueba

- **Admin**: `admin` / `admin123`
- **Vendedor**: `vendedor` / `vendedor123`
- **Usuario**: `demo` / `demo123`

### Uso de la Aplicación

1. **Iniciar sesión** con credenciales
2. **Navegar** por las diferentes secciones
3. **Gestionar productos** (crear, editar, eliminar)
4. **Explorar categorías**
5. **Ver estadísticas**
6. **Gestionar usuarios** (solo admin)

---

## 📊 DIAGRAMA DE ARQUITECTURA

```
┌─────────────────────────────────────────┐
│           USUARIO (Browser)             │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│         Vue.js App (Frontend)           │
│  ┌───────────────────────────────────┐  │
│  │     Componentes Vue (UI)          │  │
│  └──────────────┬────────────────────┘  │
│                 │                        │
│  ┌──────────────▼────────────────────┐  │
│  │     Composables (Lógica)          │  │
│  └──────────────┬────────────────────┘  │
│                 │                        │
│  ┌──────────────▼────────────────────┐  │
│  │     Servicios (API)               │  │
│  └──────────────┬────────────────────┘  │
└─────────────────┼───────────────────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
        ▼                   ▼
┌──────────────┐   ┌──────────────┐
│   Supabase   │   │ DummyJSON    │
│  (Auth/DB)   │   │    API       │
└──────────────┘   └──────────────┘
```

---

## 🎯 PUNTOS CLAVE PARA LA EXPOSICIÓN

### 1. Arquitectura Modular
- Separación clara de responsabilidades
- Componentes reutilizables
- Servicios centralizados
- Composables para lógica compartida

### 2. Tecnologías Modernas
- Vue.js 3 con Composition API
- Vue Router para navegación
- Supabase para backend
- Bootstrap para UI
- Vite para desarrollo rápido

### 3. Funcionalidades Completas
- Autenticación robusta
- CRUD completo de productos
- Búsqueda y filtrado
- Dashboard con estadísticas
- Roles y permisos

### 4. Buenas Prácticas
- Código limpio y comentado
- Manejo de errores
- Validación de datos
- Responsive design
- Optimización de performance

### 5. Experiencia de Usuario
- Interfaz intuitiva
- Feedback visual
- Animaciones sutiles
- Mensajes claros
- Navegación fluida

---

## 📝 CONCLUSIÓN

**GamerHub Pro** es un proyecto completo que demuestra competencias en desarrollo web moderno, utilizando las mejores prácticas y tecnologías actuales. El proyecto está estructurado de manera modular, es escalable y mantiene un código limpio y bien documentado.

### Características Destacadas:
- ✅ Arquitectura modular y escalable
- ✅ Autenticación robusta con Supabase
- ✅ Consumo de API externa
- ✅ Interfaz moderna y responsiva
- ✅ Código limpio y bien comentado
- ✅ Buenas prácticas implementadas
- ✅ Documentación completa

---

## 📚 REFERENCIAS

- [Vue.js Documentation](https://vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Supabase Documentation](https://supabase.com/docs)
- [Bootstrap Documentation](https://getbootstrap.com/)
- [Axios Documentation](https://axios-http.com/)
- [DummyJSON API](https://dummyjson.com/)

---

**Proyecto desarrollado para el Parcial II de Desarrollo Web**
**GamerHub Pro © 2025**


