import { useState } from "react";
import { User, Mail, Key, Bell, Save } from "lucide-react";

export function Account() {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    notifications: true,
    emailAlerts: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Pengaturan berhasil disimpan!");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-sky-500 rounded-2xl p-8 mb-8 shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-4 rounded-xl">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Pengaturan Akun
            </h1>
            <p className="text-cyan-50">
              Kelola informasi dan preferensi akun Anda
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* PROFILE INFO */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <User className="w-5 h-5 mr-2 text-cyan-600" />
            Informasi Profil
          </h2>

          <div className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />

                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SECURITY */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Key className="w-5 h-5 mr-2 text-cyan-600" />
            Keamanan
          </h2>

          <button
            type="button"
            className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Ubah Password
          </button>
        </div>

        {/* NOTIFICATIONS */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-cyan-600" />
            Notifikasi
          </h2>

          <div className="space-y-4">
            {/* Push notifications */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Notifikasi Push</p>
                <p className="text-sm text-gray-600">
                  Terima notifikasi tentang kualitas udara
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.notifications}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      notifications: e.target.checked,
                    })
                  }
                  className="sr-only peer"
                />
                <div
                  className="w-11 h-6 bg-gray-200 rounded-full peer-focus:ring-4 peer-focus:ring-cyan-300 
                peer-checked:bg-cyan-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                after:transition-all peer-checked:after:translate-x-full"
                ></div>
              </label>
            </div>

            {/* Email alerts */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">Email Alert</p>
                <p className="text-sm text-gray-600">
                  Terima email saat ada peringatan penting
                </p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.emailAlerts}
                  onChange={(e) =>
                    setFormData({ ...formData, emailAlerts: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div
                  className="w-11 h-6 bg-gray-200 rounded-full peer-focus:ring-4 peer-focus:ring-cyan-300 
                peer-checked:bg-cyan-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px]
                after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 
                after:transition-all peer-checked:after:translate-x-full"
                ></div>
              </label>
            </div>
          </div>
        </div>

        {/* SAVE BUTTON */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-600 to-sky-500 text-white py-3 rounded-lg 
          font-semibold hover:from-cyan-700 hover:to-sky-600 transition-all shadow-lg flex items-center 
          justify-center space-x-2"
        >
          <Save className="w-5 h-5" />
          <span>Simpan Perubahan</span>
        </button>
      </form>
    </div>
  );
}
