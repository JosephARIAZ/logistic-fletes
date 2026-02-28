/**
 * SISTEMA DE GESTIÓN DE ESTADO GLOBAL (Store)
 * 
 * Este archivo maneja TODOS los datos de la aplicación y los guarda en el navegador
 * para que no se pierdan cuando recargues la página.
 * 
 * ¿Qué hace?
 * - Guarda los datos en localStorage (almacenamiento del navegador)
 * - Provee funciones para crear, editar, eliminar datos
 * - Mantiene la sincronización entre todas las vistas
 */

// ============================================
// TIPOS DE DATOS (Interfaces)
// ============================================

// 🆕 Foto de registro de envío
export interface FotoRegistro {
  id: string;
  envioId: string; // ID del envío al que pertenece
  titulo: string;
  imagen: string; // Base64 o URL
  fecha: string; // Fecha y hora de la foto
}

export interface Envio {
  id: string;
  cliente: string;
  origen: string;
  destino: string;
  fecha: string;
  conductor: string;
  status: "Urgente" | "En tránsito" | "Programado" | "Entregado";
  statusColor: string;
  peso: string;
  valor: string;
}

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  placas: string;
  año: string;
  capacidad: string;
  status: "Disponible" | "En ruta" | "Mantenimiento";
  statusColor: string;
  conductor: string;
  kilometraje: string;
}

export interface Cliente {
  id: string;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  ciudad: string;
  envios: number;
  totalGastado: string;
}

export interface Conductor {
  id: string;
  nombre: string;
  telefono: string;
  licencia: string;
  vehiculo: string;
  experiencia: string;
  enviosCompletados: number;
  calificacion: number;
  status: "Disponible" | "En ruta" | "Descanso";
  statusColor: string;
}

export interface Ruta {
  id: string;
  origen: string;
  destino: string;
  distancia: string;
  tiempoEstimado: string;
  enviosMes: number;
  tarifa: string;
  popularidad: number;
}

export interface Tarifa {
  id: string;
  nombre: string;
  descripcion: string;
  precioBase: string;
  precioPorKm: string;
  precioPorKg: string;
  tiempoEntrega: string;
  color: string;
}

// ============================================
// DATOS INICIALES (Mock Data)
// ============================================

const INITIAL_DATA = {
  envios: [
    {
      id: "BL-2025-001",
      cliente: "Distribuidora del Norte S.A.",
      origen: "Tegucigalpa",
      destino: "San Pedro Sula",
      fecha: "2026-02-24T14:00",
      conductor: "Juan Pérez",
      status: "Urgente" as const,
      statusColor: "bg-red-500",
      peso: "2,500 kg",
      valor: "$8,500",
    },
    {
      id: "BL-2025-002",
      cliente: "Comercial Express Ltda.",
      origen: "San Pedro Sula",
      destino: "Puerto Cortés",
      fecha: "2026-02-24T16:30",
      conductor: "María González",
      status: "En tránsito" as const,
      statusColor: "bg-green-500",
      peso: "1,800 kg",
      valor: "$6,200",
    },
    {
      id: "BL-2025-003",
      cliente: "Almacenes Centrales",
      origen: "La Ceiba",
      destino: "Tegucigalpa",
      fecha: "2026-02-25T08:00",
      conductor: "Carlos Ramírez",
      status: "Programado" as const,
      statusColor: "bg-blue-500",
      peso: "3,200 kg",
      valor: "$12,400",
    },
    {
      id: "BL-2025-004",
      cliente: "Logística Peninsular",
      origen: "Comayagua",
      destino: "Choluteca",
      fecha: "2026-02-25T10:00",
      conductor: "Luis Hernández",
      status: "Programado" as const,
      statusColor: "bg-blue-500",
      peso: "2,100 kg",
      valor: "$7,800",
    },
    {
      id: "BL-2025-005",
      cliente: "Transportes del Norte",
      origen: "Siguatepeque",
      destino: "La Ceiba",
      fecha: "2026-02-23T09:00",
      conductor: "Ana López",
      status: "Entregado" as const,
      statusColor: "bg-gray-500",
      peso: "1,500 kg",
      valor: "$5,200",
    },
    {
      id: "BL-2025-006",
      cliente: "Mayorista San Pedro",
      origen: "San Pedro Sula",
      destino: "Tegucigalpa",
      fecha: "2026-02-24T11:00",
      conductor: "Juan Pérez",
      status: "En tránsito" as const,
      statusColor: "bg-green-500",
      peso: "2,800 kg",
      valor: "$9,200",
    },
    {
      id: "BL-2025-007",
      cliente: "Distribuidora del Norte S.A.",
      origen: "Tegucigalpa",
      destino: "Puerto Cortés",
      fecha: "2026-02-26T07:00",
      conductor: "María González",
      status: "Programado" as const,
      statusColor: "bg-blue-500",
      peso: "3,500 kg",
      valor: "$14,100",
    },
    {
      id: "BL-2025-008",
      cliente: "Comercial Express Ltda.",
      origen: "Choloma",
      destino: "Danlí",
      fecha: "2026-02-24T13:00",
      conductor: "Carlos Ramírez",
      status: "Urgente" as const,
      statusColor: "bg-red-500",
      peso: "1,200 kg",
      valor: "$4,800",
    },
  ],
  vehiculos: [
    {
      id: "FLT-001",
      marca: "Freightliner",
      modelo: "Cascadia",
      placas: "ABC-123-D",
      año: "2022",
      capacidad: "20 Ton",
      status: "Disponible" as const,
      statusColor: "bg-green-500",
      conductor: "Juan Pérez",
      kilometraje: "45,230 km",
    },
    {
      id: "FLT-002",
      marca: "Kenworth",
      modelo: "T680",
      placas: "XYZ-456-E",
      año: "2023",
      capacidad: "25 Ton",
      status: "En ruta" as const,
      statusColor: "bg-blue-500",
      conductor: "María González",
      kilometraje: "32,150 km",
    },
    {
      id: "FLT-003",
      marca: "Volvo",
      modelo: "VNL 760",
      placas: "DEF-789-F",
      año: "2021",
      capacidad: "18 Ton",
      status: "Mantenimiento" as const,
      statusColor: "bg-orange-500",
      conductor: "-",
      kilometraje: "68,920 km",
    },
    {
      id: "FLT-004",
      marca: "International",
      modelo: "LT Series",
      placas: "GHI-012-G",
      año: "2023",
      capacidad: "22 Ton",
      status: "Disponible" as const,
      statusColor: "bg-green-500",
      conductor: "Carlos Ramírez",
      kilometraje: "28,540 km",
    },
    {
      id: "FLT-005",
      marca: "Peterbilt",
      modelo: "579",
      placas: "JKL-345-H",
      año: "2022",
      capacidad: "20 Ton",
      status: "Disponible" as const,
      statusColor: "bg-green-500",
      conductor: "Luis Hernández",
      kilometraje: "41,680 km",
    },
    {
      id: "FLT-006",
      marca: "Freightliner",
      modelo: "Cascadia",
      placas: "MNO-678-I",
      año: "2023",
      capacidad: "24 Ton",
      status: "En ruta" as const,
      statusColor: "bg-blue-500",
      conductor: "Ana López",
      kilometraje: "15,200 km",
    },
    {
      id: "FLT-007",
      marca: "Kenworth",
      modelo: "W990",
      placas: "PQR-901-J",
      año: "2021",
      capacidad: "20 Ton",
      status: "Disponible" as const,
      statusColor: "bg-green-500",
      conductor: "-",
      kilometraje: "52,340 km",
    },
    {
      id: "FLT-008",
      marca: "Volvo",
      modelo: "VNL 860",
      placas: "STU-234-K",
      año: "2022",
      capacidad: "23 Ton",
      status: "Disponible" as const,
      statusColor: "bg-green-500",
      conductor: "-",
      kilometraje: "38,760 km",
    },
  ],
  clientes: [
    {
      id: "CLI-001",
      nombre: "Distribuidora del Norte S.A.",
      contacto: "Roberto Martínez",
      telefono: "2222-1234",
      email: "contacto@delnorte.hn",
      ciudad: "San Pedro Sula",
      envios: 45,
      totalGastado: "$385,200",
    },
    {
      id: "CLI-002",
      nombre: "Comercial Express Ltda.",
      contacto: "Ana García",
      telefono: "2233-5678",
      email: "info@comercialexpress.hn",
      ciudad: "Tegucigalpa",
      envios: 32,
      totalGastado: "$198,400",
    },
    {
      id: "CLI-003",
      nombre: "Almacenes Centrales",
      contacto: "Luis Fernández",
      telefono: "2244-9012",
      email: "logistica@almacenes.hn",
      ciudad: "La Ceiba",
      envios: 67,
      totalGastado: "$542,100",
    },
    {
      id: "CLI-004",
      nombre: "Logística Peninsular",
      contacto: "María López",
      telefono: "2255-3456",
      email: "ventas@logpen.hn",
      ciudad: "Puerto Cortés",
      envios: 28,
      totalGastado: "$176,800",
    },
    {
      id: "CLI-005",
      nombre: "Transportes del Norte",
      contacto: "Carlos Ramírez",
      telefono: "2266-7890",
      email: "info@transnorte.hn",
      ciudad: "Choloma",
      envios: 54,
      totalGastado: "$412,500",
    },
  ],
  conductores: [
    {
      id: "DRV-001",
      nombre: "Juan Pérez",
      telefono: "555-0001",
      licencia: "A-123456",
      vehiculo: "FLT-001",
      experiencia: "8 años",
      enviosCompletados: 234,
      calificacion: 4.8,
      status: "Disponible" as const,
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
      status: "En ruta" as const,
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
      status: "Disponible" as const,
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
      status: "Disponible" as const,
      statusColor: "bg-green-500",
    },
    {
      id: "DRV-005",
      nombre: "Ana López",
      telefono: "555-0005",
      licencia: "E-567890",
      vehiculo: "FLT-006",
      experiencia: "3 años",
      enviosCompletados: 89,
      calificacion: 4.6,
      status: "En ruta" as const,
      statusColor: "bg-blue-500",
    },
  ],
  rutas: [
    {
      id: "RT-001",
      origen: "Tegucigalpa",
      destino: "San Pedro Sula",
      distancia: "240 km",
      tiempoEstimado: "3.5 hrs",
      enviosMes: 145,
      tarifa: "$4,500",
      popularidad: 95,
    },
    {
      id: "RT-002",
      origen: "San Pedro Sula",
      destino: "Puerto Cortés",
      distancia: "58 km",
      tiempoEstimado: "1 hr",
      enviosMes: 198,
      tarifa: "$2,200",
      popularidad: 98,
    },
    {
      id: "RT-003",
      origen: "La Ceiba",
      destino: "Tegucigalpa",
      distancia: "198 km",
      tiempoEstimado: "3 hrs",
      enviosMes: 76,
      tarifa: "$3,800",
      popularidad: 65,
    },
    {
      id: "RT-004",
      origen: "Tegucigalpa",
      destino: "Choluteca",
      distancia: "132 km",
      tiempoEstimado: "2 hrs",
      enviosMes: 112,
      tarifa: "$3,200",
      popularidad: 85,
    },
    {
      id: "RT-005",
      origen: "Tegucigalpa",
      destino: "Comayagua",
      distancia: "82 km",
      tiempoEstimado: "1.5 hrs",
      enviosMes: 132,
      tarifa: "$2,500",
      popularidad: 90,
    },
  ],
  tarifas: [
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
  ],
};

// ============================================
// CLASE STORE (Gestión de Datos)
// ============================================

class DataStore {
  private storageKey = "inversionesbl_data";

  /**
   * Obtener todos los datos del localStorage
   * Si no existen, retorna los datos iniciales
   */
  private getData() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : INITIAL_DATA;
  }

  /**
   * Guardar datos en localStorage
   */
  private saveData(data: any) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  // ============ ENVÍOS ============
  
  getEnvios(): Envio[] {
    return this.getData().envios || [];
  }

  addEnvio(envio: Omit<Envio, "id">) {
    const data = this.getData();
    const newEnvio = {
      ...envio,
      id: `BL-2025-${String(data.envios.length + 1).padStart(3, "0")}`,
    };
    data.envios = [newEnvio, ...data.envios];
    this.saveData(data);
    return newEnvio;
  }

  updateEnvio(id: string, updates: Partial<Envio>) {
    const data = this.getData();
    const index = data.envios.findIndex((e: Envio) => e.id === id);
    if (index !== -1) {
      data.envios[index] = { ...data.envios[index], ...updates };
      this.saveData(data);
    }
  }

  deleteEnvio(id: string) {
    const data = this.getData();
    data.envios = data.envios.filter((e: Envio) => e.id !== id);
    this.saveData(data);
  }

  // ============ VEHÍCULOS ============
  
  getVehiculos(): Vehiculo[] {
    return this.getData().vehiculos || [];
  }

  addVehiculo(vehiculo: Omit<Vehiculo, "id">) {
    const data = this.getData();
    const newVehiculo = {
      ...vehiculo,
      id: `FLT-${String(data.vehiculos.length + 1).padStart(3, "0")}`,
    };
    data.vehiculos = [newVehiculo, ...data.vehiculos];
    this.saveData(data);
    return newVehiculo;
  }

  deleteVehiculo(id: string) {
    const data = this.getData();
    data.vehiculos = data.vehiculos.filter((v: Vehiculo) => v.id !== id);
    this.saveData(data);
  }

  // ============ CLIENTES ============
  
  getClientes(): Cliente[] {
    return this.getData().clientes || [];
  }

  addCliente(cliente: Omit<Cliente, "id">) {
    const data = this.getData();
    const newCliente = {
      ...cliente,
      id: `CLI-${String(data.clientes.length + 1).padStart(3, "0")}`,
    };
    data.clientes = [newCliente, ...data.clientes];
    this.saveData(data);
    return newCliente;
  }

  deleteCliente(id: string) {
    const data = this.getData();
    data.clientes = data.clientes.filter((c: Cliente) => c.id !== id);
    this.saveData(data);
  }

  // ============ CONDUCTORES ============
  
  getConductores(): Conductor[] {
    return this.getData().conductores || [];
  }

  addConductor(conductor: Omit<Conductor, "id">) {
    const data = this.getData();
    const newConductor = {
      ...conductor,
      id: `DRV-${String(data.conductores.length + 1).padStart(3, "0")}`,
    };
    data.conductores = [newConductor, ...data.conductores];
    this.saveData(data);
    return newConductor;
  }

  deleteConductor(id: string) {
    const data = this.getData();
    data.conductores = data.conductores.filter((c: Conductor) => c.id !== id);
    this.saveData(data);
  }

  // ============ RUTAS ============
  
  getRutas(): Ruta[] {
    return this.getData().rutas || [];
  }

  // ============ TARIFAS ============
  
  getTarifas(): Tarifa[] {
    return this.getData().tarifas || [];
  }

  deleteTarifa(id: string) {
    const data = this.getData();
    data.tarifas = data.tarifas.filter((t: Tarifa) => t.id !== id);
    this.saveData(data);
  }

  // ============ 🆕 FOTOS DE REGISTRO ============
  
  getFotosRegistro(envioId: string): FotoRegistro[] {
    const data = this.getData();
    if (!data.fotosRegistro) data.fotosRegistro = [];
    return data.fotosRegistro.filter((f: FotoRegistro) => f.envioId === envioId);
  }

  getAllFotosRegistro(): FotoRegistro[] {
    const data = this.getData();
    return data.fotosRegistro || [];
  }

  addFotoRegistro(foto: Omit<FotoRegistro, "id" | "fecha">) {
    const data = this.getData();
    if (!data.fotosRegistro) data.fotosRegistro = [];
    
    const newFoto = {
      ...foto,
      id: `FOTO-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fecha: new Date().toISOString(),
    };
    
    data.fotosRegistro = [newFoto, ...data.fotosRegistro];
    this.saveData(data);
    return newFoto;
  }

  deleteFotoRegistro(id: string) {
    const data = this.getData();
    if (!data.fotosRegistro) return;
    data.fotosRegistro = data.fotosRegistro.filter((f: FotoRegistro) => f.id !== id);
    this.saveData(data);
  }

  updateFotoTitulo(id: string, titulo: string) {
    const data = this.getData();
    if (!data.fotosRegistro) return;
    const index = data.fotosRegistro.findIndex((f: FotoRegistro) => f.id === id);
    if (index !== -1) {
      data.fotosRegistro[index].titulo = titulo;
      this.saveData(data);
    }
  }

  // ============ RESET DATA ============
  
  resetData() {
    this.saveData(INITIAL_DATA);
  }
}

// Exportar instancia única del store
export const store = new DataStore();