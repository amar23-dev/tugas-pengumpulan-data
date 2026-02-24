import { useState } from 'react';
import Swal from 'sweetalert2';

export default function InputData() {
  const [namaProduk, setNamaProduk] = useState('');
  const [kategori, setKategori] = useState('');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataLama = JSON.parse(localStorage.getItem('dataProduk') || '[]');
    const dataBaru = { id: Date.now(), namaProduk, kategori, harga: Number(harga), stok: Number(stok) };
    localStorage.setItem('dataProduk', JSON.stringify([...dataLama, dataBaru]));
    
    // Memanggil SweetAlert2 menggantikan alert bawaan
    Swal.fire({
      title: 'Tersimpan!',
      text: `Data "${namaProduk}" berhasil masuk ke sistem.`,
      icon: 'success',
      background: '#1a1a1a', // Warna background gelap
      color: '#ffffff', // Warna teks putih
      confirmButtonColor: '#f43f5e', // Warna tombol Rose 500
    });

    setNamaProduk(''); setKategori(''); setHarga(''); setStok('');
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="bg-black/50 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-bold mb-8 text-white tracking-tight">Tambah Data Baru</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Nama Produk</label>
            <input type="text" value={namaProduk} onChange={(e) => setNamaProduk(e.target.value)} required 
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
              placeholder="Masukkan nama..." />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Kategori</label>
            <input type="text" value={kategori} onChange={(e) => setKategori(e.target.value)} required 
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
              placeholder="Misal: Elektronik, Pakaian..." />
          </div>
          
          <div className="flex gap-4">
            <div className="w-1/2">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Harga (Rp)</label>
              <input type="number" value={harga} onChange={(e) => setHarga(e.target.value)} required 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
                placeholder="10000" />
            </div>
            <div className="w-1/2">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Stok</label>
              <input type="number" value={stok} onChange={(e) => setStok(e.target.value)} required 
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all" 
                placeholder="Jumlah..." />
            </div>
          </div>
          
          <button type="submit" className="mt-4 w-full bg-white text-black hover:bg-rose-500 hover:text-white hover:shadow-[0_0_20px_rgba(244,63,94,0.4)] font-bold uppercase tracking-widest py-4 rounded-xl transition-all duration-300">
            Simpan Data
          </button>
        </form>
      </div>
    </div>
  );
}