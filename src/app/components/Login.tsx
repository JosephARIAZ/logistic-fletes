import { useState } from "react";
import { useNavigate } from "react-router";
import { TruckIcon, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Validar solo credenciales de admin
    if (email === "admin@inversionesbl.com" && password === "admin123") {
      navigate("/dashboard");
    } else {
      setError("Credenciales incorrectas. Solo el administrador puede acceder.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e3f2fd] to-[#bbdefb] p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-[#2196F3] rounded-full p-4">
              <TruckIcon className="size-10 text-white" />
            </div>
          </div>

          {/* Título */}
          <div className="text-center mb-8">
            <h1 className="text-xl font-semibold text-gray-800 mb-1">
              Sistema de Gestión de Fletes
            </h1>
            <p className="text-gray-600">Inversiones B/L</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="size-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail className="size-5" />
                </div>
                <Input
                  type="email"
                  placeholder="usuario@inversionesbl.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11 h-12 bg-gray-50 border-gray-200 focus:border-[#2196F3] focus:ring-[#2196F3]"
                  required
                />
              </div>
            </div>

            {/* Contraseña */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock className="size-5" />
                </div>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11 pr-11 h-12 bg-gray-50 border-gray-200 focus:border-[#2196F3] focus:ring-[#2196F3]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>

            {/* Recordarme y Olvidó contraseña */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <label
                  htmlFor="remember"
                  className="text-sm text-gray-600 cursor-pointer select-none"
                >
                  Recordarme
                </label>
              </div>
              <button
                type="button"
                className="text-sm text-[#2196F3] hover:underline"
              >
                ¿Olvidó su contraseña?
              </button>
            </div>

            {/* Botón de login */}
            <Button
              type="submit"
              className="w-full h-12 bg-[#2196F3] hover:bg-[#1976D2] text-white font-medium text-base"
            >
              Iniciar Sesión
            </Button>
          </form>

          {/* Credenciales de prueba */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 mb-2">Credenciales de acceso:</p>
            <div className="space-y-1">
              <p className="text-xs text-gray-600">
                <span className="font-medium">Admin:</span> admin@inversionesbl.com / admin123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}