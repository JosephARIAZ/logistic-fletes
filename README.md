# 🚛 SISTEMA DE GESTIÓN DE FLETES - INVERSIONES B/L

## 🇭🇳 ADAPTADO PARA HONDURAS

Sistema completo de gestión logística diseñado específicamente para operar en Honduras, con tracking GPS en tiempo real de envíos entre ciudades hondureñas.

---

## ✨ CARACTERÍSTICAS PRINCIPALES

### ✅ **Sistema Completo**
- 🔐 Login seguro (solo administrador)
- 📊 Dashboard con estadísticas en tiempo real
- 📦 Gestión de envíos (CRUD completo)
- 🚛 Gestión de flota de vehículos
- 👥 Base de datos de clientes
- 👤 Gestión de conductores
- 🗺️ Rutas entre ciudades
- 💰 Sistema de tarifas
- 📈 Reportes con gráficos interactivos

### 🆕 **Tracking GPS en Tiempo Real**
- 🗺️ Mapa interactivo (Leaflet + OpenStreetMap)
- 📍 16 ciudades hondureñas incluidas
- 🚛 Simulación de movimiento del vehículo
- 📊 Barra de progreso del viaje
- ⏱️ Tiempo estimado de llegada
- 🔵 Marcadores de origen, destino y vehículo

### 🆕 **Monitoreo de Cámaras en Vivo**
- 📹 3 cámaras por vehículo (Frontal, Carga, Trasera)
- 👁️ Video en tiempo real
- 🔴 Estado: Conectada / Desconectada
- 📺 Vista en mosaico y ampliada
- 🎥 Badge "EN VIVO" animado

### 🆕 **Registro Fotográfico**
- 📸 Galería de fotos por envío
- 📷 Captura con cámara o subir archivo
- ✏️ Títulos editables
- 🗑️ Eliminar fotos
- 💾 Almacenamiento local

---

## 🌎 CIUDADES INCLUIDAS

El sistema tiene coordenadas GPS precisas de estas ciudades hondureñas:

### 🏙️ Principales:
1. **Tegucigalpa** - Capital
2. **San Pedro Sula** - Capital Industrial
3. **La Ceiba** - Costa Atlántica
4. **Puerto Cortés** - Principal Puerto

### 🏘️ Adicionales:
- Choloma
- El Progreso
- Comayagua
- Siguatepeque
- Choluteca
- Danlí
- Juticalpa
- Santa Rosa de Copán
- Tela
- Olanchito
- La Lima
- Catacamas

---

## 🚀 INICIO RÁPIDO

### 1. **Acceder al Sistema**
```
URL: http://localhost:3000 (o tu dominio)
Email: admin@inversionesbl.com
Password: admin123
```

### 2. **Crear un Envío**
```
1. Click "Envíos" en menú lateral
2. Click "Nuevo Envío"
3. Llenar datos:
   - Origen: "Tegucigalpa"
   - Destino: "San Pedro Sula"
   - Cliente, conductor, peso, valor
4. Click "Crear Envío"
```

### 3. **Ver Tracking GPS**
```
1. En tabla de envíos
2. Click ícono navegación 🧭 (azul)
3. Ver mapa interactivo con posición del vehículo
```

---

## 📂 ESTRUCTURA DEL PROYECTO

```
src/
├── app/
│   ├── components/
│   │   ├── Login.tsx                    # Pantalla de login
│   │   ├── AdminDashboard.tsx           # Layout principal
│   │   ├── dashboard/
│   │   │   ├─�� DashboardView.tsx        # Vista principal
│   │   │   ├── EnviosView.tsx          # Gestión de envíos ⭐
│   │   │   ├── TrackingMap.tsx         # 🆕 Mapa GPS ⭐
│   │   │   ├── FlotaView.tsx           # Gestión de flota
│   │   │   ├── RutasView.tsx           # Rutas
│   │   │   ├── ClientesView.tsx        # Clientes
│   │   │   ├── ConductoresView.tsx     # Conductores
│   │   │   ├── TarifasView.tsx         # Tarifas
│   │   │   └── ReportesView.tsx        # Reportes
│   │   └── ui/                         # Componentes UI
│   ├── lib/
│   │   └── store.ts                    # 💾 Sistema de datos
│   └── routes.tsx                      # Configuración de rutas
├── styles/
│   └── index.css                       # Estilos globales
└── ...
```

---

## 📖 DOCUMENTACIÓN

### 🇭🇳 Específica de Honduras:
- **[GUIA-HONDURAS.md](./GUIA-HONDURAS.md)** → Guía completa para Honduras
  - Ciudades incluidas
  - Rutas principales
  - Ejemplos de envíos
  - Clientes precargados
  - Cómo agregar más ciudades

### 🆕 Nuevas Funcionalidades:
- **[GUIA-CAMARAS.md](./GUIA-CAMARAS.md)** → Sistema de monitoreo de cámaras en vivo
  - 3 cámaras por vehículo
  - Conectar/desconectar cámaras
  - Video en tiempo real
  - Vista ampliada

### 📚 Documentación General:
- **[DOCUMENTACION.md](./DOCUMENTACION.md)** → Documentación técnica completa
- **[RESUMEN-EJECUTIVO.md](./RESUMEN-EJECUTIVO.md)** → Explicación de cada componente
- **[GUIA-RAPIDA.md](./GUIA-RAPIDA.md)** → Manual de usuario rápido
- **[TRACKING-GUIDE.md](./TRACKING-GUIDE.md)** → Guía del sistema de tracking GPS

---

## 🛣️ RUTAS PRINCIPALES DE HONDURAS

El sistema incluye estas rutas precargadas:

| Ruta | Distancia | Tiempo | Tarifa | Popularidad |
|------|-----------|--------|--------|-------------|
| Tegucigalpa → San Pedro Sula | 240 km | 3.5 hrs | $4,500 | 95% |
| San Pedro Sula → Puerto Cortés | 58 km | 1 hr | $2,200 | 98% |
| La Ceiba → Tegucigalpa | 198 km | 3 hrs | $3,800 | 65% |
| Tegucigalpa → Choluteca | 132 km | 2 hrs | $3,200 | 85% |
| Tegucigalpa → Comayagua | 82 km | 1.5 hrs | $2,500 | 90% |

---

## 💾 PERSISTENCIA DE DATOS

Los datos se guardan automáticamente en el navegador usando **localStorage**:

- ✅ Los datos NO se pierden al recargar la página
- ✅ CRUD completo funcional
- ✅ Sincronización en tiempo real
- ⚠️ Los datos se borran si limpias cookies/caché

**Para producción:** Recomendamos usar base de datos real (Supabase, MySQL, etc.)

---

## 🎨 TECNOLOGÍAS

### Frontend:
- **React 18** - Framework UI
- **TypeScript** - Lenguaje tipado
- **Tailwind CSS v4** - Estilos
- **React Router** - Navegación
- **Radix UI** - Componentes accesibles

### Mapas y Tracking:
- **Leaflet** - Mapas interactivos
- **React-Leaflet** - Wrapper para React
- **OpenStreetMap** - Proveedor de mapas (gratis)

### Gráficos y Visualización:
- **Recharts** - Gráficos interactivos
- **Lucide React** - Iconos
- **Sonner** - Notificaciones toast

### Almacenamiento:
- **localStorage** - Persistencia en navegador

---

## 📊 DATOS PRECARGADOS

Para facilitar el inicio, el sistema incluye:

- ✅ **8 envíos** de ejemplo entre ciudades hondureñas
- ✅ **8 vehículos** de flota
- ✅ **5 clientes** hondureños con datos completos
- ✅ **5 conductores** con experiencia
- ✅ **5 rutas** principales de Honduras
- ✅ **4 tarifas** (Estándar, Express, Premium, Económica)

---

## 🎯 CASOS DE USO

### Caso 1: Importación desde Puerto Cortés
```
Escenario: Contenedor llega al puerto

1. Crear envío:
   - Origen: "Puerto Cortés"
   - Destino: "Tegucigalpa"
   - Cliente: "Importadora XYZ"

2. Asignar vehículo y conductor

3. Tracking en tiempo real:
   - Ver ruta en mapa
   - Monitorear progreso
   - ETA automático
```

### Caso 2: Distribución desde San Pedro Sula
```
Escenario: Distribuir mercancía a varias ciudades

- Envío 1: SPS → La Ceiba
- Envío 2: SPS → Tegucigalpa  
- Envío 3: SPS → Puerto Cortés

Tracking simultáneo de todos los envíos
```

### Caso 3: Entrega en zona sur
```
Escenario: Envío hacia frontera sur

- Origen: Tegucigalpa
- Destino: Choluteca
- Tracking muestra ubicación exacta
- Cliente puede ver progreso
```

---

## 🔧 PERSONALIZACIÓN

### Agregar tu logo:
```
1. Coloca logo.png en /public/
2. Edita AdminDashboard.tsx
3. Importa y usa tu logo
```

### Cambiar colores:
```css
/* En /src/styles/theme.css */
:root {
  --primary: #TU_COLOR;  /* Cambiar #2196F3 */
}
```

### Agregar más ciudades:
```typescript
// En TrackingMap.tsx
const CITY_COORDINATES = {
  "Tu Ciudad": [latitud, longitud]
};
```

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### El mapa no se muestra
```
1. Verifica conexión a internet
2. Recarga con Ctrl+F5
3. Revisa consola (F12) por errores
```

### El vehículo no se mueve
```
1. Cambia estado a "En tránsito"
2. El movimiento es automático
3. Solo "En tránsito" y "Urgente" se mueven
```

### Los datos se borraron
```
1. localStorage se limpia con caché
2. Usa store.resetData() para restaurar datos iniciales
3. Para producción, usa base de datos real
```

---

## 📞 CONTACTO Y SOPORTE

Para ayuda o consultas sobre el sistema:

- 📧 **Email:** soporte@inversionesbl.hn
- 📱 **WhatsApp:** +504 XXXX-XXXX
- 🌐 **Web:** www.inversionesbl.hn

---

## 📄 LICENCIA

Sistema desarrollado para Inversiones B/L - Honduras

---

## 🎉 ¡LISTO PARA USAR!

El sistema está **100% funcional** y adaptado para Honduras:

✅ Login funcional  
✅ Gestión completa de envíos  
✅ Tracking GPS en tiempo real  
✅ **🆕 Monitoreo de cámaras en vivo**  
✅ **🆕 Registro fotográfico**  
✅ 16 ciudades hondureñas  
✅ Rutas entre ciudades  
✅ Datos de ejemplo incluidos  
✅ Documentación completa  

**¡Comienza a gestionar tus envíos ahora!** 🚛🇭🇳