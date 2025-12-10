import { CheckCircle as CheckCircleIcon, Info as InfoIcon } from "lucide-react";

export function RecentAlerts() {
  const alerts = [
    {
      id: 1,
      type: "info",
      message: "Air quality is good in all monitored areas",
      time: "2 hours ago",
      icon: <CheckCircleIcon className="w-5 h-5" />,
    },
    {
      id: 2,
      type: "warning",
      message: "Humidity level slightly elevated in bedroom",
      time: "5 hours ago",
      icon: <InfoIcon className="w-5 h-5" />,
    },
    {
      id: 3,
      type: "success",
      message: "All devices are online and functioning normally",
      time: "1 day ago",
      icon: <CheckCircleIcon className="w-5 h-5" />,
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Alerts</h3>
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`flex items-start space-x-3 p-4 rounded-lg ${
              alert.type === "info"
                ? "bg-blue-50"
                : alert.type === "warning"
                ? "bg-yellow-50"
                : "bg-green-50"
            }`}
          >
            <div
              className={`mt-0.5 ${
                alert.type === "info"
                  ? "text-blue-600"
                  : alert.type === "warning"
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              {alert.icon}
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                {alert.message}
              </p>
              <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
