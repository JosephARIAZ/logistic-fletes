# 🚛 RESUMEN EJECUTIVO - Sistema Inversiones B/L

## ✅ ESTADO: 100% FUNCIONAL

---

## 📊 ¿QUÉ HACE CADA COMPONENTE?

### 🔐 **1. LOGIN (Login.tsx)**
```
FUNCIÓN: Validar acceso al sistema
├── Input: Email y contraseña
├── Validación: Solo admin@inversionesbl.com puede entrar
├── Output: Redirige al dashboard si es correcto
└── Error: Muestra mensaje "Credenciales incorrectas"
```

**Estados que maneja:**
- `email` → Correo ingresado
- `password` → Contraseña ingresada  
- `error` → Mensaje de error
- `showPassword` → Mostrar/ocultar contraseña

**Credenciales válidas:**
- Email: `admin@inversionesbl.com`
- Password: `admin123`

---

### 🎛️ **2. ADMIN DASHBOARD (AdminDashboard.tsx)**
```
FUNCIÓN: Layout principal con menú de navegación
├── Sidebar: Menú lateral con 8 secciones
├── Header: Notificaciones + Info de usuario
├── Main: Renderiza la vista seleccionada
└── Logout: Botón para cerrar sesión
```

**Estados que maneja:**
- `activeMenu` → Sección actual ("Dashboard", "Envíos", etc.)
- `notifications` → Número de notificaciones (badge rojo)

**Menú de navegación:**
1. 📊 Dashboard
2. 📦 Envíos
3. 🚛 Flota
4. 🗺️ Rutas
5. 👥 Clientes
6. 👤 Conductores
7. 💰 Tarifas
8. 📈 Reportes

---

### 📊 **3. DASHBOARD VIEW (DashboardView.tsx)**
```
FUNCIÓN: Vista principal con estadísticas EN VIVO
├── Carga datos del localStorage
├── Calcula estadísticas automáticamente
├── Muestra próximos 4 envíos
└── Botones de acciones rápidas
```

**Estadísticas dinámicas:**
```typescript
enviosActivos = count(envios donde status === "En tránsito")
enviosUrgentes = count(envios donde status === "Urgente")
vehiculosDisponibles = count(vehiculos donde status === "Disponible")
entregasHoy = count(envios donde fecha === hoy)
ingresosHoy = sum(valor de envios donde fecha === hoy)
```

**Ejemplo:**
- Si tienes 5 envíos "En tránsito" → Card muestra "5"
- Si agregas un nuevo envío → Card actualiza a "6"
- Si eliminas uno → Card actualiza a "4"

---

### 📦 **4. ENVIOSVIEW.tsx** - Gestión de Envíos ⭐ COMPLETAMENTE FUNCIONAL

```
FUNCIÓN: CRUD completo de envíos + TRACKING EN TIEMPO REAL 🆕
├── CREATE: Formulario modal para crear envío
├── READ: Tabla con todos los envíos
├── UPDATE: Click en badge de estado para cambiar
├── DELETE: Botón de eliminar con confirmación
├── SEARCH: Búsqueda en tiempo real
├── FILTER: Filtro por estado
└── 🆕 TRACKING: Mapa interactivo con ubicación en tiempo real
```

**Flujo de creación de envío:**
```
1. Click "Nuevo Envío" → Abre modal
2. Llenar formulario:
   ├── Cliente (texto)
   ├── Conductor (selector)
   ├── Origen (texto)
   ├── Destino (texto)
   ├── Fecha (datetime)
   ├── Peso (texto, ej: "2,500 kg")
   └── Valor (texto, ej: "$8,500")
3. Click "Crear Envío"
4. Sistema genera ID automático (BL-2025-001)
5. Guarda en localStorage
6. Actualiza tabla
7. Muestra notificación de éxito
8. Cierra modal
```

**Búsqueda:**
- Busca en: ID, cliente, origen, destino
- Filtra en tiempo real mientras escribes
- Case-insensitive (no importa mayúsculas)

**Cambio de estado:**
```
Click en badge → Selector → Elige nuevo estado → Actualiza automáticamente
Estados: Urgente | En tránsito | Programado | Entregado
```

**🆕 TRACKING EN TIEMPO REAL:**
```
Click en ícono Navigation 🧭 → Abre mapa interactivo
├── Marcador verde 🟢: Origen
├── Marcador rojo 🔴: Destino  
├── Marcador azul 🔵: Vehículo (posición actual)
├── Línea azul: Ruta recorrida
├── Línea gris punteada: Ruta pendiente
├── Barra de progreso: % completado
└── Simulación en tiempo real (actualiza cada segundo)
```

**¿Cómo funciona el tracking?**
```typescript
// Calcula posición según progreso
progreso = 0% → Vehículo en origen
progreso = 50% → Vehículo a mitad del camino
progreso = 100% → Vehículo en destino

// Interpolación lineal
lat = origen.lat + (destino.lat - origen.lat) × (progreso / 100)
lng = origen.lng + (destino.lng - origen.lng) × (progreso / 100)

// Movimiento automático (solo si En tránsito o Urgente)
Cada segundo: progreso += 0.5%
```

**Tecnología del mapa:**
- **Leaflet** → Librería de mapas interactivos
- **OpenStreetMap** → Proveedor de mapas (gratis, sin API key)
- **React-Leaflet** → Wrapper de React para Leaflet

---

### 🚛 **5. FLOTA VIEW (FlotaView.tsx)** ⭐ COMPLETAMENTE FUNCIONAL

```
FUNCIÓN: Gestión de vehículos
├── CREATE: Formulario para agregar vehículo
├── READ: Tabla con todos los vehículos
├── DELETE: Eliminar vehículo
├── STATS: 4 tarjetas con estadísticas
├── SEARCH: Búsqueda por marca/modelo/placas
└── FILTER: Filtro por estado
```

**Estadísticas calculadas:**
```typescript
disponibles = count(vehiculos donde status === "Disponible")
enRuta = count(vehiculos donde status === "En ruta")
mantenimiento = count(vehiculos donde status === "Mantenimiento")
total = count(todos los vehiculos)
```

**Formulario de vehículo:**
```
├── Marca (ej: "Freightliner")
├── Modelo (ej: "Cascadia")
├── Placas (ej: "ABC-123-D")
├── Año (ej: "2023")
└── Capacidad (ej: "20 Ton")
```

---

### 🗺️ **6. RUTAS VIEW (RutasView.tsx)**

```
FUNCIÓN: Ver rutas disponibles
├── Cards con información de rutas
├── Distancia y tiempo estimado
├── Tarifa por ruta
├── Popularidad (barra de progreso)
└── Búsqueda por origen/destino
```

**Información por ruta:**
- Origen → Destino (ej: Tegucigalpa → San Pedro Sula)
- Distancia: 240 km
- Tiempo: 3.5 hrs
- Tarifa: $4,500
- Envíos del mes: 145
- Popularidad: 95%

---

### 👥 **7. CLIENTES VIEW (ClientesView.tsx)**

```
FUNCIÓN: Base de datos de clientes
├── Cards con información de clientes
├── Datos de contacto (teléfono, email)
├── Estadísticas por cliente
├── Eliminar clientes
└── Búsqueda
```

**Estadísticas globales:**
- Total clientes
- Total envíos (suma de todos)
- Ingresos totales

**Info por cliente:**
- Nombre empresa
- Persona de contacto
- Teléfono, Email, Ciudad
- Número de envíos realizados
- Total gastado

---

### 👤 **8. CONDUCTORES VIEW (ConductoresView.tsx)**

```
FUNCIÓN: Gestión de conductores
├── Cards con perfil de conductor
├── Información de licencia
├── Vehículo asignado
├── Calificación con estrellas
├── Envíos completados
└── Estadísticas
```

**Estados de conductor:**
- 🟢 Disponible
- 🔵 En ruta
- 🟠 Descanso

**Calificación promedio:**
- Calculada automáticamente
- Muestra en estrella ⭐

---

### 💰 **9. TARIFAS VIEW (TarifasView.tsx)**

```
FUNCIÓN: Planes de tarifas
├── 4 tipos de tarifa (cards)
├── Información de precios
├── Calculadora de tarifas
└── Eliminar tarifas
```

**Planes:**
1. **Estándar** (azul)
   - Precio base: $50
   - Por km: $8
   - Por kg: $2.5
   - Tiempo: 2-3 días

2. **Express** (naranja)
   - Precio base: $100
   - Por km: $12
   - Por kg: $4
   - Tiempo: 24 horas

3. **Premium** (morado)
   - Precio base: $150
   - Por km: $15
   - Por kg: $5
   - Tiempo: 12 horas

4. **Económica** (verde)
   - Precio base: $30
   - Por km: $6
   - Por kg: $1.5
   - Tiempo: 5-7 días

**Calculadora:**
```
Input: Distancia (km) + Peso (kg) + Tipo de tarifa
Output: Precio total calculado
```

---

### 📈 **10. REPORTES VIEW (ReportesView.tsx)**

```
FUNCIÓN: Visualización de datos con gráficos
├── 4 cards de resumen
├── Gráfico de barras: Envíos por mes
├── Gráfico de líneas: Ingresos por mes
├── Gráfico circular: Distribución por estado
└── Gráfico barras horizontal: Rutas populares
```

**Librería:** Recharts (gráficos interactivos)

**Cards de resumen:**
1. Total Envíos (6 meses)
2. Ingresos Totales
3. Tasa de Entrega (%)
4. Envíos Activos

**Interactividad:**
- Hover sobre gráfico → Muestra tooltip con datos
- Click en leyenda → Oculta/muestra serie

---

## 💾 SISTEMA DE DATOS (store.ts)

### ¿Cómo funciona el almacenamiento?

```
localStorage (Navegador)
    ↓
store.ts (Clase DataStore)
    ↓
Componentes React
```

### Estructura de datos:

```json
{
  "inversionesbl_data": {
    "envios": [
      {
        "id": "BL-2025-001",
        "cliente": "Empresa X",
        "origen": "CDMX",
        "destino": "MTY",
        "fecha": "2026-02-16T14:00",
        "conductor": "Juan Pérez",
        "status": "En tránsito",
        "statusColor": "bg-green-500",
        "peso": "2,500 kg",
        "valor": "$8,500"
      }
    ],
    "vehiculos": [...],
    "clientes": [...],
    "conductores": [...],
    "rutas": [...],
    "tarifas": [...]
  }
}
```

### Métodos disponibles:

**ENVÍOS:**
```typescript
store.getEnvios()                    // Obtener todos
store.addEnvio(data)                 // Crear nuevo
store.updateEnvio(id, updates)       // Actualizar
store.deleteEnvio(id)                // Eliminar
```

**VEHÍCULOS:**
```typescript
store.getVehiculos()
store.addVehiculo(data)
store.deleteVehiculo(id)
```

**CLIENTES:**
```typescript
store.getClientes()
store.addCliente(data)
store.deleteCliente(id)
```

**CONDUCTORES:**
```typescript
store.getConductores()
store.addConductor(data)
store.deleteConductor(id)
```

**OTROS:**
```typescript
store.getRutas()
store.getTarifas()
store.deleteTarifa(id)
store.resetData()  // Restablecer a datos iniciales
```

---

## 🔄 FLUJO DE DATOS

### Ejemplo: Crear nuevo envío

```
1. Usuario click "Nuevo Envío"
   ↓
2. Se abre modal (isDialogOpen = true)
   ↓
3. Usuario llena formulario
   ↓
4. Usuario click "Crear Envío"
   ↓
5. handleSubmit() se ejecuta:
   a. e.preventDefault() → Evita recarga
   b. store.addEnvio(formData) → Guarda en localStorage
   c. loadEnvios() → Recarga lista desde localStorage
   d. setIsDialogOpen(false) → Cierra modal
   e. setFormData({...}) → Limpia formulario
   f. toast.success() → Muestra notificación
   ↓
6. Tabla se actualiza automáticamente
   ↓
7. Usuario ve el nuevo envío en la lista
```

---

## 🎨 COMPONENTES UI USADOS

### De Radix UI (librería de componentes):
- ✅ **Dialog** → Modales
- ✅ **Select** → Selectores desplegables
- ✅ **Input** → Campos de texto
- ✅ **Button** → Botones
- ✅ **Label** → Etiquetas de formularios
- ✅ **Checkbox** → Casillas de verificación

### De Lucide React (iconos):
- 🔍 Search
- 📦 Package
- 🚛 TruckIcon
- 👤 UserCircle
- 📅 Calendar
- 📍 MapPin
- ⚙️ Edit
- 🗑️ Trash2
- 👁️ Eye
- ➕ Plus
- ⚠️ AlertCircle
- ⏰ Clock
- 💰 DollarSign
- ...y más

---

## 📱 NOTIFICACIONES (Toast)

### Librería: Sonner

**¿Cómo funcionan?**
```typescript
import { toast } from "sonner";

// Éxito
toast.success("Título", {
  description: "Mensaje descriptivo"
});

// Error
toast.error("Error", {
  description: "Algo salió mal"
});

// Info
toast.info("Información");
```

**Posición:** Top-right (esquina superior derecha)

**Duración:** 3-4 segundos (se cierra automáticamente)

---

## 🔑 CONCEPTOS CLAVE

### 1. **useState** (Hook de React)
```typescript
const [valor, setValor] = useState(inicial);
```
- Crea una variable que puede cambiar
- Cuando cambia, React actualiza la vista automáticamente
- `valor` → Variable actual
- `setValor()` → Función para cambiarla

### 2. **useEffect** (Hook de React)
```typescript
useEffect(() => {
  // Código que se ejecuta
}, [dependencias]);
```
- Se ejecuta cuando el componente se monta
- Se ejecuta cuando cambian las dependencias
- Útil para cargar datos al iniciar

### 3. **localStorage** (API del navegador)
```typescript
localStorage.setItem("clave", "valor");  // Guardar
localStorage.getItem("clave");           // Obtener
localStorage.removeItem("clave");        // Eliminar
```
- Almacenamiento persistente del navegador
- Los datos NO se pierden al recargar
- Máximo ~5-10 MB

### 4. **Array.filter()** (JavaScript)
```typescript
const resultado = array.filter(item => condición);
```
- Filtra elementos de un array
- Retorna nuevo array con elementos que cumplen la condición
- Usado para búsquedas y filtros

### 5. **Array.map()** (JavaScript)
```typescript
const resultado = array.map(item => transformación);
```
- Transforma cada elemento de un array
- Retorna nuevo array transformado
- Usado para renderizar listas en React

---

## 🎯 CASOS DE USO

### Caso 1: Crear un envío urgente
```
1. Login como admin
2. Click "Envíos" en menú
3. Click "Nuevo Envío"
4. Llenar datos
5. Click "Crear Envío"
6. En la tabla, click en badge "Programado"
7. Seleccionar "Urgente"
8. ✅ Envío ahora es urgente (badge rojo)
```

### Caso 2: Buscar envíos de un cliente
```
1. Ir a "Envíos"
2. En barra de búsqueda, escribir nombre del cliente
3. ✅ Tabla filtra automáticamente
```

### Caso 3: Ver estadísticas
```
1. Ir a "Dashboard"
2. Ver cards con números actualizados
3. Click en card "Envíos Activos" → Va a sección Envíos
4. Ir a "Reportes" para ver gráficos detallados
```

### Caso 4: Agregar nuevo vehículo
```
1. Ir a "Flota"
2. Click "Agregar Vehículo"
3. Llenar: Marca, Modelo, Placas, Año, Capacidad
4. Click "Agregar Vehículo"
5. ✅ Aparece en tabla con status "Disponible"
```

---

## 🐛 DEBUGGING (Cómo revisar errores)

### Ver datos en localStorage:
```
1. F12 (Abrir DevTools)
2. Tab "Application" (Chrome) o "Storage" (Firefox)
3. Expandir "Local Storage"
4. Click en tu dominio
5. Ver clave: inversionesbl_data
```

### Ver console.log:
```
1. F12
2. Tab "Console"
3. Ver mensajes de error o logs
```

### Limpiar datos:
```typescript
// En consola del navegador:
localStorage.clear()
// O
store.resetData()
```

---

## ✅ CHECKLIST DE FUNCIONALIDADES

### Login
- [x] Validación de credenciales
- [x] Mensajes de error
- [x] Redirección al dashboard

### Dashboard
- [x] Estadísticas en tiempo real
- [x] Próximos envíos
- [x] Acciones rápidas
- [x] Navegación funcional

### Envíos
- [x] Crear envío
- [x] Ver lista completa
- [x] Buscar envíos
- [x] Filtrar por estado
- [x] Cambiar estado
- [x] Eliminar envío
- [x] Persistencia de datos
- [x] Notificaciones
- [x] 🆕 Tracking en tiempo real con mapa interactivo
- [x] 🆕 Simulación de movimiento del vehículo
- [x] 🆕 Barra de progreso del viaje
- [x] 🆕 Información detallada en el mapa

### Flota
- [x] Agregar vehículo
- [x] Ver lista completa
- [x] Estadísticas
- [x] Buscar vehículos
- [x] Filtrar por estado
- [x] Eliminar vehículo
- [x] Persistencia de datos

### Otras vistas
- [x] Rutas (visualización)
- [x] Clientes (CRUD básico)
- [x] Conductores (CRUD básico)
- [x] Tarifas (visualización + calculadora)
- [x] Reportes (gráficos interactivos)

---

**Sistema 100% funcional y listo para usar** ✅