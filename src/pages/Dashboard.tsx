import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

interface Produk {
  id: number;
  namaProduk: string;
  kategori: string;
  harga: number;
  stok: number;
}

export default function Dashboard() {
  const [data, setData] = useState<Produk[]>([]);

  useEffect(() => {
    const dataTersimpan = JSON.parse(localStorage.getItem('dataProduk') || '[]');
    setData(dataTersimpan);
  }, []);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);
  };

  // FUNGSI UNTUK MENGHAPUS DATA (MENGGUNAKAN SWEETALERT2)
  const handleDelete = (id: number, namaProduk: string) => {
    Swal.fire({
      title: 'Hapus Data?',
      text: `Anda yakin ingin menghapus "${namaProduk}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#3f3f46',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal',
      background: '#1a1a1a',
      color: '#ffffff'
    }).then((result: any) => {
      if (result.isConfirmed) {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
        localStorage.setItem('dataProduk', JSON.stringify(newData));
        
        Swal.fire({
          title: 'Terhapus!',
          text: 'Data berhasil dihapus dari sistem.',
          icon: 'success',
          background: '#1a1a1a',
          color: '#ffffff',
          confirmButtonColor: '#f43f5e'
        });
      }
    });
  };

  // FUNGSI UNTUK EXPORT KE CSV
  const handleExportCSV = () => {
    if (data.length === 0) {
      Swal.fire({
        title: 'Kosong!',
        text: 'Tidak ada data untuk diekspor.',
        icon: 'info',
        background: '#1a1a1a',
        color: '#ffffff',
        confirmButtonColor: '#f43f5e'
      });
      return;
    }

    // Membuat header dan baris data CSV
    const headers = ['ID', 'Nama Produk', 'Kategori', 'Harga', 'Stok'];
    const csvRows = [
      headers.join(','), // Baris pertama (Judul Kolom)
      ...data.map(item => `${item.id},"${item.namaProduk}","${item.kategori}",${item.harga},${item.stok}`) // Baris data
    ];

    // Menggabungkan array menjadi string teks dengan enter (\n)
    const csvString = csvRows.join('\n');
    
    // Membuat file Blob agar bisa didownload
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    // Membuat link tersembunyi untuk memicu download
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Data_Inventaris_AMR.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h2 className="text-4xl font-bold text-white tracking-tight">Katalog Data</h2>
          <p className="text-gray-400 mt-2 font-light tracking-wide">Kelola, pantau, dan hapus inventaris produk Anda.</p>
        </div>
        
        {/* TOMBOL EXPORT CSV */}
        <button 
          onClick={handleExportCSV}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest text-xs rounded-lg shadow-[0_0_15px_rgba(5,150,105,0.4)] transition-all duration-300"
        >
          Export ke CSV
        </button>
      </div>
      
      <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs text-gray-400 uppercase bg-black/60 border-b border-white/10">
              <tr>
                <th className="px-6 py-5 font-semibold tracking-wider">No</th>
                <th className="px-6 py-5 font-semibold tracking-wider">Nama Produk</th>
                <th className="px-6 py-5 font-semibold tracking-wider">Kategori</th>
                <th className="px-6 py-5 font-semibold tracking-wider">Harga</th>
                <th className="px-6 py-5 font-semibold tracking-wider">Stok</th>
                <th className="px-6 py-5 font-semibold tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500 font-light">Belum ada data yang tersimpan di sistem.</td>
                </tr>
              ) : (
                data.map((produk, index) => (
                  <tr key={produk.id} className="hover:bg-white/5 transition duration-200">
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-white">{produk.namaProduk}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs border border-white/10">{produk.kategori}</span>
                    </td>
                    <td className="px-6 py-4">{formatRupiah(produk.harga)}</td>
                    <td className="px-6 py-4">{produk.stok}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(produk.id, produk.namaProduk)}
                        className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all text-xs font-bold border border-red-500/20 hover:border-red-500 shadow-sm"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}