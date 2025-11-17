// src/pages/TugasPage.jsx
import { tugas } from '../data/tugas';
import TugasCard from '../components/TugasCard';

export default function TugasPage() {
  return (
    <div className="p-4 pb-24">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Daftar Tugas</h1>
      
      <div className="space-y-6">
        {tugas.map((item) => (
          <TugasCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}