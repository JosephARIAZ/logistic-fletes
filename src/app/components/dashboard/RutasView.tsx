import { useState } from "react";
import { Plus, Search, MapPin, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function RutasView() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const rutas = [
    {
      id: "RT-001",
      origen: "Tegucigalpa",
      destino: "San Pedro Sula",
      distancia: "240 km",
      tiempoEstimado: "3.5 hrs",
      enviosMes: 145,
      tarifa: "L4,500",
      popularidad: 95,
    },
    {
      id: "RT-002",
      origen: "San Pedro Sula",
      destino: "Puerto Cortés",
      distancia: "58 km",
      tiempoEstimado: "1 hr",
      enviosMes: 168,
      tarifa: "L2,200",
      popularidad: 98,
    },
    {
      id: "RT-003",
      origen: "Tegucigalpa",
      destino: "La Ceiba",
      distancia: "198 km",
      tiempoEstimado: "3 hrs",
      enviosMes: 76,
      tarifa: "L3,800",
      popularidad: 65,
    },
    {
      id: "RT-004",
      origen: "Tegucigalpa",
      destino: "Choluteca",
      distancia: "132 km",
      tiempoEstimado: "2 hrs",
      enviosMes: 112,
      tarifa: "L3,200",
      popularidad: 85,
    },
    {
      id: "RT-005",
      origen: "Tegucigalpa",
      destino: "Comayagua",
      distancia: "82 km",
      tiempoEstimado: "1.5 hrs",
      enviosMes: 132,
      tarifa: "L2,500",
      popularidad: 90,
    },
    {
      id: "RT-006",
      origen: "La Ceiba",
      destino: "Tela",
      distancia: "92 km",
      tiempoEstimado: "1.5 hrs",
      enviosMes: 58,
      tarifa: "L2,800",
      popularidad: 72,
    },
    {
      id: "RT-007",
      origen: "San Pedro Sula",
      destino: "La Ceiba",
      distancia: "195 km",
      tiempoEstimado: "3 hrs",
      enviosMes: 94,
      tarifa: "L3,600",
      popularidad: 80,
    },
    {
      id: "RT-008",
      origen: "Tegucigalpa",
      destino: "Danlí",
      distancia: "92 km",
      tiempoEstimado: "1.5 hrs",
      enviosMes: 67,
      tarifa: "L2,600",
      popularidad: 75,
    },
  ];

  const filteredRutas = rutas.filter((ruta) =>
    ruta.origen.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ruta.destino.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ruta.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Rutas Disponibles</h2>
          <p className="text-sm text-gray-500">Gestiona las rutas de envío de Inversiones B/L</p>
        </div>
        <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
          <Plus className="size-4 mr-2" />
          Nueva Ruta
        </Button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
          <Input
            placeholder="Buscar rutas por origen o destino..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRutas.map((ruta) => (
          <div key={ruta.id} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <MapPin className="size-6 text-blue-500" />
              </div>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {ruta.id}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {ruta.origen} → {ruta.destino}
            </h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Distancia:</span>
                <span className="font-medium text-gray-800">{ruta.distancia}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tiempo estimado:</span>
                <span className="font-medium text-gray-800">{ruta.tiempoEstimado}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Envíos este mes:</span>
                <span className="font-medium text-gray-800">{ruta.enviosMes}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tarifa:</span>
                <span className="font-bold text-green-600">{ruta.tarifa}</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Popularidad</span>
                <span>{ruta.popularidad}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500"
                  style={{ width: `${ruta.popularidad}%` }}
                ></div>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              Ver Detalles
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}