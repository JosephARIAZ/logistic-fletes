import { useState } from "react";
import { Plus, Search, Edit, Trash2, Phone, Mail, MapPin, Package } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function ClientesView() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const [clientes, setClientes] = useState([
    {
      id: "CLI-001",
      nombre: "Distribuidora del Norte S.A.",
      contacto: "Roberto Martínez",
      telefono: "555-1234",
      email: "contacto@delnorte.com",
      ciudad: "Monterrey",
      envios: 45,
      totalGastado: "$385,200",
    },
    {
      id: "CLI-002",
      nombre: "Comercial Express Ltda.",
      contacto: "Ana García",
      telefono: "555-5678",
      email: "info@comercialexpress.com",
      ciudad: "Guadalajara",
      envios: 32,
      totalGastado: "$198,400",
    },
    {
      id: "CLI-003",
      nombre: "Almacenes Centrales",
      contacto: "Luis Fernández",
      telefono: "555-9012",
      email: "logistica@almacenes.com",
      ciudad: "CDMX",
      envios: 67,
      totalGastado: "$542,100",
    },
    {
      id: "CLI-004",
      nombre: "Logística Peninsular",
      contacto: "María López",
      telefono: "555-3456",
      email: "ventas@logpen.com",
      ciudad: "Mérida",
      envios: 28,
      totalGastado: "$176,800",
    },
    {
      id: "CLI-005",
      nombre: "Transportes del Bajío",
      contacto: "Carlos Ramírez",
      telefono: "555-7890",
      email: "info@transbajio.com",
      ciudad: "León",
      envios: 54,
      totalGastado: "$412,500",
    },
  ]);

  const filteredClientes = clientes.filter((cliente) =>
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.contacto.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.ciudad.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("¿Está seguro de eliminar este cliente?")) {
      setClientes(clientes.filter((cliente) => cliente.id !== id));
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Gestión de Clientes</h2>
          <p className="text-sm text-gray-500">Administra los clientes de Inversiones B/L</p>
        </div>
        <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
          <Plus className="size-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Total Clientes</span>
            <div className="bg-blue-50 p-2 rounded-lg">
              <Package className="size-5 text-blue-500" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">{clientes.length}</h3>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Envíos Totales</span>
            <div className="bg-green-50 p-2 rounded-lg">
              <Package className="size-5 text-green-500" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">
            {clientes.reduce((sum, c) => sum + c.envios, 0)}
          </h3>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Ingresos Totales</span>
            <div className="bg-emerald-50 p-2 rounded-lg">
              <Package className="size-5 text-emerald-500" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-800">$1,715,000</h3>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            placeholder="Buscar clientes por nombre, contacto o ciudad..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClientes.map((cliente) => (
          <div key={cliente.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 mb-1">{cliente.nombre}</h3>
                <span className="text-xs text-gray-500">{cliente.id}</span>
              </div>
              <div className="flex gap-2">
                <button className="text-green-600 hover:text-green-900">
                  <Edit className="size-4" />
                </button>
                <button
                  onClick={() => handleDelete(cliente.id)}
                  className="text-red-600 hover:text-red-900"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="size-4" />
                <span>{cliente.telefono}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="size-4" />
                <span className="truncate">{cliente.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="size-4" />
                <span>{cliente.ciudad}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Contacto:</span>
                <span className="font-medium text-gray-800">{cliente.contacto}</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Envíos:</span>
                <span className="font-medium text-gray-800">{cliente.envios}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total gastado:</span>
                <span className="font-bold text-green-600">{cliente.totalGastado}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
