// src/pages/HomePage.jsx
import { jadwal } from '../data/jadwal';
import JadwalCard from '../components/JadwalCard';
import { Coffee } from 'lucide-react';

export default function HomePage() {
  const getTodaySchedule = () => {
    const dayIndex = new Date().getDay(); // 0 = Minggu, 1 = Senin, ...
    const days = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
    const todayKey = days[dayIndex];
    return jadwal[todayKey];
  };

  const todaySchedule = getTodaySchedule();
  const todayName = new Date().toLocaleDateString('id-ID', { weekday: 'long' });

  return (
    <div className="p-4 pb-24">
      <h1 className="text-3xl font-bold text-gray-800">Hari Ini</h1>
      <p className="text-lg text-indigo-600 font-semibold mb-6">{todayName}</p>

      {todaySchedule.length > 0 ? (
        <div className="space-y-4">
          {todaySchedule.map((item, index) => (
            <JadwalCard key={index} {...item} />
          ))}
        </div>
      ) : (
        <div className="text-center p-8 mt-10 bg-white rounded-lg shadow-md">
          <Coffee size={48} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Tidak Ada Jadwal</h2>
          <p className="text-gray-500">Nikmati hari liburmu!</p>
        </div>
      )}
    </div>
  );
}