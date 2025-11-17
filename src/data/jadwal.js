// src/data/jadwal.js

// Warna bisa diambil dari Tailwind: 
// 'blue', 'emerald', 'amber', 'rose', 'indigo', 'purple', 
export const jadwal = {
  senin: [
    { jam: "08.50 - 10:30", matkul: "PBO", ruang: "B.102", color: "blue" },
    { jam: "13:30 - 15:00", matkul: "Prak PBB", ruang: "Lab. RPL", color: "blue" },
  ],
  selasa: [
    { jam: "08.50 - 10:30", matkul: "Teknik Mikroprosesor dan Antarmuka", ruang: "B.102", color: "amber" },
  ],
  rabu: [
    { jam: "13:00 - 15:30", matkul: "Etika Profesi", ruang: "B.102", color: "rose" },
  ],
  kamis: [
    { jam: "07:00 - 09:30", matkul: "MPTI", ruang: "B.201", color: "indigo" },
    { jam: "10:00 - 12:30", matkul: "PPB", ruang: "B.201", color: "blue" },
  ],
  jumat: [
    { jam: "13:30 - 15:00", matkul: "Sinyal dan Sistem", ruang: "B.101", color: "purple" },
  ],
  sabtu: [],
  minggu: [
    { jam: "08.00 - 09.30", matkul: "Prak SRWE", ruang: "Lab. Jaringan", color: "blue" },
  ],
};