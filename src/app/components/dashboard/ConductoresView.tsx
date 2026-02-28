import { useState } from "react";
import { Plus, Search, Edit, Trash2, Phone, TruckIcon, Star, Save, X } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "sonner";

export default function ConductoresView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingConductor, setEditingConductor] = useState<any>(null);
  
  const [conductores, setConductores] = useState([
    {
      id: "DRV-001",
      nombre: "Juan Pérez",
      telefono: "555-0001",
      licencia: "A-123456",
      vehiculo: "FLT-001",
      experiencia: "8 años",
      enviosCompletados: 234,
      calificacion: 4.8,
      status: "Disponible",
      statusColor: "bg-green-500",
    },
    {
      id: "DRV-002",
      nombre: "María González",
      telefono: "555-0002",
      licencia: "B-789012",
      vehiculo: "FLT-002",
      experiencia: "5 años",
      enviosCompletados: 187,
      calificacion: 4.9,
      status: "En ruta",
      statusColor: "bg-blue-500",
    },
    {
      id: "DRV-003",
      nombre: "Carlos Ramírez",
      telefono: "555-0003",
      licencia: "C-345678",
      vehiculo: "FLT-004",
      experiencia: "12 años",
      enviosCompletados: 456,
      calificacion: 5.0,
      status: "Disponible",
      statusColor: "bg-green-500",
    },
    {
      id: "DRV-004",
      nombre: "Luis Hernández",
      telefono: "555-0004",
      licencia: "D-901234",
      vehiculo: "FLT-005",
      experiencia: "6 años",
      enviosCompletados: 198,
      calificacion: 4.7,
      status: "Disponible",
      statusColor: "bg-green-500",
    },
    {
      id: "DRV-005",
      nombre: "Ana López",
      telefono: "555-0005",
      licencia: "E-567890",
      vehiculo: "-",
      experiencia: "3 años",
      enviosCompletados: 89,
      calificacion: 4.6,
      status: "Descanso",
      statusColor: "bg-orange-500",
    },
  ]);

  const filteredConductores = conductores.filter((conductor) =>
    conductor.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conductor.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conductor.licencia.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    const conductor = conductores.find(c => c.id === id);
    if (confirm(`¿Está seguro de eliminar al conductor ${conductor?.nombre}?`)) {
      setConductores(conductores.filter((conductor) => conductor.id !== id));
      toast.success(`Conductor ${conductor?.nombre} eliminado exitosamente`);
    }
  };

  const handleEdit = (conductor: any) => {
    setEditingConductor(conductor);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingConductor) {
      const updatedConductores = conductores.map((conductor) =>
        conductor.id === editingConductor.id ? editingConductor : conductor
      );
      setConductores(updatedConductores);
      setIsEditDialogOpen(false);
      toast.success("Conductor actualizado exitosamente");
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Gestión de Conductores</h2>
          <p className="text-sm text-gray-500">Administra los conductores de Inversiones B/L</p>
        </div>
        <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
          <Plus className="size-4 mr-2" />
          Nuevo Conductor
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-sm text-gray-500 mb-2">Total Conductores</h4>
          <p className="text-3xl font-bold text-gray-800">{conductores.length}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-sm text-gray-500 mb-2">Disponibles</h4>
          <p className="text-3xl font-bold text-green-600">
            {conductores.filter(c => c.status === "Disponible").length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-sm text-gray-500 mb-2">En Ruta</h4>
          <p className="text-3xl font-bold text-blue-600">
            {conductores.filter(c => c.status === "En ruta").length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h4 className="text-sm text-gray-500 mb-2">Calificación Promedio</h4>
          <p className="text-3xl font-bold text-yellow-600">4.8</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            placeholder="Buscar conductores por nombre o licencia..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredConductores.map((conductor) => (
          <div key={conductor.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="size-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-blue-600">
                    {conductor.nombre.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{conductor.nombre}</h3>
                  <span className="text-xs text-gray-500">{conductor.id}</span>
                </div>
              </div>
              <span className={`${conductor.statusColor} text-white text-xs px-2 py-1 rounded-full`}>
                {conductor.status}
              </span>
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Licencia:</span>
                <span className="font-medium text-gray-800">{conductor.licencia}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Teléfono:</span>
                <span className="font-medium text-gray-800">{conductor.telefono}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Vehículo:</span>
                <span className="font-medium text-gray-800">{conductor.vehiculo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Experiencia:</span>
                <span className="font-medium text-gray-800">{conductor.experiencia}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">Envíos completados:</span>
                <span className="font-bold text-gray-800">{conductor.enviosCompletados}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Calificación:</span>
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-gray-800">{conductor.calificacion}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <Button variant="outline" className="flex-1" size="sm" onClick={() => handleEdit(conductor)}>
                <Edit className="size-4 mr-1" />
                Editar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDelete(conductor.id)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Editar Conductor</DialogTitle>
            <DialogDescription>
              Actualiza la información del conductor.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="nombre">Nombre</Label>
              <Input
                id="nombre"
                value={editingConductor?.nombre || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, nombre: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="telefono">Teléfono</Label>
              <Input
                id="telefono"
                value={editingConductor?.telefono || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, telefono: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="licencia">Licencia</Label>
              <Input
                id="licencia"
                value={editingConductor?.licencia || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, licencia: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="vehiculo">Vehículo</Label>
              <Input
                id="vehiculo"
                value={editingConductor?.vehiculo || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, vehiculo: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="experiencia">Experiencia</Label>
              <Input
                id="experiencia"
                value={editingConductor?.experiencia || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, experiencia: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="enviosCompletados">Envíos Completados</Label>
              <Input
                id="enviosCompletados"
                value={editingConductor?.enviosCompletados || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, enviosCompletados: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="calificacion">Calificación</Label>
              <Input
                id="calificacion"
                value={editingConductor?.calificacion || ""}
                onChange={(e) => setEditingConductor({ ...editingConductor, calificacion: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="status">Status</Label>
              <Select
                value={editingConductor?.status || ""}
                onValueChange={(value) => setEditingConductor({ ...editingConductor, status: value })}
              >
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Disponible">Disponible</SelectItem>
                  <SelectItem value="En ruta">En ruta</SelectItem>
                  <SelectItem value="Descanso">Descanso</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center justify-end gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Cancelar
            </Button>
            <Button size="sm" onClick={handleSaveEdit}>
              Guardar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}