import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
  trend: string;
}

export default function StatCard({ icon, value, label, trend }: StatCardProps) {
  const isPositive = trend.startsWith("+");

  return (
    <div className="bg-black/40 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:border-white/20 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div className="p-2 bg-[#0066FF]/20 rounded-lg text-[#0066FF]">{icon}</div>
        <span className={`text-xs font-semibold ${isPositive ? "text-green-400" : "text-blue-400"}`}>
          {trend}
        </span>
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}
