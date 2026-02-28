/**
 * VISTA DE ENVÍOS
 * 
 * ¿Qué hace esta vista?
 * - Muestra una tabla con todos los envíos registrados
 * - Permite crear nuevos envíos con un formulario
 * - Permite buscar envíos por ID, cliente, origen o destino
 * - Permite filtrar envíos por estado (Urgente, En tránsito, etc.)
 * - Permite eliminar envíos con confirmación
 * - Guarda automáticamente en localStorage
 * - 🆕 TRACKING EN TIEMPO REAL con mapa interactivo
 * 
 * Componentes principales:
 * 1. Botón "Nuevo Envío" - Abre un modal con formulario
 * 2. Barra de búsqueda - Filtra en tiempo real
 * 3. Selector de filtros - Filtra por estado
 * 4. Tabla de envíos - Muestra todos los datos
 * 5. Botones de acción - Ver tracking, editar, eliminar
 * 6. 🆕 Modal de tracking con mapa interactivo
 */

import { useState, useEffect } from "react";
import { Plus, Search, Filter, Eye, Edit, Trash2, MapPin, Calendar, User, Package, Navigation, FileText } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { store, Envio } from "../../lib/store";
import { toast } from "sonner";
import TrackingMap from "./TrackingMap";

export default function EnviosView() {
  // ============================================
  // ESTADOS (Variables que cambian)
  // ============================================
  
  const [searchTerm, setSearchTerm] = useState(""); // Texto de búsqueda
  const [filterStatus, setFilterStatus] = useState("all"); // Filtro de estado
  const [isDialogOpen, setIsDialogOpen] = useState(false); // Modal abierto/cerrado
  const [envios, setEnvios] = useState<Envio[]>([]); // Lista de envíos
  
  // 🆕 Estado para el tracking
  const [isTrackingOpen, setIsTrackingOpen] = useState(false); // Modal tracking abierto
  const [selectedEnvio, setSelectedEnvio] = useState<Envio | null>(null); // Envío seleccionado
  
  // Estado del formulario de nuevo envío
  const [formData, setFormData] = useState({
    cliente: "",
    origen: "",
    destino: "",
    fecha: "",
    conductor: "",
    peso: "",
    valor: "",
  });

  // ============================================
  // CARGAR DATOS AL INICIAR
  // ============================================
  
  useEffect(() => {
    // Esta función se ejecuta cuando se carga el componente
    loadEnvios();
  }, []);

  const loadEnvios = () => {
    // Obtener envíos del store (localStorage)
    const data = store.getEnvios();
    setEnvios(data);
  };

  // ============================================
  // FILTRADO DE ENVÍOS
  // ============================================
  
  const filteredEnvios = envios.filter((envio) => {
    // Buscar en múltiples campos
    const matchesSearch = 
      envio.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      envio.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      envio.origen.toLowerCase().includes(searchTerm.toLowerCase()) ||
      envio.destino.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filtrar por estado
    const matchesFilter = filterStatus === "all" || envio.status === filterStatus;
    
    // Debe cumplir ambas condiciones
    return matchesSearch && matchesFilter;
  });

  // ============================================
  // CREAR NUEVO ENVÍO
  // ============================================
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevenir recarga de página
    
    // Determinar el color del estado según el status
    const statusColor = "bg-blue-500"; // Por defecto: Programado
    
    // Crear el nuevo envío
    const newEnvio = store.addEnvio({
      cliente: formData.cliente,
      origen: formData.origen,
      destino: formData.destino,
      fecha: formData.fecha,
      conductor: formData.conductor,
      status: "Programado",
      statusColor: statusColor,
      peso: formData.peso,
      valor: formData.valor,
    });
    
    // Actualizar la lista de envíos
    loadEnvios();
    
    // Cerrar el modal
    setIsDialogOpen(false);
    
    // Limpiar el formulario
    setFormData({
      cliente: "",
      origen: "",
      destino: "",
      fecha: "",
      conductor: "",
      peso: "",
      valor: "",
    });
    
    // Mostrar notificación de éxito
    toast.success("Envío creado exitosamente", {
      description: `Se ha creado el envío ${newEnvio.id}`,
    });
  };

  // ============================================
  // ELIMINAR ENVÍO
  // ============================================
  
  const handleDelete = (id: string) => {
    // Confirmar antes de eliminar
    if (confirm("¿Está seguro de eliminar este envío?")) {
      store.deleteEnvio(id);
      loadEnvios(); // Recargar lista
      
      toast.success("Envío eliminado", {
        description: `El envío ${id} ha sido eliminado`,
      });
    }
  };

  // ============================================
  // CAMBIAR ESTADO DE ENVÍO
  // ============================================
  
  const handleStatusChange = (id: string, newStatus: Envio["status"]) => {
    // Determinar color según el estado
    const statusColors: Record<string, string> = {
      "Urgente": "bg-red-500",
      "En tránsito": "bg-green-500",
      "Programado": "bg-blue-500",
      "Entregado": "bg-gray-500",
    };
    
    store.updateEnvio(id, {
      status: newStatus,
      statusColor: statusColors[newStatus],
    });
    
    loadEnvios();
    
    toast.success("Estado actualizado", {
      description: `El envío ${id} ahora está: ${newStatus}`,
    });
  };

  // ============================================
  // RENDERIZADO (HTML)
  // ============================================

  return (
    <div className="p-8">
      {/* ===== ENCABEZADO ===== */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Gestión de Envíos</h2>
          <p className="text-sm text-gray-500">Administra todos los envíos de Inversiones B/L</p>
        </div>
        
        {/* Botón para abrir modal de nuevo envío */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
              <Plus className="size-4 mr-2" />
              Nuevo Envío
            </Button>
          </DialogTrigger>
          
          {/* Modal con formulario */}
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Envío</DialogTitle>
              <DialogDescription>
                Complete los datos del nuevo envío para Inversiones B/L
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Primera fila: Cliente y Conductor */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cliente">Cliente *</Label>
                  <Input
                    id="cliente"
                    placeholder="Nombre del cliente"
                    value={formData.cliente}
                    onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="conductor">Conductor *</Label>
                  <Select
                    value={formData.conductor}
                    onValueChange={(value) => setFormData({ ...formData, conductor: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar conductor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Juan Pérez">Juan Pérez</SelectItem>
                      <SelectItem value="María González">María González</SelectItem>
                      <SelectItem value="Carlos Ramírez">Carlos Ramírez</SelectItem>
                      <SelectItem value="Luis Hernández">Luis Hernández</SelectItem>
                      <SelectItem value="Ana López">Ana López</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Segunda fila: Origen y Destino */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="origen">Origen *</Label>
                  <Input
                    id="origen"
                    placeholder="Ciudad de origen"
                    value={formData.origen}
                    onChange={(e) => setFormData({ ...formData, origen: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destino">Destino *</Label>
                  <Input
                    id="destino"
                    placeholder="Ciudad de destino"
                    value={formData.destino}
                    onChange={(e) => setFormData({ ...formData, destino: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Tercera fila: Fecha, Peso y Valor */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fecha">Fecha y Hora *</Label>
                  <Input
                    id="fecha"
                    type="datetime-local"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="peso">Peso *</Label>
                  <Input
                    id="peso"
                    placeholder="2,500 kg"
                    value={formData.peso}
                    onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="valor">Valor *</Label>
                  <Input
                    id="valor"
                    placeholder="$8,500"
                    value={formData.valor}
                    onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Botones del formulario */}
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="bg-[#2196F3] hover:bg-[#1976D2]">
                  Crear Envío
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* ===== FILTROS ===== */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Barra de búsqueda */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Buscar por ID, cliente, origen o destino..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {/* Selector de filtro por estado */}
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-[200px]">
              <Filter className="size-4 mr-2" />
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="Urgente">Urgente</SelectItem>
              <SelectItem value="En tránsito">En tránsito</SelectItem>
              <SelectItem value="Programado">Programado</SelectItem>
              <SelectItem value="Entregado">Entregado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ===== TABLA DE ENVÍOS ===== */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID Envío
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ruta
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conductor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Detalles
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEnvios.map((envio) => (
                <tr key={envio.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Package className="size-4 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{envio.id}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{envio.cliente}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="size-4 mr-1" />
                      {envio.origen} → {envio.destino}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="size-4 mr-1" />
                      {new Date(envio.fecha).toLocaleString('es-MX', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <User className="size-4 mr-1" />
                      {envio.conductor}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-gray-500">
                      <div>{envio.peso}</div>
                      <div className="text-green-600">{envio.valor}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {/* Click en el badge para cambiar estado */}
                    <Select
                      value={envio.status}
                      onValueChange={(value) => handleStatusChange(envio.id, value as Envio["status"])}
                    >
                      <SelectTrigger className="w-[130px] h-7 text-xs border-0 shadow-none p-0">
                        <span className={`${envio.statusColor} text-white px-3 py-1 rounded-full font-medium`}>
                          {envio.status}
                        </span>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Urgente">Urgente</SelectItem>
                        <SelectItem value="En tránsito">En tránsito</SelectItem>
                        <SelectItem value="Programado">Programado</SelectItem>
                        <SelectItem value="Entregado">Entregado</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      {/* 🆕 Botón de Monitoreo de Cámaras */}
                      <button 
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Monitoreo de cámaras"
                        onClick={() => window.location.href = `/admin/envio/${envio.id}/camaras`}
                      >
                        <Eye className="size-4" />
                      </button>
                      
                      {/* Botón de Registro Fotográfico */}
                      <button 
                        className="text-purple-600 hover:text-purple-900"
                        title="Registro fotográfico"
                        onClick={() => window.location.href = `/admin/envio/${envio.id}/registro`}
                      >
                        <FileText className="size-4" />
                      </button>
                      
                      {/* Botón de Tracking */}
                      <button 
                        className="text-blue-600 hover:text-blue-900"
                        title="Ver tracking"
                        onClick={() => {
                          setSelectedEnvio(envio);
                          setIsTrackingOpen(true);
                        }}
                      >
                        <Navigation className="size-4" />
                      </button>
                      
                      {/* Botón de Editar */}
                      <button 
                        className="text-green-600 hover:text-green-900"
                        title="Editar"
                      >
                        <Edit className="size-4" />
                      </button>
                      
                      {/* Botón de Eliminar */}
                      <button
                        onClick={() => handleDelete(envio.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Eliminar"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== CONTADOR DE RESULTADOS ===== */}
      <div className="mt-4 text-sm text-gray-500">
        Mostrando {filteredEnvios.length} de {envios.length} envíos
      </div>

      {/* ===== MODAL DE TRACKING ===== */}
      <Dialog open={isTrackingOpen} onOpenChange={setIsTrackingOpen}>
        <DialogContent className="max-w-6xl h-[90vh] p-0">
          {selectedEnvio && (
            <div className="h-full flex flex-col">
              <TrackingMap envio={selectedEnvio} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}