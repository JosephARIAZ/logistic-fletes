/**
 * 🆕 MONITOREO DE CÁMARAS EN VIVO
 * 
 * ¿Qué hace este componente?
 * - Muestra las cámaras del vehículo del envío
 * - Estado: Conectada / Desconectada
 * - Permite conectar/desconectar cámaras
 * - Muestra video en vivo cuando está conectada
 * - Simula cámaras dashcam en vehículos
 * 
 * Uso:
 * - Acceder desde la tabla de envíos
 * - Click en botón "Monitoreo" (ícono de ojo)
 * - Ver estado de cámaras en tiempo real
 */

import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { Eye, EyeOff, ArrowLeft, Video, VideoOff, Camera, AlertCircle, Wifi, WifiOff } from "lucide-react";
import { Button } from "../ui/button";
import { store, Envio } from "../../lib/store";
import { toast } from "sonner";

interface CameraStatus {
  id: string;
  nombre: string;
  ubicacion: string;
  conectada: boolean;
  ultimaActualizacion: string;
}

export default function MonitoreoCamaraView() {
  const { envioId } = useParams<{ envioId: string }>();
  const navigate = useNavigate();
  
  const [envio, setEnvio] = useState<Envio | null>(null);
  const [camaras, setCamaras] = useState<CameraStatus[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  
  // Refs para video
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});
  const streamRefs = useRef<{ [key: string]: MediaStream | null }>({});

  // ============================================
  // CARGAR DATOS AL INICIAR
  // ============================================
  
  useEffect(() => {
    if (!envioId) {
      navigate("/admin");
      return;
    }

    // Buscar el envío
    const envios = store.getEnvios();
    const foundEnvio = envios.find((e) => e.id === envioId);
    
    if (!foundEnvio) {
      toast.error("Envío no encontrado");
      navigate("/admin");
      return;
    }

    setEnvio(foundEnvio);
    initializeCameras();
  }, [envioId, navigate]);

  // ============================================
  // INICIALIZAR CÁMARAS
  // ============================================

  const initializeCameras = () => {
    // Por defecto, todas las cámaras están desconectadas
    const defaultCameras: CameraStatus[] = [
      {
        id: "cam-frontal",
        nombre: "Cámara Frontal",
        ubicacion: "Parte delantera del vehículo",
        conectada: false,
        ultimaActualizacion: new Date().toISOString(),
      },
      {
        id: "cam-carga",
        nombre: "Cámara de Carga",
        ubicacion: "Interior - área de carga",
        conectada: false,
        ultimaActualizacion: new Date().toISOString(),
      },
      {
        id: "cam-trasera",
        nombre: "Cámara Trasera",
        ubicacion: "Parte trasera del vehículo",
        conectada: false,
        ultimaActualizacion: new Date().toISOString(),
      },
    ];

    setCamaras(defaultCameras);
  };

  // ============================================
  // CONECTAR/DESCONECTAR CÁMARA
  // ============================================

  const toggleCamera = async (cameraId: string) => {
    const camera = camaras.find(c => c.id === cameraId);
    if (!camera) return;

    // Si está conectada, desconectar
    if (camera.conectada) {
      handleDisconnectCamera(cameraId);
      return;
    }

    // Si está desconectada, intentar conectar
    setIsConnecting(true);
    
    try {
      // Intentar acceder a la cámara del dispositivo
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: cameraId === "cam-trasera" ? "environment" : "user",
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });

      // Guardar el stream
      streamRefs.current[cameraId] = stream;

      // Actualizar estado
      setCamaras(prev => prev.map(c => 
        c.id === cameraId 
          ? { ...c, conectada: true, ultimaActualizacion: new Date().toISOString() }
          : c
      ));

      // Asignar stream al video
      setTimeout(() => {
        const videoElement = videoRefs.current[cameraId];
        if (videoElement && stream) {
          videoElement.srcObject = stream;
        }
      }, 100);

      toast.success(`${camera.nombre} conectada exitosamente`);
      setSelectedCamera(cameraId);
      
    } catch (error) {
      console.error("Error al conectar cámara:", error);
      toast.error(`No se pudo conectar ${camera.nombre}. Verifica los permisos.`);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnectCamera = (cameraId: string) => {
    // Detener el stream
    const stream = streamRefs.current[cameraId];
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      streamRefs.current[cameraId] = null;
    }

    // Actualizar estado
    setCamaras(prev => prev.map(c => 
      c.id === cameraId 
        ? { ...c, conectada: false, ultimaActualizacion: new Date().toISOString() }
        : c
    ));

    if (selectedCamera === cameraId) {
      setSelectedCamera(null);
    }

    const camera = camaras.find(c => c.id === cameraId);
    toast.info(`${camera?.nombre} desconectada`);
  };

  // ============================================
  // CLEANUP AL SALIR
  // ============================================

  useEffect(() => {
    return () => {
      // Detener todos los streams al desmontar
      Object.values(streamRefs.current).forEach(stream => {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
      });
    };
  }, []);

  // ============================================
  // RENDER
  // ============================================

  if (!envio) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Cargando...</p>
      </div>
    );
  }

  const camarasConectadas = camaras.filter(c => c.conectada).length;
  const camarasDesconectadas = camaras.length - camarasConectadas;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* ===== HEADER ===== */}
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/admin")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 size-4" />
          Volver a Envíos
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">👁️ Monitoreo de Cámaras</h1>
            <p className="text-gray-500">
              Envío: <span className="font-semibold text-gray-800">{envio.id}</span> | 
              Cliente: <span className="font-semibold text-gray-800">{envio.cliente}</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {envio.origen} → {envio.destino} | Conductor: {envio.conductor}
            </p>
          </div>

          {/* Estado general */}
          <div className="text-right">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{camarasConectadas}</p>
                <p className="text-xs text-gray-500">Conectadas</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-400">{camarasDesconectadas}</p>
                <p className="text-xs text-gray-500">Desconectadas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== GRID DE CÁMARAS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {camaras.map((camera) => (
          <div
            key={camera.id}
            className={`bg-white rounded-lg shadow-md overflow-hidden border-2 transition-all ${
              camera.conectada 
                ? "border-green-500 shadow-green-100" 
                : "border-gray-200"
            } ${
              selectedCamera === camera.id 
                ? "ring-2 ring-blue-500" 
                : ""
            }`}
          >
            {/* Video o placeholder */}
            <div className="relative aspect-video bg-gray-900">
              {camera.conectada ? (
                <>
                  <video
                    ref={el => videoRefs.current[camera.id] = el}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-green-500 text-white text-xs px-2 py-1 rounded">
                    <div className="size-2 bg-white rounded-full animate-pulse" />
                    EN VIVO
                  </div>
                  <div className="absolute top-2 right-2 text-white text-xs bg-black/50 px-2 py-1 rounded">
                    {new Date().toLocaleTimeString("es-HN")}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <VideoOff className="size-16 mb-3 opacity-30" />
                  <p className="text-sm font-semibold">CÁMARA DESCONECTADA</p>
                  <p className="text-xs mt-1 opacity-70">Click para conectar</p>
                </div>
              )}
            </div>

            {/* Información */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Camera className="size-4" />
                    {camera.nombre}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{camera.ubicacion}</p>
                </div>
                
                {/* Icono de estado */}
                {camera.conectada ? (
                  <Wifi className="size-5 text-green-500" />
                ) : (
                  <WifiOff className="size-5 text-gray-400" />
                )}
              </div>

              {/* Última actualización */}
              <p className="text-xs text-gray-400 mb-3">
                Actualizado: {new Date(camera.ultimaActualizacion).toLocaleString("es-HN", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </p>

              {/* Botón de acción */}
              <Button
                onClick={() => toggleCamera(camera.id)}
                disabled={isConnecting}
                className={`w-full ${
                  camera.conectada
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                {isConnecting ? (
                  <>Conectando...</>
                ) : camera.conectada ? (
                  <>
                    <EyeOff className="mr-2 size-4" />
                    Desconectar
                  </>
                ) : (
                  <>
                    <Eye className="mr-2 size-4" />
                    Conectar Cámara
                  </>
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== VISTA PRINCIPAL (Cámara Seleccionada) ===== */}
      {selectedCamera && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
            <h3 className="font-semibold">
              Vista Principal - {camaras.find(c => c.id === selectedCamera)?.nombre}
            </h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setSelectedCamera(null)}
              className="text-white hover:bg-gray-700"
            >
              Cerrar
            </Button>
          </div>
          <div className="relative aspect-video bg-gray-900">
            <video
              ref={el => videoRefs.current[`main-${selectedCamera}`] = el}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
              onLoadedMetadata={(e) => {
                const stream = streamRefs.current[selectedCamera];
                if (stream) {
                  (e.target as HTMLVideoElement).srcObject = stream;
                }
              }}
            />
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded">
              <div className="size-3 bg-white rounded-full animate-pulse" />
              <span className="font-semibold">EN VIVO</span>
            </div>
            <div className="absolute top-4 right-4 text-white bg-black/70 px-3 py-2 rounded">
              {new Date().toLocaleTimeString("es-HN")}
            </div>
            <div className="absolute bottom-4 left-4 text-white bg-black/70 px-3 py-2 rounded text-sm">
              📍 {envio.origen} → {envio.destino}
            </div>
          </div>
        </div>
      )}

      {/* ===== INFORMACIÓN ADICIONAL ===== */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="size-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 mb-1">Información del Sistema</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Las cámaras se conectan a la cámara web de tu dispositivo para demostración</li>
              <li>• En producción, esto se conectaría a cámaras GPS/dashcam reales del vehículo</li>
              <li>• El estado se actualiza en tiempo real</li>
              <li>• Click en cualquier cámara para ver en pantalla completa</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
