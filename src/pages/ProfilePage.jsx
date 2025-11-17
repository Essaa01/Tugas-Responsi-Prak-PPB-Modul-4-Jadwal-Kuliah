// src/pages/ProfilePage.jsx
import { User, Hash, Users } from 'lucide-react';

export default function ProfilePage() {
  const profileInfo = [
    { icon: User, label: "Nama", value: "Essa Bintang Nur Athallah" }, // Personalized
    { icon: Hash, label: "NIM", value: "21120123130067" }, // Personalized
    { icon: Users, label: "Kelompok", value: "36" },
  ];

  return (
    <div className="p-4 pb-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Profil</h1>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header Kartu */}
        <div className="bg-indigo-600 p-8">
          <div className="w-24 h-24 rounded-full bg-indigo-200 flex items-center justify-center mx-auto ring-4 ring-indigo-300">
            <User size={48} className="text-indigo-700" />
          </div>
        </div>
        
        {/* Info List */}
        <div className="p-4">
          {profileInfo.map((item, index) => (
            <div key={index} className="flex items-center py-3 px-2 border-b last:border-b-0">
              <item.icon size={20} className="text-indigo-500 mr-4" />
              <div>
                <p className="text-xs text-gray-500">{item.label}</p>
                <p className="text-base font-semibold text-gray-800">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}