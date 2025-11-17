// src/components/JadwalCard.jsx
import { Clock, MapPin } from 'lucide-react';

// Fungsi helper untuk mapping warna Tailwind
const colorMap = {
  blue: "border-l-blue-500 bg-blue-50",
  emerald: "border-l-emerald-500 bg-emerald-50",
  amber: "border-l-amber-500 bg-amber-50",
  rose: "border-l-rose-500 bg-rose-50",
  indigo: "border-l-indigo-500 bg-indigo-50",
  purple: "border-l-purple-500 bg-purple-50",
};

export default function JadwalCard({ jam, matkul, ruang, color }) {
  const cardColor = colorMap[color] || "border-l-gray-500 bg-gray-50";

  return (
    <div className={`w-full p-4 rounded-lg shadow-md border-l-4 ${cardColor} flex`}>
      {/* Kolom Jam */}
      <div className="w-1/3 pr-3 border-r border-gray-200">
        <p className="text-sm font-semibold text-gray-700">{jam.split(' - ')[0]}</p>
        <p className="text-xs text-gray-500">s/d {jam.split(' - ')[1]}</p>
      </div>
      
      {/* Kolom Info Matkul */}
      <div className="w-2/3 pl-3">
        <h3 className="font-bold text-gray-800">{matkul}</h3>
        <div className="flex items-center text-xs text-gray-600 mt-1">
          <MapPin size={14} className="mr-1.5" />
          <span>{ruang}</span>
        </div>
      </div>
    </div>
  );
}