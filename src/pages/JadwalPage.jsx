// src/pages/JadwalPage.jsx
import { useState } from 'react';
import { jadwal } from '../data/jadwal';
import JadwalCard from '../components/JadwalCard';

const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];

export default function JadwalPage() {
  const [activeDay, setActiveDay] = useState('senin');

  return (
    <div className="pb-24">
      <h1 className="text-3xl font-bold text-gray-800 p-4">Jadwal Lengkap</h1>
      
      {/* Tabs Navigasi Hari */}
      <div className="flex overflow-x-auto bg-white border-b sticky top-0">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`capitalize py-3 px-4 text-sm font-semibold ${
              activeDay === day
                ? 'text-indigo-600 border-b-2 border-indigo-600'
                : 'text-gray-500'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Konten Jadwal Sesuai Tab */}
      <div className="p-4 space-y-4">
        {jadwal[activeDay].length > 0 ? (
          jadwal[activeDay].map((item, index) => (
            <JadwalCard key={index} {...item} />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-8">Tidak ada jadwal hari {activeDay}.</p>
        )}
      </div>
    </div>
  );
}