import { Info, CircuitBoard, Wind } from "lucide-react";

export function AboutUs() {
  const sensors = [
    {
      name: "MQ-7",
      description: "Carbon Monoxide (CO) Sensor",
      details:
        "Mendeteksi gas karbon monoksida yang berbahaya. Sensor ini sangat sensitif terhadap CO dan dapat mendeteksi konsentrasi gas dari 20 hingga 2000 ppm.",
      color: "from-red-500 to-orange-500",
    },
    {
      name: "MQ-131",
      description: "Ozone (O₃) Sensor",
      details:
        "Mengukur konsentrasi ozon di udara. Sensor ini dapat mendeteksi ozon dalam rentang 10 ppb hingga 2 ppm, penting untuk memantau kualitas udara dalam ruangan.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "MQ-135",
      description: "Air Quality Sensor",
      details:
        "Sensor kualitas udara yang dapat mendeteksi berbagai gas seperti NH₃, NOx, alkohol, benzena, asap, dan CO₂. Ideal untuk sistem monitoring kualitas udara komprehensif.",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "MQ-136",
      description: "Hydrogen Sulfide (H₂S) Sensor",
      details:
        "Mendeteksi gas hidrogen sulfida yang memiliki bau seperti telur busuk. Sensor ini dapat mendeteksi konsentrasi H₂S dari 1 hingga 200 ppm.",
      color: "from-yellow-500 to-amber-500",
    },
    {
      name: "MQ-137",
      description: "Ammonia (NH₃) Sensor",
      details:
        "Mengukur konsentrasi gas ammonia di udara. Sensor ini sensitif terhadap NH₃ dan dapat mendeteksi konsentrasi dari 5 hingga 500 ppm.",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "DHT-22",
      description: "Temperature & Humidity Sensor",
      details:
        "Sensor digital yang mengukur suhu dan kelembaban dengan akurasi tinggi. Rentang pengukuran: suhu -40°C hingga 80°C dan kelembaban 0-100% RH.",
      color: "from-sky-500 to-blue-500",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-sky-500 rounded-2xl p-8 mb-8 shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-4 rounded-xl">
            <Info className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              About AeroSense
            </h1>
            <p className="text-cyan-50">
              Sistem monitoring kualitas udara berbasis IoT
            </p>
          </div>
        </div>
      </div>

      {/* About tool */}
      <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
          <CircuitBoard className="w-6 h-6 mr-3 text-cyan-600" />
          Tentang Alat
        </h2>
        <div className="prose max-w-none">
          <p className="text-gray-700 leading-relaxed mb-4">
            AeroSense adalah sistem monitoring kualitas udara dalam ruangan
            berbasis Internet of Things (IoT) yang dirancang untuk memantau
            berbagai parameter kualitas udara secara real-time. Sistem ini
            menggunakan teknologi sensor canggih untuk mendeteksi berbagai gas
            berbahaya dan parameter lingkungan yang dapat mempengaruhi kesehatan
            dan kenyamanan penghuni ruangan.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dengan AeroSense, pengguna dapat memantau kualitas udara secara
            kontinyu melalui dashboard interaktif yang menampilkan data
            real-time, grafik historis, dan notifikasi otomatis ketika kualitas
            udara mencapai level yang tidak aman. Sistem ini ideal untuk
            digunakan di rumah, kantor, sekolah, dan fasilitas umum lainnya.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Data yang dikumpulkan oleh AeroSense dapat membantu pengguna membuat
            keputusan yang lebih baik tentang ventilasi, penggunaan penjernih
            udara, dan tindakan pencegahan lainnya untuk menjaga kualitas udara
            yang optimal.
          </p>
        </div>
      </div>

      {/* Sensors */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <Wind className="w-6 h-6 mr-3 text-cyan-600" />
          Sensor yang Digunakan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sensors.map((sensor, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div
                className={`bg-gradient-to-r ${sensor.color} p-6 text-white`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold">{sensor.name}</h3>
                  <CircuitBoard className="w-6 h-6" />
                </div>
                <p className="text-white/90 font-medium">
                  {sensor.description}
                </p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  {sensor.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Keunggulan */}
      <div className="bg-gradient-to-r from-cyan-600 to-sky-500 rounded-2xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-white mb-4">
          Keunggulan AeroSense
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">
              Monitoring Real-time
            </h3>
            <p className="text-cyan-50">
              Pantau kualitas udara secara langsung dengan update data setiap
              detik
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">
              Multi-sensor
            </h3>
            <p className="text-cyan-50">
              Menggunakan 6 sensor berbeda untuk deteksi komprehensif
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">
              Notifikasi Otomatis
            </h3>
            <p className="text-cyan-50">
              Dapatkan peringatan ketika kualitas udara mencapai level berbahaya
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">
              Data Historis
            </h3>
            <p className="text-cyan-50">
              Akses riwayat data untuk analisis tren kualitas udara
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
