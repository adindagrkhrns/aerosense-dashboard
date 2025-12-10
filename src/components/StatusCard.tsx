import React from "react";

interface StatusCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: "green" | "cyan" | "yellow" | "blue";
}

export function StatusCard({ icon, title, value, color }: StatusCardProps) {
  const colorClasses = {
    green: "bg-green-100 text-green-600",
    cyan: "bg-cyan-100 text-cyan-600",
    yellow: "bg-yellow-100 text-yellow-600",
    blue: "bg-sky-100 text-sky-600",
  } as const;

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>{icon}</div>
      </div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
