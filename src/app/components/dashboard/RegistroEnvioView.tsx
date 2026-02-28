/**
 * 🆕 REGISTRO FOTOGRÁFICO DE ENVÍOS
 * 
 * ¿Qué hace este componente?
 * - Muestra el registro de fotos de un envío específico
 * - Permite agregar nuevas fotos (cámara o archivo)
 * - Permite editar el título de cada foto
 * - Permite eliminar fotos
 * - Guarda todo en localStorage
 * 
 * Uso:
 * - Acceder desde la tabla de envíos
 * - Click en botón "Registro" (ícono de archivo)
 * - Cada envío tiene su propio registro independiente
 */

import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router";
import { Camera, Upload, X, Edit2, Trash2, ArrowLeft, Image as ImageIcon, Save } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { store, Envio, FotoRegistro } from "../../lib/store";
import { toast } from "sonner";

export default function RegistroEnvioView() {
  const { envioId } = useParams<{ envioId: string }>();
  const navigate = useNavigate();
  
  const [envio, setEnvio] = useState<Envio | null>(null);
  const [fotos, setFotos] = useState<FotoRegistro[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [captureMode, setCaptureMode] = useState<"camera" | "file">("file");
  const [newFotoTitulo, setNewFotoTitulo] = useState("");
  const [editingFotoId, setEditingFotoId] = useState<string | null>(null);
  const [editingTitulo, setEditingTitulo] = useState("");
  
  // Ref para el input de archivo y video
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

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
    loadFotos();
  }, [envioId, navigate]);

  // Cargar fotos del envío
  const loadFotos = () => {
    if (!envioId) return;
    const fotosData = store.getFotosRegistro(envioId);
    setFotos(fotosData);
  };

  // ============================================
  // FUNCIONES DE CÁMARA
  // ============================================

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" } // Usar cámara trasera en móviles
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch (error) {
      console.error("Error al acceder a la cámara:", error);
      toast.error("No se pudo acceder a la cámara. Usa 'Subir Archivo' en su lugar.");
      setCaptureMode("file");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    if (!context) return;

    // Configurar tamaño del canvas
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Dibujar el frame actual del video en el canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convertir a Base64
    const imageData = canvas.toDataURL("image/jpeg", 0.8);

    // Detener la cámara
    stopCamera();

    // Guardar la foto
    handleSaveFoto(imageData);
  };

  // ============================================
  // FUNCIONES DE ARCHIVO
  // ============================================

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Verificar que sea una imagen
    if (!file.type.startsWith("image/")) {
      toast.error("Por favor selecciona un archivo de imagen");
      return;
    }

    // Leer el archivo como Base64
    const reader = new FileReader();
    reader.onload = (event) => {
      const imageData = event.target?.result as string;
      handleSaveFoto(imageData);
    };
    reader.readAsDataURL(file);
  };

  // ============================================
  // GUARDAR FOTO
  // ============================================

  const handleSaveFoto = (imageData: string) => {
    if (!envioId) return;

    if (!newFotoTitulo.trim()) {
      toast.error("Por favor ingresa un título para la foto");
      return;
    }

    // Guardar en store
    store.addFotoRegistro({
      envioId,
      titulo: newFotoTitulo,
      imagen: imageData,
    });

    toast.success("Foto agregada exitosamente");
    
    // Recargar fotos
    loadFotos();
    
    // Cerrar modal y limpiar
    setIsDialogOpen(false);
    setNewFotoTitulo("");
    setCaptureMode("file");
  };

  // ============================================
  // EDITAR TÍTULO
  // ============================================

  const handleEditTitulo = (fotoId: string, currentTitulo: string) => {
    setEditingFotoId(fotoId);
    setEditingTitulo(currentTitulo);
  };

  const handleSaveTitulo = (fotoId: string) => {
    if (!editingTitulo.trim()) {
      toast.error("El título no puede estar vacío");
      return;
    }

    store.updateFotoTitulo(fotoId, editingTitulo);
    toast.success("Título actualizado");
    loadFotos();
    setEditingFotoId(null);
    setEditingTitulo("");
  };

  // ============================================
  // ELIMINAR FOTO
  // ============================================

  const handleDeleteFoto = (fotoId: string) => {
    if (confirm("¿Estás seguro de eliminar esta foto?")) {
      store.deleteFotoRegistro(fotoId);
      toast.success("Foto eliminada");
      loadFotos();
    }
  };

  // ============================================
  // ABRIR MODAL DE NUEVA FOTO
  // ============================================

  const handleOpenDialog = () => {
    setIsDialogOpen(true);
    setNewFotoTitulo("");
    setCaptureMode("file");
  };

  const handleCloseDialog = () => {
    stopCamera();
    setIsDialogOpen(false);
    setNewFotoTitulo("");
    setCaptureMode("file");
  };

  // ============================================
  // EFECTOS
  // ============================================

  // Iniciar cámara cuando se selecciona modo cámara
  useEffect(() => {
    if (captureMode === "camera" && isDialogOpen) {
      startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [captureMode, isDialogOpen]);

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
            <h1 className="text-3xl mb-2">📸 Registro Fotográfico</h1>
            <p className="text-gray-500">
              Envío: <span className="font-semibold text-gray-800">{envio.id}</span> | 
              Cliente: <span className="font-semibold text-gray-800">{envio.cliente}</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {envio.origen} → {envio.destino} | Conductor: {envio.conductor}
            </p>
          </div>

          <Button onClick={handleOpenDialog} className="bg-[#2196F3] hover:bg-[#1976D2]">
            <Camera className="mr-2 size-4" />
            Agregar Foto
          </Button>
        </div>
      </div>

      {/* ===== GALERÍA DE FOTOS ===== */}
      {fotos.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <ImageIcon className="mx-auto size-16 text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No hay fotos registradas
          </h3>
          <p className="text-gray-500 mb-6">
            Comienza agregando fotos del envío para documentar el proceso
          </p>
          <Button onClick={handleOpenDialog} className="bg-[#2196F3] hover:bg-[#1976D2]">
            <Camera className="mr-2 size-4" />
            Agregar Primera Foto
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fotos.map((foto) => (
            <div
              key={foto.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Imagen */}
              <div className="relative aspect-video bg-gray-100">
                <img
                  src={foto.imagen}
                  alt={foto.titulo}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Información */}
              <div className="p-4">
                {/* Título */}
                {editingFotoId === foto.id ? (
                  <div className="flex gap-2 mb-2">
                    <Input
                      value={editingTitulo}
                      onChange={(e) => setEditingTitulo(e.target.value)}
                      placeholder="Título de la foto"
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      onClick={() => handleSaveTitulo(foto.id)}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      <Save className="size-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingFotoId(null)}
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                ) : (
                  <h3 className="font-semibold text-gray-800 mb-2 truncate">
                    {foto.titulo}
                  </h3>
                )}

                {/* Fecha */}
                <p className="text-xs text-gray-500 mb-3">
                  {new Date(foto.fecha).toLocaleString("es-HN", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </p>

                {/* Acciones */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditTitulo(foto.id, foto.titulo)}
                    className="flex-1"
                  >
                    <Edit2 className="mr-1 size-3" />
                    Editar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteFoto(foto.id)}
                    className="text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== MODAL PARA AGREGAR FOTO ===== */}
      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Agregar Nueva Foto</DialogTitle>
            <DialogDescription>
              Toma una foto con la cámara o sube un archivo desde tu dispositivo
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Selector de modo */}
            <div className="flex gap-2">
              <Button
                variant={captureMode === "file" ? "default" : "outline"}
                onClick={() => setCaptureMode("file")}
                className="flex-1"
              >
                <Upload className="mr-2 size-4" />
                Subir Archivo
              </Button>
              <Button
                variant={captureMode === "camera" ? "default" : "outline"}
                onClick={() => setCaptureMode("camera")}
                className="flex-1"
              >
                <Camera className="mr-2 size-4" />
                Usar Cámara
              </Button>
            </div>

            {/* Campo de título */}
            <div>
              <Label htmlFor="titulo">Título de la foto *</Label>
              <Input
                id="titulo"
                value={newFotoTitulo}
                onChange={(e) => setNewFotoTitulo(e.target.value)}
                placeholder="Ej: Carga en bodega, Mercancía empacada, etc."
                className="mt-1"
              />
            </div>

            {/* Modo archivo */}
            {captureMode === "file" && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="mx-auto size-12 text-gray-400 mb-3" />
                <p className="text-gray-600 mb-4">
                  Click para seleccionar una imagen
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                >
                  Seleccionar Archivo
                </Button>
              </div>
            )}

            {/* Modo cámara */}
            {captureMode === "camera" && (
              <div>
                <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
                <canvas ref={canvasRef} className="hidden" />
                
                <Button
                  onClick={capturePhoto}
                  className="w-full mt-4 bg-[#2196F3] hover:bg-[#1976D2]"
                  disabled={!newFotoTitulo.trim()}
                >
                  <Camera className="mr-2 size-4" />
                  Capturar Foto
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
