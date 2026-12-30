# LaVaca Web 🐄

Aplicación frontend para organizar colectas grupales (**"vacas"**), registrar aportes y hacer seguimiento en tiempo real de las metas compartidas.

Construida con **Angular 19**, **TypeScript** y **Sass**, siguiendo estrictamente **Atomic Design** (sistema de diseño propio sin librerías de componentes externas) y **Screaming Architecture**.

---

## Integrantes y distribución de trabajo

**Repositorio:** https://github.com/Kevi-Ivan/-Frontend-de-LaVaca-con-Atomic-Design-y-Screaming-Architecture

> Completen el usuario de GitHub de Elkin antes de entregar.

| Integrante | Usuario GitHub | Rama de trabajo | Responsabilidades |
| --- | --- | --- | --- |
| Kevin Ivan Peralta Jaime | `@Kevi-Ivan` | `feature/design-system-y-vacas` | Base Sass (`tokens`, `reset`, `utilities`), átomos y moléculas (`Button`, `Input`, `Label`, `Badge`, `Chip`, `ProgressBar`, `Avatar`, `FormField`, `VacaProgress`, `MemberChip`, `StatCard`, `EmptyState`), módulo `vacas` |
| Elkin Jair Santacruz Pilay | `@usuario2` | `feature/organismos-auth-aportes-perfil` | Organismos y plantillas (`Navbar`, `Sidebar`, `LoginForm`, `RegisterForm`, `VacaCard`, `VacaList`, `AporteForm`, `AuthLayout`, `DashboardLayout`), módulos `auth`, `aportes`, `perfil` y capa `core` |

---

## Framework elegido

- **Angular 19** (standalone components, signals, control flow `@if`/`@for`, lazy-loaded routes).
- **Sass (SCSS)** con variables CSS (`:root`) en `src/styles/tokens.scss`.
- **Sin librerías externas de UI** (no se usa Angular Material, Bootstrap ni PrimeNG).

---

## Arquitectura del proyecto

```text
lavaca-web/
├── src/
│   ├── styles/
│   │   ├── tokens.scss          # Colores, tipografía, espaciado, radios y sombras
│   │   ├── reset.scss           # Reset minimalista y estilos base accesibles
│   │   └── utilities.scss       # Helpers de flex, grids responsivos, texto y superficies
│   ├── design-system/
│   │   ├── atoms/               # Piezas indivisibles (button, input, label, badge, chip, progress-bar, avatar)
│   │   ├── molecules/           # Combinaciones de átomos (form-field, vaca-progress, member-chip, stat-card, empty-state)
│   │   ├── organisms/           # Secciones completas (navbar, sidebar, login-form, register-form, vaca-card, vaca-list, aporte-form)
│   │   └── templates/           # Esqueletos de página (auth-layout, dashboard-layout)
│   ├── modules/
│   │   ├── auth/                # Inicio de sesión y registro
│   │   ├── vacas/               # Lista, detalle y creación de vacas
│   │   ├── aportes/             # Historial y registro de aportes
│   │   └── perfil/              # Datos del usuario y preferencias
│   ├── core/                    # Rutas globales, config, guard, cliente HTTP, mock data y notificaciones toast
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── tsconfig.json
├── tsconfig.app.json
├── package.json
└── README.md
```

### Reglas de arquitectura aplicadas

1. **Bottom-up en Atomic Design:** ningún átomo importa moléculas, organismos ni módulos. Las moléculas solo importan átomos. Los organismos solo importan átomos y moléculas.
2. **Screaming Architecture:** al abrir `src/modules/` se ven los dominios de negocio de LaVaca (`auth`, `vacas`, `aportes`, `perfil`).
3. **Ubicación por reutilización:** lo que sirve en varios módulos vive en `src/design-system/`; lo específico de un módulo vive en `src/modules/<modulo>/components/` (por ejemplo: `vaca-summary`, `aporte-item`, `perfil-stats`).
4. **Tokens obligatorios:** ningún componente escribe colores hexadecimales fijos; todos leen variables CSS de `src/styles/tokens.scss`.

---

## Módulos y pantallas

| Módulo | Ruta | Pantalla | Descripción |
| --- | --- | --- | --- |
| `auth` | `/auth/login` | Iniciar sesión | Formulario con validación e ingreso rápido con cuenta demo (`maria@lavaca.app` / `lavaca123`). |
| `auth` | `/auth/register` | Registrarse | Creación de cuenta nueva con validación de contraseña y confirmación. |
| `vacas` | `/vacas` | Mis vacas | KPIs globales, filtros por estado (`Todas`, `Activas`, `Completadas`), búsqueda y grid responsivo de `VacaCard`. |
| `vacas` | `/vacas/crear` | Crear nueva vaca | Formulario con validación, selector de categoría y vista previa en vivo de la tarjeta. |
| `vacas` | `/vacas/:id` | Detalle de vaca | Progreso, resumen financiero (`vaca-summary`), estado de cada integrante, copia de enlace y lista de aportes. |
| `aportes` | `/aportes` | Historial de aportes | Estadísticas de movimientos, filtro por vaca y tarjetas `aporte-item`. |
| `aportes` | `/aportes/nuevo` | Registrar aporte | Selección de vaca, montos rápidos, método de pago (`Nequi`, `Daviplata`, `Transferencia`, `Efectivo`) y actualización inmediata del progreso. |
| `perfil` | `/perfil` | Mi perfil | Información del usuario, estadísticas personales (`perfil-stats`), método preferido y preferencias de notificación. |

---

## Cómo ejecutar el proyecto

### Requisitos

- Node.js 18+ (probado con Node 20/22/26)
- npm 9+

### Comandos

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo (http://localhost:4200)
npm start

# Compilar para producción
npm run build
```

> **Cuenta demo:** en la pantalla de login puedes hacer clic en **"Usar cuenta demo"** (`maria@lavaca.app` / `lavaca123`).

### Conexión con la API real de LaVaca

Los servicios ya están listos para hablar con una API REST mediante `ApiClientService` (`src/core/services/api-client.service.ts`). Para cambiar de datos de prueba (`localStorage`) a tu backend real, edita `src/core/config/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  useMockData: false,
};
```

---

## Flujo colaborativo de Git recomendado

```bash
# 1. Crear rama personal desde main
git checkout -b feature/atomos-tu-nombre

# 2. Commits pequeños y descriptivos (Conventional Commits)
git commit -m "feat(atoms): agrega botón con variantes primary, secondary y accent"
git commit -m "feat(vacas): crea pantalla de listado con filtros y búsqueda"

# 3. Subir rama y abrir Pull Request para revisión de la pareja
git push -u origin feature/atomos-tu-nombre
```
