import { useState } from "react";
import { Plus, Edit, Trash2, DollarSign } from "lucide-react";
import { Button } from "../ui/button";

export default function TarifasView() {
  const [tarifas, setTarifas] = useState([
    {
      id: "TAR-001",
      nombre: "Tarifa Estándar",
      descripcion: "Envíos regulares sin urgencia",
      precioBase: "$50",
      precioPorKm: "$8",
      precioPorKg: "$2.5",
      tiempoEntrega: "2-3 días",
      color: "bg-blue-500",
    },
    {
      id: "TAR-002",
      nombre: "Tarifa Express",
      descripcion: "Entrega rápida en 24 horas",
      precioBase: "$100",
      precioPorKm: "$12",
      precioPorKg: "$4",
      tiempoEntrega: "24 horas",
      color: "bg-orange-500",
    },
    {
      id: "TAR-003",
      nombre: "Tarifa Premium",
      descripcion: "Servicio prioritario con seguro incluido",
      precioBase: "$150",
      precioPorKm: "$15",
      precioPorKg: "$5",
      tiempoEntrega: "12 horas",
      color: "bg-purple-500",
    },
    {
      id: "TAR-004",
      nombre: "Tarifa Económica",
      descripcion: "Opción más accesible para envíos no urgentes",
      precioBase: "$30",
      precioPorKm: "$6",
      precioPorKg: "$1.5",
      tiempoEntrega: "5-7 días",
      color: "bg-green-500",
    },
  ]);

  const handleDelete = (id: string) => {
    if (confirm("¿Está seguro de eliminar esta tarifa?")) {
      setTarifas(tarifas.filter((tarifa) => tarifa.id !== id));
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Gestión de Tarifas</h2>
          <p className="text-sm text-gray-500">Administra las tarifas de envío de Inversiones B/L</p>
        </div>
        <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white">
          <Plus className="size-4 mr-2" />
          Nueva Tarifa
        </Button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tarifas.map((tarifa) => (
          <div key={tarifa.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className={`${tarifa.color} p-4`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-3 rounded-lg">
                    <DollarSign className="size-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{tarifa.nombre}</h3>
                    <p className="text-sm text-white/90">{tarifa.id}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors">
                    <Edit className="size-4 text-white" />
                  </button>
                  <button
                    onClick={() => handleDelete(tarifa.id)}
                    className="p-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                  >
                    <Trash2 className="size-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">{tarifa.descripcion}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Precio Base</p>
                  <p className="text-2xl font-bold text-gray-800">{tarifa.precioBase}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Por Kilómetro</p>
                  <p className="text-2xl font-bold text-gray-800">{tarifa.precioPorKm}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Precio por kg:</span>
                  <span className="font-bold text-gray-800">{tarifa.precioPorKg}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Tiempo de entrega:</span>
                  <span className="font-bold text-gray-800">{tarifa.tiempoEntrega}</span>
                </div>
              </div>

              <Button className="w-full mt-6" variant="outline">
                Ver Detalles Completos
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Calculadora de Tarifas */}
      <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Calculadora de Tarifas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Distancia (km)</label>
            <input
              type="number"
              placeholder="100"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Peso (kg)</label>
            <input
              type="number"
              placeholder="500"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Tipo de Tarifa</label>
            <select className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Estándar</option>
              <option>Express</option>
              <option>Premium</option>
              <option>Económica</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button className="w-full bg-[#2196F3] hover:bg-[#1976D2]">
              Calcular
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
