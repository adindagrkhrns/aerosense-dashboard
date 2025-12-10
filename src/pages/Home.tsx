import { StatusCard } from "../components/StatusCard";
import { AirQualityChart } from "../components/AirQualityChart";
import { RecentAlerts } from "../components/RecentAlerts";
import {
  Wind,
  Thermometer,
  Droplet,
  Activity,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

export function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header / Hero */}
      <div className="bg-gradient-to-r from-cyan-600 to-sky-500 rounded-2xl p-8 mb-8 shadow-xl">
        <div className="flex items-center space-x-4 mb-3">
          <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold">
            AS
          </div>
          {/* nanti bisa diganti logo beneran */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Welcome to Aero<span className="text-cyan-100">Sense</span> 👋
            </h1>
            <p className="text-cyan-50">
              IoT-based indoor air quality monitoring system
            </p>
          </div>
        </div>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatusCard
          icon={<CheckCircle className="w-6 h-6" />}
          title="Air Quality Status"
          value="Good"
          color="green"
        />
        <StatusCard
          icon={<Wind className="w-6 h-6" />}
          title="PM2.5 Level"
          value="12 μg/m³"
          color="cyan"
        />
        <StatusCard
          icon={<AlertTriangle className="w-6 h-6" />}
          title="Active Alerts"
          value="0"
          color="yellow"
        />
        <StatusCard
          icon={<Activity className="w-6 h-6" />}
          title="Devices Online"
          value="3"
          color="blue"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <AirQualityChart
          title="PM2.5 Monitoring"
          icon={<Wind className="w-5 h-5" />}
          type="pm25"
        />
        <AirQualityChart
          title="Temperature & Humidity"
          icon={<Thermometer className="w-5 h-5" />}
          type="climate"
        />
      </div>

      {/* Small cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-cyan-100 p-3 rounded-lg">
              <Thermometer className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Temperature</p>
              <p className="text-2xl font-bold text-gray-900">24.5°C</p>
            </div>
          </div>
          <div className="text-sm text-green-600 font-medium">Normal range</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-sky-100 p-3 rounded-lg">
              <Droplet className="w-6 h-6 text-sky-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Humidity</p>
              <p className="text-2xl font-bold text-gray-900">58%</p>
            </div>
          </div>
          <div className="text-sm text-green-600 font-medium">
            Optimal level
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-cyan-100 p-3 rounded-lg">
              <Activity className="w-6 h-6 text-cyan-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">CO2 Level</p>
              <p className="text-2xl font-bold text-gray-900">450 ppm</p>
            </div>
          </div>
          <div className="text-sm text-green-600 font-medium">Good quality</div>
        </div>
      </div>

      {/* Alerts */}
      <RecentAlerts />
    </div>
  );
}
