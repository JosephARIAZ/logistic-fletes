/**
 * TRACKING MAP COMPONENT
 * 
 * ¿Qué hace este componente?
 * - Muestra un mapa interactivo con la ruta del envío
 * - Simula la posición en tiempo real del vehículo
 * - Muestra marcadores de origen y destino
 * - Dibuja la ruta completa
 * - Muestra información del envío y conductor
 * 
 * Tecnología: Leaflet (open source, no requiere API key)
 */

import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { Envio } from "../../lib/store";
import { TruckIcon, MapPin, User, Package, Clock } from "lucide-react";

// ============================================
// FIX PARA ICONOS DE LEAFLET
// ============================================
// Leaflet requiere configurar las rutas de los iconos manualmente

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// ============================================
// COORDENADAS DE CIUDADES PRINCIPALES DE HONDURAS
// ============================================
const CITY_COORDINATES: { [key: string]: [number, number] } = {
  "Tegucigalpa": [14.0723, -87.1921],
  "San Pedro Sula": [15.5041, -88.0250],
  "La Ceiba": [15.7597, -86.7970],
  "Choloma": [15.6167, -87.9500],
  "El Progreso": [15.4000, -87.8000],
  "Comayagua": [14.4500, -87.6417],
  "Puerto Cortés": [15.8486, -87.9431],
  "Siguatepeque": [14.6000, -87.8333],
  "Choluteca": [13.3000, -87.1833],
  "Danlí": [14.0333, -86.5833],
  "Juticalpa": [14.6667, -86.2167],
  "Santa Rosa de Copán": [14.7667, -88.7833],
  "Tela": [15.7800, -87.4628],
  "Olanchito": [15.4833, -86.5667],
  "La Lima": [15.4333, -87.9167],
  "Catacamas": [14.8500, -85.9000],
};

// ============================================
// ICONOS PERSONALIZADOS
// ============================================

// Icono para el origen (verde)
const originIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Icono para el destino (rojo)
const destinationIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Icono para el vehículo (azul)
const truckIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// ============================================
// COMPONENTE PARA AJUSTAR VISTA DEL MAPA
// ============================================
function MapViewUpdater({ bounds }: { bounds: L.LatLngBounds }) {
  const map = useMap();
  
  useEffect(() => {
    map.fitBounds(bounds, { padding: [50, 50] });
  }, [bounds, map]);
  
  return null;
}

// ============================================
// PROPS DEL COMPONENTE
// ============================================
interface TrackingMapProps {
  envio: Envio;
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================
export default function TrackingMap({ envio }: TrackingMapProps) {
  // Estado para la posición actual simulada del vehículo
  const [currentPosition, setCurrentPosition] = useState<[number, number] | null>(null);
  const [progress, setProgress] = useState(0); // Progreso del viaje (0-100%)

  // ============================================
  // OBTENER COORDENADAS
  // ============================================
  
  // Coordenadas de origen y destino
  const originCoords = CITY_COORDINATES[envio.origen] || [14.0723, -87.1921]; // Default: Tegucigalpa
  const destinationCoords = CITY_COORDINATES[envio.destino] || [15.5041, -88.0250]; // Default: San Pedro Sula

  // ============================================
  // CALCULAR PROGRESO SEGÚN ESTADO
  // ============================================
  useEffect(() => {
    // Simular progreso según el estado del envío
    let simulatedProgress = 0;
    
    switch (envio.status) {
      case "Programado":
        simulatedProgress = 0; // No ha salido
        break;
      case "En tránsito":
        // Generar un progreso aleatorio entre 20% y 80%
        simulatedProgress = 20 + Math.random() * 60;
        break;
      case "Urgente":
        // Urgente puede estar en cualquier punto
        simulatedProgress = 10 + Math.random() * 70;
        break;
      case "Entregado":
        simulatedProgress = 100; // Ha llegado
        break;
    }
    
    setProgress(simulatedProgress);
  }, [envio.status]);

  // ============================================
  // CALCULAR POSICIÓN ACTUAL DEL VEHÍCULO
  // ============================================
  useEffect(() => {
    // Interpolación lineal entre origen y destino
    const lat = originCoords[0] + (destinationCoords[0] - originCoords[0]) * (progress / 100);
    const lng = originCoords[1] + (destinationCoords[1] - originCoords[1]) * (progress / 100);
    
    setCurrentPosition([lat, lng]);
  }, [progress, originCoords, destinationCoords]);

  // ============================================
  // SIMULAR MOVIMIENTO EN TIEMPO REAL
  // ============================================
  useEffect(() => {
    // Solo simular movimiento si está en tránsito o urgente
    if (envio.status === "En tránsito" || envio.status === "Urgente") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          // Incrementar progreso lentamente (0.5% cada segundo)
          const newProgress = prev + 0.5;
          // No pasar del 95% (nunca llegar al 100% automáticamente)
          return newProgress > 95 ? 95 : newProgress;
        });
      }, 1000); // Actualizar cada segundo

      return () => clearInterval(interval);
    }
  }, [envio.status]);

  // ============================================
  // CALCULAR BOUNDS PARA AJUSTAR VISTA
  // ============================================
  const bounds = L.latLngBounds([originCoords, destinationCoords]);

  // Ruta (línea entre origen y destino)
  const routePath: [number, number][] = [originCoords, destinationCoords];

  // Ruta completada (desde origen hasta posición actual)
  const completedPath: [number, number][] = currentPosition 
    ? [originCoords, currentPosition]
    : [originCoords];

  return (
    <div className="flex flex-col h-full">
      {/* ===== INFORMACIÓN DEL ENVÍO ===== */}
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Tracking #{envio.id}
            </h3>
            <p className="text-sm text-gray-500">{envio.cliente}</p>
          </div>
          <span className={`${envio.statusColor} text-white text-xs px-3 py-1 rounded-full font-medium`}>
            {envio.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-green-500" />
            <div>
              <p className="text-xs text-gray-500">Origen</p>
              <p className="font-medium text-gray-800">{envio.origen}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-red-500" />
            <div>
              <p className="text-xs text-gray-500">Destino</p>
              <p className="font-medium text-gray-800">{envio.destino}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <User className="size-4 text-blue-500" />
            <div>
              <p className="text-xs text-gray-500">Conductor</p>
              <p className="font-medium text-gray-800">{envio.conductor}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Package className="size-4 text-purple-500" />
            <div>
              <p className="text-xs text-gray-500">Carga</p>
              <p className="font-medium text-gray-800">{envio.peso}</p>
            </div>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Progreso del viaje</span>
            <span className="text-xs font-medium text-gray-800">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[#2196F3] h-2 rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Tiempo estimado */}
        <div className="mt-3 flex items-center gap-2 text-xs text-gray-600">
          <Clock className="size-4" />
          <span>
            {envio.status === "Programado" && "Envío aún no ha salido"}
            {envio.status === "En tránsito" && `Tiempo estimado de llegada: ${Math.round((100 - progress) / 5)} horas`}
            {envio.status === "Urgente" && `URGENTE - Llegada aproximada: ${Math.round((100 - progress) / 8)} horas`}
            {envio.status === "Entregado" && "Envío entregado exitosamente"}
          </span>
        </div>
      </div>

      {/* ===== MAPA INTERACTIVO ===== */}
      <div className="flex-1 relative">
        <MapContainer
          center={originCoords}
          zoom={6}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          {/* Capa de mapa (OpenStreetMap) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Ajustar vista del mapa */}
          <MapViewUpdater bounds={bounds} />

          {/* Marcador de Origen */}
          <Marker position={originCoords} icon={originIcon}>
            <Popup>
              <div className="text-center">
                <p className="font-semibold text-green-600">📍 Origen</p>
                <p className="text-sm">{envio.origen}</p>
              </div>
            </Popup>
          </Marker>

          {/* Marcador de Destino */}
          <Marker position={destinationCoords} icon={destinationIcon}>
            <Popup>
              <div className="text-center">
                <p className="font-semibold text-red-600">🎯 Destino</p>
                <p className="text-sm">{envio.destino}</p>
              </div>
            </Popup>
          </Marker>

          {/* Marcador del Vehículo (posición actual) */}
          {currentPosition && progress > 0 && progress < 100 && (
            <Marker position={currentPosition} icon={truckIcon}>
              <Popup>
                <div className="text-center">
                  <p className="font-semibold text-blue-600">🚛 Vehículo</p>
                  <p className="text-sm">{envio.conductor}</p>
                  <p className="text-xs text-gray-500">Progreso: {Math.round(progress)}%</p>
                </div>
              </Popup>
            </Marker>
          )}

          {/* Ruta completa (línea gris) */}
          <Polyline
            positions={routePath}
            color="#E5E7EB"
            weight={5}
            opacity={0.8}
            dashArray="10, 10"
          />

          {/* Ruta completada (línea azul) */}
          {progress > 0 && (
            <Polyline
              positions={completedPath}
              color="#2196F3"
              weight={5}
              opacity={1}
            />
          )}
        </MapContainer>

        {/* Leyenda */}
        <div className="absolute bottom-4 right-4 bg-white p-3 rounded-lg shadow-lg z-10 text-xs">
          <p className="font-semibold mb-2">Leyenda</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Origen</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Destino</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Vehículo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-[#2196F3]"></div>
              <span>Ruta recorrida</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-gray-300 border-dashed border-t-2 border-gray-400"></div>
              <span>Ruta pendiente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
