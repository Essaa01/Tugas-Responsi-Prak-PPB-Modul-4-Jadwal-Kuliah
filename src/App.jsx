// src/App.jsx
import { useState } from 'react';
import { Home, CalendarDays, ListTodo, User } from 'lucide-react';

// Import semua halaman
import HomePage from './pages/HomePage';
import JadwalPage from './pages/JadwalPage';
import TugasPage from './pages/TugasPage';
import ProfilePage from './pages/ProfilePage';

// Import PWABadge (jika ada, sesuai modul)
// import PWABadge from './PWABadge'; 

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // Default ke 'home'

  // Logika render halaman (sama seperti modul)
  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage />;
      case 'jadwal': return <JadwalPage />;
      case 'tugas': return <TugasPage />;
      case 'profile': return <ProfilePage />;
      default: return <HomePage />;
    }
  };

  // Data untuk tombol navigasi
  const navItems = [
    { name: 'home', label: 'Hari Ini', icon: Home },
    { name: 'jadwal', label: 'Jadwal', icon: CalendarDays },
    { name: 'tugas', label: 'Tugas', icon: ListTodo },
    { name: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <div className="min-h-screen">
      {/* Konten Halaman (dibungkus di container modern) */}
      <main className="max-w-2xl mx-auto min-h-screen bg-gray-100 shadow-xl">
        {renderPage()}
      </main>
      
      {/* <PWABadge /> */} {/* Uncomment ini jika kamu pakai PWABadge.jsx dari modul */}

      {/* Navigasi Bawah Modern */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-2xl mx-auto bg-white border-t border-gray-200 shadow-inner z-50">
        <div className="flex justify-around">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setCurrentPage(item.name)}
              className={`flex flex-col items-center justify-center w-full py-3 ${
                currentPage === item.name
                  ? 'text-indigo-600' // <-- Warna aktif
                  : 'text-gray-400'   // <-- Warna non-aktif
              }`}
            >
              <item.icon size={22} />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;