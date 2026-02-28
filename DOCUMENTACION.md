# 📦 Sistema de Gestión de Fletes - Inversiones B/L

## 📋 ÍNDICE
1. [Descripción General](#descripción-general)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Componentes Principales](#componentes-principales)
4. [Sistema de Datos](#sistema-de-datos)
5. [Guía de Usuario](#guía-de-usuario)
6. [Funcionalidades](#funcionalidades)

---

## 🎯 DESCRIPCIÓN GENERAL

Sistema completo de gestión de fletes para **Inversiones B/L** que permite administrar:
- ✅ Envíos de mercancía
- ✅ Flota de vehículos
- ✅ Rutas de transporte
- ✅ Base de clientes
- ✅ Conductores
- ✅ Tarifas
- ✅ Reportes estadísticos

**Características principales:**
- 🔐 Sistema de login con validación
- 💾 Persistencia de datos en el navegador (localStorage)
- 🔍 Búsqueda y filtros en tiempo real
- 📊 Gráficos interactivos
- 📱 Diseño responsive
- 🎨 Interfaz moderna con tema azul corporativo

---

## 📁 ESTRUCTURA DEL PROYECTO

```
src/
├── app/
│   ├── components/
│   │   ├── Login.tsx                    # Pantalla de inicio de sesión
│   │   ├── AdminDashboard.tsx           # Layout principal con menú lateral
│   │   ├── dashboard/
│   │   │   ├── DashboardView.tsx        # Vista principal con estadísticas
│   │   │   ├── EnviosView.tsx           # Gestión de envíos ✅ 100% FUNCIONAL
│   │   │   ├── FlotaView.tsx            # Gestión de vehículos
│   │   │   ├── RutasView.tsx            # Gestión de rutas
│   │   │   ├── ClientesView.tsx         # Gestión de clientes
│   │   │   ├── ConductoresView.tsx      # Gestión de conductores
│   │   │   ├── TarifasView.tsx          # Gestión de tarifas
│   │   │   └── ReportesView.tsx         # Reportes con gráficos
│   │   └── ui/                          # Componentes reutilizables
│   ├── lib/
│   │   └── store.ts                     # 💾 SISTEMA DE DATOS (localStorage)
│   ├── routes.tsx                       # Configuración de rutas
│   └── App.tsx                          # Componente raíz
```

---

## 🧩 COMPONENTES PRINCIPALES

### 1. **Login.tsx** - Pantalla de Inicio de Sesión

**¿Qué hace?**
- Valida credenciales del administrador
- Muestra errores si las credenciales son incorrectas
- Redirige al dashboard al iniciar sesión correctamente

**Credenciales:**
- **Email:** admin@inversionesbl.com
- **Password:** admin123

**Estados:**
```typescript
const [email, setEmail] = useState("");        // Correo ingresado
const [password, setPassword] = useState("");   // Contraseña ingresada
const [error, setError] = useState("");        // Mensaje de error
```

**Funciones:**
- `handleSubmit()` - Valida credenciales y navega al dashboard

---

### 2. **AdminDashboard.tsx** - Layout Principal

**¿Qué hace?**
- Muestra el menú lateral (sidebar) con todas las secciones
- Muestra el header con notificaciones y usuario
- Renderiza el contenido según la sección activa
- Permite cerrar sesión

**Estados:**
```typescript
const [activeMenu, setActiveMenu] = useState("Dashboard"); // Sección activa
const [notifications, setNotifications] = useState(5);     // Contador de notificaciones
```

**Secciones del menú:**
1. Dashboard - Vista general
2. Envíos - Gestión de envíos
3. Flota - Gestión de vehículos
4. Rutas - Gestión de rutas
5. Clientes - Gestión de clientes
6. Conductores - Gestión de conductores
7. Tarifas - Gestión de tarifas
8. Reportes - Estadísticas y gráficos

---

### 3. **DashboardView.tsx** - Vista Principal

**¿Qué hace?**
- Muestra 5 tarjetas con estadísticas principales:
  * Envíos Activos (23)
  * Flota Disponible (8 vehículos)
  * Envíos Urgentes (3)
  * Entregas Hoy (12)
  * Ingresos del Día ($24,500)
- Lista de próximos envíos (4 envíos más cercanos)
- Acciones rápidas (botones para crear nuevo envío, gestionar flota, etc.)

**Características:**
- ✅ Botones clickeables que navegan a otras secciones
- ✅ Muestra tendencias (% de cambio)
- ✅ Cards interactivos con hover effects

---

### 4. **EnviosView.tsx** - Gestión de Envíos ⭐

**¿Qué hace?**
- ✅ Muestra tabla con TODOS los envíos
- ✅ Crear nuevos envíos con formulario modal
- ✅ Buscar envíos en tiempo real
- ✅ Filtrar por estado (Urgente, En tránsito, Programado, Entregado)
- ✅ Cambiar estado de envío (click en el badge de estado)
- ✅ Eliminar envíos con confirmación
- ✅ Guarda automáticamente en localStorage

**Campos del formulario:**
```typescript
{
  cliente: string;      // Nombre del cliente
  origen: string;       // Ciudad de origen
  destino: string;      // Ciudad de destino
  fecha: datetime;      // Fecha y hora del envío
  conductor: string;    // Conductor asignado
  peso: string;         // Peso de la carga (ej: "2,500 kg")
  valor: string;        // Valor monetario (ej: "$8,500")
}
```

**Funciones principales:**
```typescript
loadEnvios()                    // Carga envíos desde localStorage
handleSubmit(e)                 // Crea nuevo envío
handleDelete(id)                // Elimina un envío
handleStatusChange(id, status)  // Cambia el estado de un envío
```

**Estados de envío:**
- 🔴 **Urgente** - Requiere atención inmediata
- 🟢 **En tránsito** - Envío en camino
- 🔵 **Programado** - Pendiente de iniciar
- ⚫ **Entregado** - Completado

---

### 5. **FlotaView.tsx** - Gestión de Vehículos

**¿Qué hace?**
- Muestra todos los vehículos de la flota
- Estadísticas: Disponibles, En ruta, En mantenimiento
- Crear nuevos vehículos
- Eliminar vehículos
- Buscar por marca, modelo o placas
- Filtrar por estado

**Campos del vehículo:**
```typescript
{
  marca: string;        // Marca del vehículo (ej: "Freightliner")
  modelo: string;       // Modelo (ej: "Cascadia")
  placas: string;       // Placas (ej: "ABC-123-D")
  año: string;          // Año (ej: "2022")
  capacidad: string;    // Capacidad de carga (ej: "20 Ton")
}
```

---

### 6. **ClientesView.tsx** - Gestión de Clientes

**¿Qué hace?**
- Muestra todos los clientes registrados
- Estadísticas: Total clientes, Envíos totales, Ingresos
- Información de contacto (teléfono, email, ciudad)
- Historial de envíos por cliente
- Eliminar clientes

---

### 7. **ConductoresView.tsx** - Gestión de Conductores

**¿Qué hace?**
- Muestra todos los conductores
- Estadísticas: Total, Disponibles, En ruta
- Información: Licencia, experiencia, vehículo asignado
- Calificación con estrellas
- Envíos completados

---

### 8. **RutasView.tsx** - Gestión de Rutas

**¿Qué hace?**
- Muestra rutas disponibles en cards
- Información: Distancia, tiempo estimado, tarifa
- Popularidad (barra de progreso)
- Envíos del mes por ruta

---

### 9. **TarifasView.tsx** - Gestión de Tarifas

**¿Qué hace?**
- Muestra planes de tarifas (Estándar, Express, Premium, Económica)
- Precio base, precio por km, precio por kg
- Tiempo de entrega
- Calculadora de tarifas

---

### 10. **ReportesView.tsx** - Reportes y Estadísticas

**¿Qué hace?**
- Gráficos interactivos con Recharts:
  * Gráfico de barras: Envíos por mes
  * Gráfico de líneas: Ingresos por mes
  * Gráfico circular: Distribución por estado
  * Gráfico de barras horizontal: Rutas populares
- Cards con resumen (Total envíos, Ingresos, Tasa de entrega)
- Botón para exportar PDF

---

## 💾 SISTEMA DE DATOS (store.ts)

### ¿Cómo funciona?

El archivo `store.ts` es el **cerebro** del sistema de datos:

```typescript
class DataStore {
  private storageKey = "inversionesbl_data";
  
  // Obtiene datos del localStorage
  private getData() { ... }
  
  // Guarda datos en localStorage
  private saveData(data) { ... }
  
  // Métodos CRUD (Create, Read, Update, Delete)
  getEnvios()         // Obtener todos los envíos
  addEnvio(envio)     // Crear nuevo envío
  updateEnvio(id, updates)  // Actualizar envío
  deleteEnvio(id)     // Eliminar envío
  
  // Similar para: vehículos, clientes, conductores, rutas, tarifas
}

export const store = new DataStore();
```

### localStorage

**¿Qué es?**
- Almacenamiento del navegador que persiste los datos
- Los datos NO se pierden al recargar la página
- Capacidad: ~5-10 MB por dominio

**¿Dónde están los datos?**
- Chrome/Edge: F12 → Application → Local Storage
- Firefox: F12 → Storage → Local Storage

**Estructura de datos:**
```json
{
  "inversionesbl_data": {
    "envios": [...],
    "vehiculos": [...],
    "clientes": [...],
    "conductores": [...],
    "rutas": [...],
    "tarifas": [...]
  }
}
```

---

## 📖 GUÍA DE USUARIO

### Cómo usar el sistema:

#### 1. **Iniciar Sesión**
- Abre la aplicación
- Ingresa: `admin@inversionesbl.com`
- Contraseña: `admin123`
- Click en "Iniciar Sesión"

#### 2. **Crear un Nuevo Envío**
1. Click en "Envíos" en el menú lateral
2. Click en "Nuevo Envío"
3. Completa el formulario:
   - Cliente (nombre de la empresa)
   - Conductor (selecciona de la lista)
   - Origen y Destino (ciudades)
   - Fecha y hora
   - Peso (ej: 2,500 kg)
   - Valor (ej: $8,500)
4. Click en "Crear Envío"
5. ✅ El envío aparece en la tabla

#### 3. **Buscar un Envío**
1. Usa la barra de búsqueda
2. Escribe: ID, cliente, origen o destino
3. Los resultados se filtran automáticamente

#### 4. **Cambiar Estado de Envío**
1. En la columna "Estado", click en el badge de color
2. Selecciona el nuevo estado
3. ✅ El estado se actualiza automáticamente

#### 5. **Eliminar un Envío**
1. Click en el ícono de basura 🗑️
2. Confirma la eliminación
3. ✅ El envío se elimina de la lista

#### 6. **Ver Reportes**
1. Click en "Reportes" en el menú lateral
2. Visualiza gráficos interactivos
3. Hover sobre los gráficos para ver detalles

---

## ⚙️ FUNCIONALIDADES

### ✅ Completamente Funcional:
- [x] Login con validación
- [x] Navegación entre secciones
- [x] Dashboard con estadísticas
- [x] Crear envíos
- [x] Buscar y filtrar envíos
- [x] Cambiar estado de envíos
- [x] Eliminar envíos
- [x] Persistencia de datos (localStorage)
- [x] Notificaciones (toast)
- [x] Crear vehículos
- [x] Crear clientes
- [x] Crear conductores
- [x] Gráficos interactivos
- [x] Diseño responsive

### 🔧 Tecnologías Utilizadas:
- **React** - Framework de UI
- **TypeScript** - Lenguaje tipado
- **React Router** - Navegación
- **Tailwind CSS** - Estilos
- **Radix UI** - Componentes accesibles
- **Recharts** - Gráficos
- **Sonner** - Notificaciones toast
- **Lucide React** - Iconos
- **localStorage** - Persistencia de datos

---

## 🎨 PALETA DE COLORES

- **Primario:** `#2196F3` (Azul corporativo)
- **Secundario:** `#1976D2` (Azul oscuro)
- **Éxito:** `#22c55e` (Verde)
- **Peligro:** `#ef4444` (Rojo)
- **Advertencia:** `#f59e0b` (Naranja)
- **Info:** `#3b82f6` (Azul claro)

---

## 📝 NOTAS IMPORTANTES

1. **Los datos se guardan en el navegador:**
   - Si borras las cookies/caché, los datos se pierden
   - Para producción, usa una base de datos real

2. **Solo el admin puede entrar:**
   - No hay registro de usuarios
   - Solo existe una cuenta: admin@inversionesbl.com

3. **IDs autogenerados:**
   - Envíos: BL-2025-001, BL-2025-002, ...
   - Vehículos: FLT-001, FLT-002, ...
   - Clientes: CLI-001, CLI-002, ...
   - Conductores: DRV-001, DRV-002, ...

4. **Estados de envío:**
   - Se pueden cambiar con un click
   - Los colores cambian automáticamente

---

## 🚀 PRÓXIMAS MEJORAS SUGERIDAS

- [ ] Editar envíos (actualmente solo crear/eliminar)
- [ ] Ver detalles completos de un envío
- [ ] Sistema de notificaciones en tiempo real
- [ ] Exportar reportes a PDF
- [ ] Integración con base de datos real (Supabase)
- [ ] Múltiples usuarios con roles
- [ ] Seguimiento GPS de envíos
- [ ] Sistema de mensajería con conductores
- [ ] Firma digital de entregas
- [ ] Panel de cliente (vista limitada)

---

**Desarrollado para Inversiones B/L** 🚛
