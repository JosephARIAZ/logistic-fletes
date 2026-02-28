# 📹 SISTEMA DE MONITOREO DE CÁMARAS EN VIVO

## 🎉 ¡NUEVO! Monitoreo de Cámaras en Tiempo Real

Sistema completo de vigilancia de cámaras instaladas en los vehículos de transporte. Cada envío ahora tiene acceso a las cámaras del vehículo asignado para monitorear en tiempo real.

---

## 🚀 CÓMO ACCEDER AL MONITOREO

### Paso 1: Ir a la tabla de envíos
```
1. Login: admin@inversionesbl.com / admin123
2. Dashboard → Click "Envíos"
```

### Paso 2: Abrir monitoreo de un envío
```
3. En la tabla de envíos, en la columna "Acciones" verás 5 botones:

   👁️ INDIGO (Eye) = Monitoreo de Cámaras  ← ¡NUEVO!
   📄 MORADO (FileText) = Registro Fotográfico
   🧭 AZUL (Navigation) = Tracking GPS
   ✏️ VERDE (Edit) = Editar
   🗑️ ROJO (Trash) = Eliminar

4. Click en el botón INDIGO (👁️)
5. Se abre la página de monitoreo con todas las cámaras
```

---

## 📹 CÁMARAS DISPONIBLES

Cada vehículo tiene 3 cámaras instaladas:

### 1. 📷 **Cámara Frontal**
- **Ubicación:** Parte delantera del vehículo (dashcam)
- **Función:** Monitorear la carretera y conducción
- **Vista:** Panorámica del frente

### 2. 📷 **Cámara de Carga**
- **Ubicación:** Interior - área de carga
- **Función:** Vigilar la mercancía durante el transporte
- **Vista:** Interior del contenedor/caja

### 3. 📷 **Cámara Trasera**
- **Ubicación:** Parte trasera del vehículo
- **Función:** Monitorear aproximación y descarga
- **Vista:** Vista trasera

---

## 🎮 FUNCIONALIDADES

### ✅ Estado de Cámaras

**CÁMARA DESCONECTADA:**
```
Estado: Offline
Icono: 📵 WifiOff
Color: Gris
Mensaje: "CÁMARA DESCONECTADA"
Botón: "Conectar Cámara" (Verde)
```

**CÁMARA CONECTADA:**
```
Estado: En vivo
Icono: 📶 Wifi
Color: Verde
Mensaje: "EN VIVO" (pulsando)
Botón: "Desconectar" (Rojo)
Video: Transmisión en tiempo real
```

---

## 🔧 CÓMO USAR

### Conectar una Cámara:

```
1. Click en el botón "Conectar Cámara" (verde)
2. El navegador pedirá permiso para acceder a la cámara
3. Click "Permitir"
4. ✅ La cámara se conecta y muestra video en vivo
5. Badge "EN VIVO" aparece en la esquina
```

### Desconectar una Cámara:

```
1. Click en el botón "Desconectar" (rojo)
2. ✅ La cámara se desconecta
3. Vuelve al estado "CÁMARA DESCONECTADA"
```

### Ver en Pantalla Completa:

```
1. Conecta cualquier cámara
2. Click en la tarjeta de la cámara
3. Se abre una vista principal ampliada
4. Muestra:
   - Video en grande
   - Badge "EN VIVO"
   - Hora actual
   - Ruta del envío (Origen → Destino)
5. Click "Cerrar" para volver a la vista de mosaico
```

---

## 📊 PANEL DE INFORMACIÓN

### Header del Monitoreo:

```
👁️ Monitoreo de Cámaras
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Envío: BL-2025-001
Cliente: Distribuidora del Norte S.A.
Tegucigalpa → San Pedro Sula
Conductor: Juan Pérez

┌─────────────┐  ┌─────────────┐
│      3      │  │      0      │
│ Conectadas  │  │Desconectadas│
└─────────────┘  └─────────────┘
```

---

## 🎨 DISEÑO DE INTERFAZ

### Tarjeta de Cámara Desconectada:

```
┌─────────────────────────────────────┐
│ ┌─────────────────────────────────┐ │
│ │                                 │ │
│ │         🎥 (VideoOff)          │ │
│ │                                 │ │
│ │    CÁMARA DESCONECTADA         │ │
│ │   Click para conectar          │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ 📷 Cámara Frontal        📵        │
│ Parte delantera del vehículo       │
│                                     │
│ Actualizado: 28/02/26, 14:30       │
│                                     │
│ ┌─────────────────────────────────┐│
│ │  👁️  Conectar Cámara           ││
│ └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Tarjeta de Cámara Conectada:

```
┌─────────────────────────────────────┐
│ ┌─────────────────────────────────┐ │
│ │  🔴 EN VIVO      ⏰ 14:30      │ │
│ │                                 │ │
│ │                                 │ │
│ │     [VIDEO EN TIEMPO REAL]     │ │
│ │                                 │ │
│ │                                 │ │
│ └─────────────────────────────────┘ │
│                                     │
│ 📷 Cámara Frontal        📶        │
│ Parte delantera del vehículo       │
│                                     │
│ Actualizado: 28/02/26, 14:30       │
│                                     │
│ ┌─────────────────────────────────┐│
│ │  👁️❌  Desconectar             ││
│ └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

---

## 🎯 CASOS DE USO

### Caso 1: Monitoreo durante el viaje
```
Escenario: Envío en tránsito de Tegucigalpa a San Pedro Sula

1. Abrir monitoreo del envío BL-2025-001
2. Conectar "Cámara Frontal"
3. Ver carretera en tiempo real
4. Conectar "Cámara de Carga"
5. Verificar que mercancía está segura
6. Monitorear todo el trayecto
```

### Caso 2: Verificación de carga
```
Escenario: Verificar que la mercancía está correctamente cargada

1. Antes de salir, conectar "Cámara de Carga"
2. Verificar posición de cajas/pallets
3. Confirmar que todo está asegurado
4. Tomar screenshot si es necesario
5. Desconectar y comenzar viaje
```

### Caso 3: Supervisión de descarga
```
Escenario: Monitorear descarga en destino

1. Al llegar a destino, conectar "Cámara Trasera"
2. Ver proceso de descarga
3. Verificar que no hay daños
4. Confirmar entrega completa
5. Documentar con fotos en Registro Fotográfico
```

### Caso 4: Centro de control
```
Escenario: Monitorear múltiples envíos desde oficina

1. Abrir pestaña de monitoreo para cada envío activo
2. Conectar cámaras de todos los vehículos
3. Ver múltiples feeds simultáneamente
4. Responder rápido a incidentes
5. Coordinar con conductores en tiempo real
```

---

## 💡 CARACTERÍSTICAS TÉCNICAS

### Conectividad:
- ✅ Uso de **MediaDevices API** (WebRTC)
- ✅ Acceso a cámara web del dispositivo
- ✅ Selección automática de cámara (frontal/trasera)
- ✅ Resolución: 1280x720 (HD Ready)

### Performance:
- ✅ Sin audio (reducir ancho de banda)
- ✅ Streams independientes por cámara
- ✅ Desconexión automática al salir
- ✅ No hay grabación (transmisión en vivo únicamente)

### Seguridad:
- ✅ Requiere permisos del navegador
- ✅ Solo administradores pueden acceder
- ✅ Conexión solo cuando se necesita
- ✅ Streams se detienen al cerrar

---

## ⚠️ CONSIDERACIONES

### En Demo/Desarrollo:
```
📱 Se usa la cámara web/móvil del dispositivo actual
🎥 Simula cámaras reales de vehículos
✅ Funcional para demostración y pruebas
```

### En Producción Real:
```
1. Conectar a cámaras GPS reales instaladas en vehículos
2. Usar streaming server (WebRTC, RTSP, HLS)
3. Opciones:
   - Agora.io
   - Twilio Video
   - Janus Gateway
   - Kurento Media Server
4. Considerar ancho de banda móvil
5. Implementar grabación en la nube
```

---

## 📱 COMPATIBILIDAD

### Desktop:
- ✅ Chrome/Edge (Óptimo)
- ✅ Firefox (Bueno)
- ✅ Safari (Compatible)

### Mobile:
- ✅ Chrome Android (Funcional)
- ✅ Safari iOS (Requiere permisos)
- ⚠️ Consumo de datos móviles

---

## 🎨 COLORES DE BOTONES

```
👁️ INDIGO (Monitoreo)     → #4F46E5
📄 MORADO (Registro)       → #9333EA
🧭 AZUL (Tracking)         → #2196F3
✏️ VERDE (Editar)          → #22C55E
🗑️ ROJO (Eliminar)         → #EF4444

🟢 CONECTAR (Verde)        → #22C55E
🔴 DESCONECTAR (Rojo)      → #EF4444
```

---

## 🔗 INTEGRACIÓN CON OTROS SISTEMAS

### Con Tracking GPS:
```
1. Ver ubicación en mapa (Tracking)
2. Ver cámaras del vehículo (Monitoreo)
3. Correlacionar posición con video en vivo
```

### Con Registro Fotográfico:
```
1. Monitorear en vivo durante el viaje
2. Tomar screenshots importantes
3. Guardar en Registro Fotográfico como evidencia
```

---

## 📊 ARQUITECTURA DEL SISTEMA

### Archivos Creados:
```
✅ /src/app/components/dashboard/MonitoreoCamaraView.tsx
   → Componente principal del monitoreo
   → Maneja 3 cámaras simultáneas
   → Estado conectado/desconectado
   → Vista principal ampliada
```

### Rutas Agregadas:
```
✅ /admin/envio/:envioId/camaras
   → Ruta dinámica por cada envío
   → Parámetro: envioId (ej: BL-2025-001)
```

### Estado de Cámara:
```typescript
interface CameraStatus {
  id: string;              // "cam-frontal"
  nombre: string;          // "Cámara Frontal"
  ubicacion: string;       // "Parte delantera del vehículo"
  conectada: boolean;      // true/false
  ultimaActualizacion: string; // ISO timestamp
}
```

---

## 🎯 FLUJO DE USUARIO

```
1. Login → Dashboard
   ↓
2. Click "Envíos"
   ↓
3. Seleccionar envío
   ↓
4. Click botón 👁️ (Monitoreo)
   ↓
5. Ver 3 cámaras (todas desconectadas)
   ↓
6. Click "Conectar Cámara"
   ↓
7. Permitir acceso a cámara
   ↓
8. ✅ Ver video en vivo
   ↓
9. [Opcional] Click en cámara → Vista ampliada
   ↓
10. Click "Desconectar" cuando termine
    ↓
11. Volver a Envíos
```

---

## 🛠️ PERSONALIZACIÓN

### Agregar más cámaras:
```typescript
const defaultCameras: CameraStatus[] = [
  // Cámaras existentes...
  {
    id: "cam-lateral-izq",
    nombre: "Cámara Lateral Izquierda",
    ubicacion: "Lado izquierdo del vehículo",
    conectada: false,
    ultimaActualizacion: new Date().toISOString(),
  },
];
```

### Cambiar resolución:
```typescript
const stream = await navigator.mediaDevices.getUserMedia({
  video: { 
    width: { ideal: 1920 },  // Full HD
    height: { ideal: 1080 }
  }
});
```

---

## ✅ RESUMEN

### El sistema ahora incluye:
- [x] Login funcional
- [x] Dashboard con estadísticas
- [x] CRUD de envíos completo
- [x] Tracking GPS en tiempo real
- [x] Registro fotográfico
- [x] **🆕 Monitoreo de cámaras en vivo**
- [x] **🆕 3 cámaras por vehículo**
- [x] **🆕 Estado conectado/desconectado**
- [x] **🆕 Vista en mosaico y ampliada**
- [x] **🆕 Badge "EN VIVO" animado**

---

## 🎉 ¡TODO LISTO!

El sistema completo de monitoreo está funcional. Ahora puedes:

1. ✅ Ver estado de todas las cámaras
2. ✅ Conectar/desconectar cámaras individualmente
3. ✅ Ver video en tiempo real
4. ✅ Vista ampliada de cualquier cámara
5. ✅ Contador de cámaras activas
6. ✅ Información del envío siempre visible

---

**¡Prueba el monitoreo de cámaras ahora!** 📹

Ve a "Envíos" → Click botón 👁️ de cualquier envío → Conecta las cámaras
