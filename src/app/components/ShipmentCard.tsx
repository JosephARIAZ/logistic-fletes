import { Package, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

interface ShipmentCardProps {
  shipment: {
    id: string;
    origin: string;
    destination: string;
    status: string;
    statusColor: string;
    image: string;
    progress: number;
  };
}

export default function ShipmentCard({ shipment }: ShipmentCardProps) {
  return (
    <motion.div
      className="group relative flex-shrink-0 w-[280px] md:w-[320px] cursor-pointer"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative h-48 rounded-lg overflow-hidden shadow-lg">
        <img
          src={shipment.image}
          alt={`Envío ${shipment.id}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          <span className={`${shipment.statusColor} text-xs px-3 py-1 rounded-full font-semibold shadow-lg`}>
            {shipment.status}
          </span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-lg flex items-center gap-2">
              <Package className="size-4" />
              {shipment.id}
            </h4>
          </div>
          <div className="flex items-center gap-2 text-sm mb-3">
            <span>{shipment.origin}</span>
            <ArrowRight className="size-4" />
            <span>{shipment.destination}</span>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-300">
              <span>Progreso</span>
              <span>{shipment.progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div
                className={`h-full ${shipment.statusColor} transition-all duration-500`}
                style={{ width: `${shipment.progress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-lg transition-colors duration-300 pointer-events-none"></div>
    </motion.div>
  );
}
