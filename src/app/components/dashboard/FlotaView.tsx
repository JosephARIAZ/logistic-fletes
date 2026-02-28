/**
 * VISTA DE FLOTA
 * 
 * ¿Qué hace?
 * - Muestra todos los vehículos de la empresa
 * - Estadísticas: Disponibles, En ruta, En mantenimiento, Total
 * - Crear nuevos vehículos
 * - Buscar y filtrar vehículos
 * - Eliminar vehículos
 * - Persistencia con localStorage
 */

import { useState, useEffect } from "react";
import { Plus, Search, Filter, Eye, Edit, Trash2, TruckIcon, AlertCircle } from "lucide-react";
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
import { store, Vehiculo } from "../../lib/store";
import { toast } from "sonner";

export default function FlotaView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  
  const [formData, setFormData] = useState({
    marca: "",
    modelo: "",
    placas: "",
    año: "",
    capacidad: "",
  });

  // Cargar vehículos al iniciar
  useEffect(() => {
    loadVehiculos();
  }, []);

  const loadVehiculos = () => {
    const data = store.getVehiculos();
    setVehiculos(data);
  };

  // Filtrar vehículos
  const filteredVehiculos = vehiculos.filter((vehiculo) => {
    const matchesSearch = 
      vehiculo.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehiculo.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehiculo.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehiculo.placas.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || vehiculo.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  // Crear nuevo vehículo
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newVehiculo = store.addVehiculo({
      marca: formData.marca,
      modelo: formData.modelo,
      placas: formData.placas,
      año: formData.año,
      capacidad: formData.capacidad,
      status: "Disponible",
      statusColor: "bg-green-500",
      conductor: "-",
      kilometraje: "0 km",
    });
    
    loadVehiculos();
    setIsDialogOpen(false);
    setFormData({
      marca: "",
      modelo: "",
      placas: "",
      año: "",
      capacidad: "",
    });
    
    toast.success("Vehículo agregado exitosamente", {
      description: `Se ha agregado el vehículo ${newVehiculo.id} a la flota`,
    });
  };

  // Eliminar vehículo
  const handleDelete = (id: string) => {
    if (confirm("¿Está seguro de eliminar este vehículo de la flota?")) {
      store.deleteVehiculo(id);
      loadVehiculos();
      
      toast.success("Vehículo eliminado", {
        description: `El vehículo ${id} ha sido eliminado de la flota`,
      });
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Gestión de Flota</h2>
          <p className="text-sm text-gray-500">Administra todos los vehículos de Inversiones B/L</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
              <Plus className="size-4 mr-2" />
              Agregar Vehículo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Agregar Nuevo Vehículo</DialogTitle>
              <DialogDescription>
                Complete los datos del nuevo vehículo para la flota
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marca">Marca *</Label>
                  <Input
                    id="marca"
                    placeholder="Freightliner"
                    value={formData.marca}
                    onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="modelo">Modelo *</Label>
                  <Input
                    id="modelo"
                    placeholder="Cascadia"
                    value={formData.modelo}
                    onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="placas">Placas *</Label>
                  <Input
                    id="placas"
                    placeholder="ABC-123-D"
                    value={formData.placas}
                    onChange={(e) => setFormData({ ...formData, placas: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="año">Año *</Label>
                  <Input
                    id="año"
                    placeholder="2023"
                    value={formData.año}
                    onChange={(e) => setFormData({ ...formData, año: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacidad">Capacidad *</Label>
                  <Input
                    id="capacidad"
                    placeholder="20 Ton"
                    value={formData.capacidad}
                    onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" className="bg-[#2196F3] hover:bg-[#1976D2]">
                  Agregar Vehículo
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <TruckIcon className="size-8 text-green-500" />
            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">Activos</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{vehiculos.filter(v => v.status === "Disponible").length}</h3>
          <p className="text-sm text-gray-500">Disponibles</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <TruckIcon className="size-8 text-blue-500" />
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">En ruta</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{vehiculos.filter(v => v.status === "En ruta").length}</h3>
          <p className="text-sm text-gray-500">En circulación</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="size-8 text-orange-500" />
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">Servicio</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{vehiculos.filter(v => v.status === "Mantenimiento").length}</h3>
          <p className="text-sm text-gray-500">En mantenimiento</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <TruckIcon className="size-8 text-gray-500" />
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Total</span>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{vehiculos.length}</h3>
          <p className="text-sm text-gray-500">Vehículos totales</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
            <Input
              placeholder="Buscar por ID, marca, modelo o placas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full md:w-[200px]">
              <Filter className="size-4 mr-2" />
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="Disponible">Disponible</SelectItem>
              <SelectItem value="En ruta">En ruta</SelectItem>
              <SelectItem value="Mantenimiento">Mantenimiento</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vehículo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Placas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Año
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacidad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Conductor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kilometraje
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
              {filteredVehiculos.map((vehiculo) => (
                <tr key={vehiculo.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{vehiculo.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <TruckIcon className="size-5 text-gray-400 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vehiculo.marca}</div>
                        <div className="text-sm text-gray-500">{vehiculo.modelo}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{vehiculo.placas}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{vehiculo.año}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{vehiculo.capacidad}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">{vehiculo.conductor}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-600">{vehiculo.kilometraje}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`${vehiculo.statusColor} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                      {vehiculo.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-900" title="Ver detalles">
                        <Eye className="size-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900" title="Editar">
                        <Edit className="size-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(vehiculo.id)}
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

      {/* Results count */}
      <div className="mt-4 text-sm text-gray-500">
        Mostrando {filteredVehiculos.length} de {vehiculos.length} vehículos
      </div>
    </div>
  );
}
