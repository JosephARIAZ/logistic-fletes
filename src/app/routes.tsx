import { createBrowserRouter, Navigate } from "react-router";
import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import RegistroEnvioView from "./components/dashboard/RegistroEnvioView";
import MonitoreoCamaraView from "./components/dashboard/MonitoreoCamaraView";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/dashboard",
    Component: AdminDashboard,
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    // 🆕 Ruta para el registro fotográfico de envíos
    path: "/admin/envio/:envioId/registro",
    Component: RegistroEnvioView,
  },
  {
    // 🆕 Ruta para el monitoreo de cámaras en vivo
    path: "/admin/envio/:envioId/camaras",
    Component: MonitoreoCamaraView,
  },
  {
    path: "*",
    Component: () => (
      <div className="flex items-center justify-center min-h-screen bg-[#f0f4f8]">
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-gray-800">404</h1>
          <p className="text-gray-600">Página no encontrada</p>
        </div>
      </div>
    ),
  },
]);