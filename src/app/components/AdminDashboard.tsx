import {
  LayoutDashboard,
  TruckIcon,
  Package,
  Users,
  MapPin,
  UserCircle,
  UsersRound,
  DollarSign,
  FileText,
  Bell,
  LogOut,
  Plus,
  Route,
  Calendar,
  ArrowRight,
  AlertCircle,
  Clock,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Download,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import DashboardView from "./dashboard/DashboardView";
import EnviosView from "./dashboard/EnviosView";
import FlotaView from "./dashboard/FlotaView";
import RutasView from "./dashboard/RutasView";
import ClientesView from "./dashboard/ClientesView";
import ConductoresView from "./dashboard/ConductoresView";
import TarifasView from "./dashboard/TarifasView";
import ReportesView from "./dashboard/ReportesView";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [notifications, setNotifications] = useState(5);

  const menuItems = [
    { icon: <LayoutDashboard className="size-5" />, label: "Dashboard" },
    { icon: <Package className="size-5" />, label: "Envíos" },
    { icon: <TruckIcon className="size-5" />, label: "Flota" },
    { icon: <Route className="size-5" />, label: "Rutas" },
    { icon: <UserCircle className="size-5" />, label: "Clientes" },
    { icon: <UsersRound className="size-5" />, label: "Conductores" },
    { icon: <DollarSign className="size-5" />, label: "Tarifas" },
    { icon: <FileText className="size-5" />, label: "Reportes" },
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return <DashboardView onNavigate={setActiveMenu} />;
      case "Envíos":
        return <EnviosView />;
      case "Flota":
        return <FlotaView />;
      case "Rutas":
        return <RutasView />;
      case "Clientes":
        return <ClientesView />;
      case "Conductores":
        return <ConductoresView />;
      case "Tarifas":
        return <TarifasView />;
      case "Reportes":
        return <ReportesView />;
      default:
        return <DashboardView onNavigate={setActiveMenu} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="bg-[#2196F3] rounded-lg p-2">
              <TruckIcon className="size-6 text-white" />
            </div>
            <div>
              <span className="font-semibold text-gray-800 block">Inversiones B/L</span>
              <span className="text-xs text-gray-500">Sistema de Fletes</span>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveMenu(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeMenu === item.label
                  ? "bg-[#2196F3] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Cerrar sesión */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <LogOut className="size-5" />
            <span className="text-sm font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-800">{activeMenu}</h1>
              <p className="text-sm text-gray-500">Sistema de Gestión de Fletes - Inversiones B/L</p>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setNotifications(0)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Bell className="size-5 text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 size-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </button>
              <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
                <div className="size-8 bg-[#2196F3] rounded-full flex items-center justify-center">
                  <UserCircle className="size-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-800">¡Bienvenido!</p>
                  <p className="text-xs text-gray-500">Administrador</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
