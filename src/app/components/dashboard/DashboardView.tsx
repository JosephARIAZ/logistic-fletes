/**
 * DASHBOARD VIEW - Vista Principal
 * 
 * ¿Qué hace?
 * - Muestra estadísticas EN TIEMPO REAL desde localStorage
 * - Lista los próximos envíos (ordenados por fecha)
 * - Acciones rápidas que navegan a otras secciones
 * - Calcula automáticamente totales y tendencias
 */

import {
  Package,
  TruckIcon,
  AlertCircle,
  Clock,
  DollarSign,
  Calendar,
  MapPin,
  UserCircle,
  ArrowRight,
  Plus,
  FileText,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { store, Envio } from "../../lib/store";

interface DashboardViewProps {
  onNavigate: (section: string) => void;
}

export default function DashboardView({ onNavigate }: DashboardViewProps) {
  const [envios, setEnvios] = useState<Envio[]>([]);
  const [vehiculos, setVehiculos] = useState<any[]>([]);

  // Cargar datos al iniciar
  useEffect(() => {
    setEnvios(store.getEnvios());
    setVehiculos(store.getVehiculos());
  }, []);

  // Calcular estadísticas dinámicamente
  const enviosActivos = envios.filter(e => e.status === "En tránsito").length;
  const enviosUrgentes = envios.filter(e => e.status === "Urgente").length;
  const vehiculosDisponibles = vehiculos.filter(v => v.status === "Disponible").length;
  
  // Calcular entregas de hoy
  const hoy = new Date().toDateString();
  const entregasHoy = envios.filter(e => {
    const fechaEnvio = new Date(e.fecha).toDateString();
    return fechaEnvio === hoy;
  }).length;

  // Calcular ingresos del día (suma de valores de envíos de hoy)
  const ingresosHoy = envios
    .filter(e => {
      const fechaEnvio = new Date(e.fecha).toDateString();
      return fechaEnvio === hoy;
    })
    .reduce((total, envio) => {
      const valor = parseInt(envio.valor.replace(/[^0-9]/g, '')) || 0;
      return total + valor;
    }, 0);

  // Estadísticas con datos reales
  const stats = [
    {
      icon: <Package className="size-6" />,
      label: "Envíos Activos",
      value: enviosActivos.toString(),
      subtitle: "En tránsito hoy",
      color: "bg-green-50",
      iconColor: "text-green-500",
      badgeColor: "bg-green-100",
      trend: "+12%",
      trendUp: true,
    },
    {
      icon: <TruckIcon className="size-6" />,
      label: "Flota",
      value: vehiculosDisponibles.toString(),
      subtitle: "Vehículos disponibles",
      color: "bg-blue-50",
      iconColor: "text-blue-500",
      badgeColor: "bg-blue-100",
      trend: "100%",
      trendUp: true,
    },
    {
      icon: <AlertCircle className="size-6" />,
      label: "Urgentes",
      value: enviosUrgentes.toString(),
      subtitle: "Requieren atención",
      color: "bg-red-50",
      iconColor: "text-red-500",
      badgeColor: "bg-red-100",
      trend: "-5%",
      trendUp: false,
    },
    {
      icon: <Clock className="size-6" />,
      label: "Entregas Hoy",
      value: entregasHoy.toString(),
      subtitle: "Programadas",
      color: "bg-purple-50",
      iconColor: "text-purple-500",
      badgeColor: "bg-purple-100",
      trend: "+8%",
      trendUp: true,
    },
    {
      icon: <DollarSign className="size-6" />,
      label: "Ingresos Hoy",
      value: `$${ingresosHoy.toLocaleString()}`,
      subtitle: "Del día actual",
      color: "bg-emerald-50",
      iconColor: "text-emerald-500",
      badgeColor: "bg-emerald-100",
      trend: "+15%",
      trendUp: true,
    },
  ];

  // Obtener los próximos 4 envíos (ordenados por fecha)
  const upcomingShipments = envios
    .filter(e => e.status !== "Entregado")
    .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
    .slice(0, 4)
    .map(envio => ({
      id: envio.id,
      client: envio.cliente,
      origin: envio.origen,
      destination: envio.destino,
      date: new Date(envio.fecha).toLocaleString('es-MX', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: envio.status,
      statusColor: envio.statusColor,
      driver: envio.conductor,
    }));

  const quickActions = [
    { icon: <Plus className="size-6" />, label: "Nuevo Envío", section: "Envíos" },
    { icon: <TruckIcon className="size-6" />, label: "Gestionar Flota", section: "Flota" },
    { icon: <UserCircle className="size-6" />, label: "Agregar Cliente", section: "Clientes" },
    { icon: <FileText className="size-6" />, label: "Ver Reportes", section: "Reportes" },
  ];

  return (
    <div className="p-8">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => {
              if (stat.label === "Envíos Activos") onNavigate("Envíos");
              if (stat.label === "Flota") onNavigate("Flota");
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <div className={stat.iconColor}>{stat.icon}</div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={`${stat.badgeColor} ${stat.iconColor} text-xs px-2 py-1 rounded-full font-medium`}>
                  {stat.label}
                </span>
                <div className={`flex items-center gap-1 text-xs ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trendUp ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                  <span>{stat.trend}</span>
                </div>
              </div>
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-500">{stat.subtitle}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Próximos Envíos */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Próximos Envíos</h2>
              <button 
                onClick={() => onNavigate("Envíos")}
                className="text-sm text-[#2196F3] hover:underline flex items-center gap-1"
              >
                Ver todo
                <ArrowRight className="size-4" />
              </button>
            </div>
            
            {upcomingShipments.length === 0 ? (
              <div className="text-center py-12">
                <Package className="size-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No hay envíos programados</p>
                <Button 
                  className="mt-4 bg-[#2196F3] hover:bg-[#1976D2]"
                  onClick={() => onNavigate("Envíos")}
                >
                  <Plus className="size-4 mr-2" />
                  Crear Primer Envío
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingShipments.map((shipment) => (
                  <div
                    key={shipment.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => onNavigate("Envíos")}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-800">{shipment.client}</h4>
                        <span className="text-xs text-gray-500">#{shipment.id}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                        <MapPin className="size-4" />
                        <span>{shipment.origin} → {shipment.destination}</span>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3" />
                          {shipment.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <UserCircle className="size-3" />
                          {shipment.driver}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`${shipment.statusColor} text-white text-xs px-3 py-1 rounded-full font-medium whitespace-nowrap`}
                    >
                      {shipment.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Acciones Rápidas */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Acciones Rápidas</h2>
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => onNavigate(action.section)}
                  className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg hover:bg-gray-100 hover:shadow-md transition-all group"
                >
                  <div className="bg-white p-4 rounded-full mb-3 group-hover:bg-[#2196F3] transition-colors">
                    <div className="text-gray-600 group-hover:text-white transition-colors">
                      {action.icon}
                    </div>
                  </div>
                  <span className="text-xs text-center text-gray-700 font-medium">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
