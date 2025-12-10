import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

interface AirQualityChartProps {
  title: string;
  icon: React.ReactNode;
  type: "pm25" | "climate";
}

export function AirQualityChart({ title, icon, type }: AirQualityChartProps) {
  const pm25Data = generatePM25Data();
  const climateData = generateClimateData();

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-cyan-100 p-2 rounded-lg text-cyan-600">{icon}</div>
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        {type === "pm25" ? (
          <AreaChart data={pm25Data}>
            <defs>
              <linearGradient id="colorPm25" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="time" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#06B6D4"
              fillOpacity={1}
              fill="url(#colorPm25)"
            />
          </AreaChart>
        ) : (
          <LineChart data={climateData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="time" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#0891B2"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="humidity"
              stroke="#7DD3FC"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

function generatePM25Data() {
  const data: { time: string; value: number }[] = [];
  const times = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];

  for (let i = 0; i < times.length; i++) {
    data.push({
      time: times[i],
      value: Math.floor(Math.random() * 20 + 10),
    });
  }

  return data;
}

function generateClimateData() {
  const data: { time: string; temperature: number; humidity: number }[] = [];
  const times = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"];

  for (let i = 0; i < times.length; i++) {
    data.push({
      time: times[i],
      temperature: Math.floor(Math.random() * 5 + 22),
      humidity: Math.floor(Math.random() * 15 + 50),
    });
  }

  return data;
}
