# 🗺️ GUÍA DE TRACKING EN TIEMPO REAL

## 📍 ¿QUÉ ES EL TRACKING?

El sistema de tracking es una funcionalidad **NUEVA** que permite visualizar en un mapa interactivo:
- 📍 La ubicación de **origen** del envío
- 🎯 La ubicación de **destino** del envío  
- 🚛 La **posición actual** del vehículo en tiempo real
- 📊 El **progreso** del viaje (0-100%)
- 🛣️ La **ruta completa** del envío

---

## 🎯 ¿CÓMO FUNCIONA?

### 1. **Abrir el Tracking**
```
1. Ve a la sección "Envíos"
2. Encuentra el envío que quieres rastrear
3. Click en el ícono de navegación 🧭 (azul) en la columna "Acciones"
4. Se abre el mapa interactivo
```

### 2. **Elementos del Mapa**

#### 🟢 **Marcador Verde - Origen**
- Muestra dónde inició el viaje
- Click en el marcador para ver detalles
- Ejemplo: CDMX, Guadalajara, etc.

#### 🔴 **Marcador Rojo - Destino**
- Muestra dónde terminará el viaje
- Click en el marcador para ver detalles
- Ejemplo: Monterrey, Tijuana, etc.

#### 🔵 **Marcador Azul - Vehículo**
- Muestra la posición ACTUAL del camión
- Solo aparece si el envío está en tránsito
- Se mueve automáticamente cada segundo
- Click para ver conductor y progreso

#### Líneas de Ruta:
- **Línea Gris Punteada** (--): Ruta pendiente
- **Línea Azul Sólida** (━━): Ruta ya recorrida

---

## 📊 INFORMACIÓN MOSTRADA

### Panel Superior (Info del Envío):
```
┌─────────────────────────────────────────┐
│ Tracking #BL-2025-001                   │
│ Cliente: Distribuidora del Norte S.A.   │
│                                         │
│ 📍 Origen: CDMX                         │
│ 🎯 Destino: Monterrey                   │
│ 👤 Conductor: Juan Pérez                │
│ 📦 Carga: 2,500 kg                      │
│                                         │
│ Progreso del viaje: ████░░░░ 45%       │
│ ⏰ Tiempo estimado de llegada: 11 hrs   │
└─────────────────────────────────────────┘
```

### Barra de Progreso:
- **0%** → Envío no ha salido (Programado)
- **1-99%** → Envío en camino
- **100%** → Envío entregado

---

## 🎨 ESTADOS Y COMPORTAMIENTO

### Estado: **Programado** (Azul)
```
- Progreso: 0%
- Vehículo: En el origen (no se mueve)
- Mensaje: "Envío aún no ha salido"
```

### Estado: **En tránsito** (Verde)
```
- Progreso: 20% - 80% (aleatorio al cargar)
- Vehículo: En movimiento constante
- Se mueve automáticamente 0.5% cada segundo
- Mensaje: "Tiempo estimado: X horas"
```

### Estado: **Urgente** (Rojo)
```
- Progreso: 10% - 70% (aleatorio)
- Vehículo: En movimiento rápido
- Mensaje: "URGENTE - Llegada aproximada: X horas"
```

### Estado: **Entregado** (Gris)
```
- Progreso: 100%
- Vehículo: En el destino
- Mensaje: "Envío entregado exitosamente"
```

---

## 🗺️ TECNOLOGÍA DEL MAPA

### **Leaflet** (OpenStreetMap)
- Mapa de código abierto
- NO requiere API key
- 100% gratuito
- Mapas actualizados globalmente

### Funciones Interactivas:
- ✅ **Zoom** - Scroll del mouse o botones +/-
- ✅ **Pan** - Arrastra el mapa con el mouse
- ✅ **Popups** - Click en marcadores para más info
- ✅ **Auto-fit** - Ajusta vista para mostrar toda la ruta

---

## 🌎 CIUDADES SOPORTADAS

El sistema tiene coordenadas GPS para estas ciudades hondureñas:

| Ciudad | Coordenadas |
|--------|-------------|
| Tegucigalpa | 14.0723, -87.1921 |
| San Pedro Sula | 15.5041, -88.0250 |
| La Ceiba | 15.7597, -86.7970 |
| Choloma | 15.6167, -87.9500 |
| El Progreso | 15.4000, -87.8000 |
| Comayagua | 14.4500, -87.6417 |
| Puerto Cortés | 15.8486, -87.9431 |
| Siguatepeque | 14.6000, -87.8333 |
| Choluteca | 13.3000, -87.1833 |
| Danlí | 14.0333, -86.5833 |
| Juticalpa | 14.6667, -86.2167 |
| Santa Rosa de Copán | 14.7667, -88.7833 |
| Tela | 15.7800, -87.4628 |
| Olanchito | 15.4833, -86.5667 |
| La Lima | 15.4333, -87.9167 |
| Catacamas | 14.8500, -85.9000 |

**¿Y si uso otra ciudad?**
- Se usarán coordenadas por defecto (Tegucigalpa o San Pedro Sula)
- Para agregar más ciudades, edita el archivo `TrackingMap.tsx`

---

## ⚙️ CÓMO SE CALCULA LA POSICIÓN

### Fórmula de Interpolación Lineal:
```javascript
Posición Actual = Origen + (Destino - Origen) × (Progreso / 100)

**Ejemplo:**
```javascript
Origen Tegucigalpa: (14.07, -87.19)
Destino San Pedro Sula: (15.50, -88.02)
Progreso: 50%

Latitud = 14.07 + (15.50 - 14.07) × 0.5 = 14.785
Longitud = -87.19 + (-88.02 - (-87.19)) × 0.5 = -87.605

Posición del vehículo: (14.785, -87.605)
```

**Nota:** En la realidad, los camiones no viajan en línea recta. Esto es una simulación simplificada.

---

## 🔄 ACTUALIZACIÓN EN TIEMPO REAL

### ¿Cómo se mueve el vehículo?

```javascript
Cada 1 segundo:
  Si estado === "En tránsito" O "Urgente":
    progreso += 0.5%
    actualizar posición en mapa
```

**Velocidad de movimiento:**
- Cada segundo → +0.5% de progreso
- 200 segundos (3.3 min) → 100% completado

**¿Por qué tan rápido?**
- Es una SIMULACIÓN para demostración
- En producción real, se conectaría a GPS real del vehículo

---

## 🎯 LEYENDA DEL MAPA

En la esquina inferior derecha encontrarás:

```
┌─────────────────────┐
│ Leyenda             │
├─────────────────────┤
│ 🟢 Origen           │
│ 🔴 Destino          │
│ 🔵 Vehículo         │
│ ━━ Ruta recorrida   │
│ -- Ruta pendiente   │
└─────────────────────┘
```

---

## 📱 RESPONSIVE

El tracking funciona en:
- ✅ **Desktop** (1920x1080) - Óptimo
- ✅ **Laptop** (1366x768) - Bueno
- ⚠️ **Tablet** (768x1024) - Aceptable
- ⚠️ **Mobile** - No recomendado (mapa muy pequeño)

**Recomendación:** Usar en pantallas ≥ 1200px para mejor experiencia

---

## 🛠️ CASOS DE USO

### Caso 1: Cliente pregunta dónde está su envío
```
1. Buscar el envío por ID o nombre del cliente
2. Click en ícono de tracking 🧭
3. Ver progreso en tiempo real
4. Tomar screenshot del mapa
5. Enviar al cliente
```

### Caso 2: Verificar que conductor está en camino
```
1. Filtrar por estado "En tránsito"
2. Abrir tracking del envío
3. Verificar que marcador azul está entre origen y destino
4. Ver tiempo estimado de llegada
```

### Caso 3: Monitorear envío urgente
```
1. Filtrar por "Urgente"
2. Abrir tracking
3. Verificar progreso en tiempo real
4. Si progreso < 50%, contactar al conductor
```

---

## 🔧 PERSONALIZACIÓN

### Agregar más ciudades:
Edita `/src/app/components/dashboard/TrackingMap.tsx`:

```typescript
const CITY_COORDINATES: { [key: string]: [number, number] } = {
  "CDMX": [19.4326, -99.1332],
  "Tu Ciudad": [latitud, longitud], // ← Agregar aquí
};
```

**¿Cómo obtener coordenadas?**
1. Ve a Google Maps
2. Click derecho en la ciudad
3. Selecciona "¿Qué hay aquí?"
4. Copia las coordenadas (primero latitud, luego longitud)

### Cambiar velocidad de actualización:
```typescript
// En TrackingMap.tsx, línea ~200
const interval = setInterval(() => {
  setProgress((prev) => {
    const newProgress = prev + 0.5; // ← Cambiar este valor
    return newProgress > 95 ? 95 : newProgress;
  });
}, 1000); // ← Cambiar milisegundos (1000 = 1 segundo)
```

---

## 🚨 SOLUCIÓN DE PROBLEMAS

### "El mapa no se muestra"
```
✅ SOLUCIÓN:
1. Verifica que leaflet y react-leaflet están instalados
2. Revisa que index.css importa 'leaflet/dist/leaflet.css'
3. Recarga la página (Ctrl+F5)
```

### "El vehículo no se mueve"
```
✅ SOLUCIÓN:
1. Verifica que el estado sea "En tránsito" o "Urgente"
2. Si es "Programado", cambia a "En tránsito"
3. El vehículo debería moverse automáticamente
```

### "No aparecen los marcadores"
```
✅ SOLUCIÓN:
1. Las ciudades deben estar en CITY_COORDINATES
2. Verifica que origen/destino coinciden exactamente
3. Respeta mayúsculas/minúsculas
```

### "El mapa está en blanco"
```
✅ SOLUCIÓN:
1. Revisa tu conexión a internet
2. OpenStreetMap requiere conexión para cargar tiles
3. Espera unos segundos a que cargue
```

---

## 💡 TIPS PROFESIONALES

### 1. Presentación al cliente
```
"En este mapa puede ver EXACTAMENTE dónde está su envío.
El punto azul 🔵 es el camión con su mercancía.
La barra de progreso muestra que vamos al 65% del viaje."
```

### 2. Monitoreo interno
```
- Abre múltiples envíos en pestañas diferentes
- Compara progreso entre conductores
- Identifica envíos retrasados
```

### 3. Comunicación con conductor
```
"Conductor, nuestro sistema muestra que vas al 40%.
¿Tienes algún retraso? ¿Necesitas algo?"
```

---

## 🎓 EXPLICACIÓN TÉCNICA

### ¿Qué es Leaflet?
- Biblioteca JavaScript para mapas interactivos
- Open source (gratis y de código abierto)
- Usado por: GitHub, Pinterest, Etsy, etc.

### ¿Qué es OpenStreetMap?
- "El Wikipedia de los mapas"
- Mapa global colaborativo
- Gratis y sin límites de uso

### ¿Cómo se integra?
```
React ← react-leaflet ← Leaflet ← OpenStreetMap
```

---

## 📈 MEJORAS FUTURAS SUGERIDAS

- [ ] Conectar a GPS real del vehículo
- [ ] Mostrar tráfico en tiempo real
- [ ] Rutas alternativas
- [ ] Paradas intermedias
- [ ] Zona de geofencing (alertas)
- [ ] Historial de ubicaciones
- [ ] Exportar ruta a Google Maps
- [ ] Notificaciones al llegar a destino
- [ ] Compartir tracking con cliente (link público)
- [ ] Modo Street View en puntos clave

---

## ✅ CHECKLIST DE USO

Antes de mostrar a un cliente:
- [ ] Verificar que el estado sea correcto
- [ ] Confirmar que origen/destino son correctos
- [ ] Revisar que el progreso tiene sentido
- [ ] Zoom apropiado en el mapa
- [ ] Información del conductor actualizada

---

**¡El sistema de tracking está listo para usar!** 🎉

Para más información técnica, consulta:
- `/src/app/components/dashboard/TrackingMap.tsx`
- `/src/app/components/dashboard/EnviosView.tsx`
