import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, Calendar, TrendingUp, Package, DollarSign } from "lucide-react";
import { Button } from "../ui/button";

export default function ReportesView() {
  const enviosPorMes = [
    { mes: "Ene", envios: 145 },
    { mes: "Feb", envios: 167 },
    { mes: "Mar", envios: 189 },
    { mes: "Abr", envios: 198 },
    { mes: "May", envios: 212 },
    { mes: "Jun", envios: 234 },
  ];

  const ingresosPorMes = [
    { mes: "Ene", ingresos: 485000 },
    { mes: "Feb", ingresos: 512000 },
    { mes: "Mar", ingresos: 548000 },
    { mes: "Abr", ingresos: 592000 },
    { mes: "May", ingresos: 634000 },
    { mes: "Jun", ingresos: 678000 },
  ];

  const enviosPorEstado = [
    { estado: "Entregado", cantidad: 856, color: "#22c55e" },
    { estado: "En tránsito", cantidad: 234, color: "#3b82f6" },
    { estado: "Programado", cantidad: 145, color: "#f59e0b" },
    { estado: "Cancelado", cantidad: 32, color: "#ef4444" },
  ];

  const rutasPopulares = [
    { ruta: "CDMX-MTY", envios: 145 },
    { ruta: "GDL-TIJ", envios: 132 },
    { ruta: "MTY-CDMX", envios: 118 },
    { ruta: "PUE-CUN", envios: 98 },
    { ruta: "CDMX-GDL", envios: 87 },
  ];

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">Reportes y Estadísticas</h2>
          <p className="text-sm text-gray-500">Análisis detallado de Inversiones B/L</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Calendar className="size-4" />
            Filtrar Fecha
          </Button>
          <Button className="bg-[#2196F3] hover:bg-[#1976D2] text-white gap-2">
            <Download className="size-4" />
            Exportar PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Package className="size-8" />
            <TrendingUp className="size-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">1,267</h3>
          <p className="text-blue-100">Total Envíos (6 meses)</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="size-8" />
            <TrendingUp className="size-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">$3.4M</h3>
          <p className="text-green-100">Ingresos Totales</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Package className="size-8" />
            <TrendingUp className="size-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">97.5%</h3>
          <p className="text-purple-100">Tasa de Entrega</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Package className="size-8" />
            <TrendingUp className="size-5" />
          </div>
          <h3 className="text-3xl font-bold mb-1">234</h3>
          <p className="text-orange-100">Envíos Activos</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Envíos por Mes */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Envíos por Mes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={enviosPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="envios" fill="#2196F3" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ingresos por Mes */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Ingresos por Mes ($)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ingresosPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Envíos por Estado */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Distribución por Estado</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={enviosPorEstado}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.estado}: ${entry.cantidad}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="cantidad"
              >
                {enviosPorEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Rutas Populares */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Rutas Más Populares</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rutasPopulares} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="ruta" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="envios" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
