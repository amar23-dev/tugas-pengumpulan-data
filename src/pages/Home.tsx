import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex-grow flex items-center justify-center">
      <div className="text-center max-w-4xl mx-auto p-8">
        
        {/* Teks Utama yang diubah */}
        <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight drop-shadow-2xl">
          DISINI LAH <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-500">
            TEMPAT BERMAINNYA
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-12 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
          Platform eksklusif AMR DATA. Catat, kelola, dan pantau inventaris Anda dengan sistem yang cepat, aman, dan berkelas.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link 
            to="/input" 
            className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-lg hover:bg-rose-500 hover:text-white hover:shadow-[0_0_20px_rgba(244,63,94,0.5)] transition-all duration-300"
          >
            Mulai Input Data
          </Link>
          <Link 
            to="/dashboard" 
            className="px-8 py-4 bg-transparent text-white border border-white/30 font-bold uppercase tracking-widest text-sm rounded-lg hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            Lihat Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}