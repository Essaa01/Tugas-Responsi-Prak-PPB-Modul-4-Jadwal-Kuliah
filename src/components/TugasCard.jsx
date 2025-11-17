// src/components/TugasCard.jsx
import { Calendar } from 'lucide-react';

// Fungsi helper untuk mapping warna Tailwind
const colorMap = {
  blue: "bg-blue-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  indigo: "bg-indigo-500",
  purple: "bg-purple-500",
};

export default function TugasCard({ matkul, deadline, desc, color }) {
  const headerColor = colorMap[color] || "bg-gray-500";

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header Berwarna */}
      <div className={`p-3 ${headerColor}`}>
        <h3 className="font-bold text-white">{matkul}</h3>
      </div>
      
      {/* Body */}
      <div className="p-4">
        <p className="text-gray-700 mb-3">{desc}</p>
        <div className="flex items-center text-sm text-red-600 font-semibold border-t pt-3">
          <Calendar size={16} className="mr-2" />
          <span>Deadline: {deadline}</span>
        </div>
      </div>
    </div>
  );
}