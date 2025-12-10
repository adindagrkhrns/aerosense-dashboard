import { Download } from "lucide-react";
import { HistoricalChart } from "../components/HistoricalChart";
import { useState } from "react";

export function DataHistory() {
  const [dateRange, setDateRange] = useState("7days");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & controls */}
      <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Data History
            </h1>
            <p className="text-gray-600">
              View historical air quality measurements
            </p>
          </div>

          <div className="flex space-x-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="24hours">Last 24 Hours</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="custom">Custom Range</option>
            </select>

            <button className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-sky-500 text-white rounded-lg hover:from-cyan-700 hover:to-sky-600 transition-colors">
              <Download className="w-5 h-5" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-6">
        <HistoricalChart
          title="PM2.5 Levels Over Time"
          metric="PM2.5 (μg/m³)"
          color="#06B6D4"
        />
        <HistoricalChart
          title="Temperature Over Time"
          metric="Temperature (°C)"
          color="#0891B2"
        />
        <HistoricalChart
          title="Humidity Over Time"
          metric="Humidity (%)"
          color="#7DD3FC"
        />
        <HistoricalChart
          title="CO2 Levels Over Time"
          metric="CO2 (ppm)"
          color="#06B6D4"
        />
      </div>

      {/* Table */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-lg">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Recent Measurements
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Timestamp
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  PM2.5
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Temperature
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Humidity
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  CO2
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {generateTableData().map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {row.timestamp}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {row.pm25}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {row.temperature}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">
                    {row.humidity}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900">{row.co2}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        row.status === "Good"
                          ? "bg-green-100 text-green-700"
                          : row.status === "Moderate"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function generateTableData() {
  const data: {
    timestamp: string;
    pm25: string;
    temperature: string;
    humidity: string;
    co2: string;
    status: string;
  }[] = [];

  const now = new Date();

  for (let i = 0; i < 10; i++) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);

    data.push({
      timestamp: timestamp.toLocaleString(),
      pm25: `${Math.floor(Math.random() * 30 + 10)} μg/m³`,
      temperature: `${(Math.random() * 5 + 22).toFixed(1)}°C`,
      humidity: `${Math.floor(Math.random() * 20 + 50)}%`,
      co2: `${Math.floor(Math.random() * 200 + 400)} ppm`,
      status: Math.random() > 0.7 ? "Moderate" : "Good",
    });
  }

  return data;
}
