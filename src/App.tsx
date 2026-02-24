import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react'; // Tambahkan ini untuk efek ganti teks
import Home from './pages/Home';
import InputData from './pages/InputData';
import Dashboard from './pages/Dashboard';

export default function App() {
  // Menyimpan data teks awal
  const [teksBerjalan, setTeksBerjalan] = useState("SITUS RESMI DATA YANG AKURAT");

  // Fungsi untuk mengubah teks saat diklik
  const ubahTeks = () => {
    if (teksBerjalan === "SITUS RESMI DATA YANG AKURAT") {
      setTeksBerjalan("KENDALI PENUH ADA DI TANGAN ANDA!"); // Teks saat diklik (bisa kamu ganti sendiri)
    } else {
      setTeksBerjalan("SITUS RESMI DATA YANG AKURAT"); // Kembali ke teks awal
    }
  };

  return (
    <Router>
      <div 
        className="min-h-screen bg-cover bg-center bg-fixed font-sans"
        style={{ backgroundImage: "url('/background2.jpg')" }}
      >
        <div className="min-h-screen bg-black/60 backdrop-blur-[2px] flex flex-col">
          
          <nav className="border-b border-white/10 bg-black/30 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex justify-between items-center h-20">
                
                {/* Bagian Logo dan Running Text */}
                <div className="flex flex-col justify-center">
                  <div className="text-3xl font-black tracking-tighter text-white">
                    AMR <span className="text-rose-500">DATA</span>
                  </div>
                  
                  {/* Ini adalah Running Text yang bisa diklik */}
                  <div 
                    onClick={ubahTeks}
                    title="Klik saya!"
                    className="w-48 text-[10px] text-rose-400 font-bold tracking-widest cursor-pointer mt-1 hover:text-white transition-colors"
                  >
                    {/* @ts-ignore - Mengabaikan error TypeScript untuk tag marquee */}
                    <marquee scrollamount="4">{teksBerjalan}</marquee>
                  </div>
                </div>

                <div className="flex gap-8 text-sm font-semibold tracking-widest uppercase text-gray-300">
                  <Link to="/" className="hover:text-white transition-colors duration-300">Beranda</Link>
                  <Link to="/input" className="hover:text-white transition-colors duration-300">Tambah Data</Link>
                  <Link to="/dashboard" className="hover:text-white transition-colors duration-300">Dashboard</Link>
                </div>
              </div>
            </div>
          </nav>

          <main className="max-w-7xl mx-auto px-6 py-12 flex-grow flex flex-col justify-center">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/input" element={<InputData />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}