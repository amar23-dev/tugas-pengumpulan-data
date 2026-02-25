import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Produk {
  id: number;
  namaProduk: string;
  kategori: string;
  harga: number;
  stok: number;
}

export default function Dashboard() {
  const [data, setData] = useState<Produk[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- STATE UNTUK SMART SORTING ---
  const [sortConfig, setSortConfig] = useState<{ key: keyof Produk; direction: 'asc' | 'desc' } | null>(null);

  useEffect(() => {
    const dataTersimpan = JSON.parse(localStorage.getItem('dataProduk') || '[]');
    setData(dataTersimpan);
  }, []);

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka);
  };

  const totalProduk = data.length;
  const totalStok = data.reduce((sum, item) => sum + item.stok, 0);
  const totalAset = data.reduce((sum, item) => sum + (item.harga * item.stok), 0);

  const dataGrafik = data.reduce((acc: any[], item) => {
    const kategoriAda = acc.find(k => k.name === item.kategori);
    if (kategoriAda) {
      kategoriAda.Stok += item.stok;
    } else {
      acc.push({ name: item.kategori, Stok: item.stok });
    }
    return acc;
  }, []);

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
        Swal.fire({ title: 'Terhapus!', text: 'Data berhasil dihapus.', icon: 'success', background: '#1a1a1a', color: '#ffffff', confirmButtonColor: '#f43f5e' });
      }
    });
  };

  const handleEdit = (produk: Produk) => {
    Swal.fire({
      title: 'Edit Data Produk',
      html: `
        <div class="flex flex-col gap-4 mt-4 text-left">
          <div>
            <label class="text-xs text-gray-400 font-bold uppercase">Nama Produk</label>
            <input id="edit-nama" class="w-full px-4 py-3 mt-1 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-rose-500" value="${produk.namaProduk}">
          </div>
          <div>
            <label class="text-xs text-gray-400 font-bold uppercase">Kategori</label>
            <input id="edit-kat" class="w-full px-4 py-3 mt-1 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-rose-500" value="${produk.kategori}">
          </div>
          <div class="flex gap-4">
            <div class="w-1/2">
              <label class="text-xs text-gray-400 font-bold uppercase">Harga</label>
              <input id="edit-harga" type="number" class="w-full px-4 py-3 mt-1 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-rose-500" value="${produk.harga}">
            </div>
            <div class="w-1/2">
              <label class="text-xs text-gray-400 font-bold uppercase">Stok</label>
              <input id="edit-stok" type="number" class="w-full px-4 py-3 mt-1 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-rose-500" value="${produk.stok}">
            </div>
          </div>
        </div>
      `,
      background: '#1a1a1a',
      color: '#ffffff',
      showCancelButton: true,
      confirmButtonText: 'Simpan Perubahan',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#3f3f46',
      preConfirm: () => {
        const nama = (document.getElementById('edit-nama') as HTMLInputElement).value;
        const kat = (document.getElementById('edit-kat') as HTMLInputElement).value;
        const hrg = (document.getElementById('edit-harga') as HTMLInputElement).value;
        const stk = (document.getElementById('edit-stok') as HTMLInputElement).value;
        
        if (!nama || !kat || !hrg || !stk) {
          Swal.showValidationMessage('Semua kolom harus diisi!');
          return false;
        }
        return { namaProduk: nama, kategori: kat, harga: Number(hrg), stok: Number(stk) };
      }
    }).then((result: any) => {
      if (result.isConfirmed) {
        const updatedData = data.map(item => 
          item.id === produk.id ? { ...item, ...result.value } : item
        );
        setData(updatedData);
        localStorage.setItem('dataProduk', JSON.stringify(updatedData));
        Swal.fire({ title: 'Berhasil!', text: 'Data produk telah diperbarui.', icon: 'success', background: '#1a1a1a', color: '#ffffff', confirmButtonColor: '#f43f5e' });
      }
    });
  };

  const handleExportCSV = () => {
    if (data.length === 0) return Swal.fire({ title: 'Kosong!', text: 'Tidak ada data.', icon: 'info', background: '#1a1a1a', color: '#ffffff', confirmButtonColor: '#f43f5e' });
    const headers = ['ID', 'Nama Produk', 'Kategori', 'Harga', 'Stok'];
    const csvRows = [headers.join(','), ...data.map(item => `${item.id},"${item.namaProduk}","${item.kategori}",${item.harga},${item.stok}`)];
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' }));
    link.setAttribute('download', 'Data_Inventaris_AMR.csv');
    document.body.appendChild(link); link.click(); document.body.removeChild(link);
  };

  // --- LOGIKA PENGURUTAN (SMART SORTING) ---
  const requestSort = (key: keyof Produk) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Gabungan Pencarian dan Pengurutan Data
  const filteredAndSortedData = [...data]
    .filter((produk) => 
      produk.namaProduk.toLowerCase().includes(searchQuery.toLowerCase()) ||
      produk.kategori.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortConfig) return 0;
      const { key, direction } = sortConfig;
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

  // Ikon Panah untuk Header Tabel
  const getSortIcon = (key: keyof Produk) => {
    if (!sortConfig || sortConfig.key !== key) return ' ↕️';
    return sortConfig.direction === 'asc' ? ' 🔼' : ' 🔽';
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      
      {/* HEADER & EXPORT BUTTON */}
      <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
        <div>
          <h2 className="text-4xl font-bold text-white tracking-tight">Katalog Data</h2>
          <p className="text-gray-400 mt-2 font-light tracking-wide">Pantau metrik, cari barang, dan kelola inventaris.</p>
        </div>
        <button onClick={handleExportCSV} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-widest text-xs rounded-lg shadow-[0_0_15px_rgba(5,150,105,0.4)] transition-all duration-300">
          Export ke CSV
        </button>
      </div>

      {/* KARTU STATISTIK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Total Macam Produk</h3>
          <p className="text-4xl font-black text-white">{totalProduk} <span className="text-sm font-medium text-gray-500">Item</span></p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Total Stok Tersedia</h3>
          <p className="text-4xl font-black text-blue-400">{totalStok} <span className="text-sm font-medium text-gray-500">Unit</span></p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-xl hover:bg-white/10 transition-colors">
          <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Estimasi Nilai Aset</h3>
          <p className="text-3xl font-black text-emerald-400">{formatRupiah(totalAset)}</p>
        </div>
      </div>

      {/* GRAFIK VISUAL (Tampil jika ada data) */}
      {data.length > 0 && (
        <div className="bg-black/50 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl mb-8">
          <h3 className="text-white font-bold mb-6 tracking-wide">Distribusi Stok per Kategori</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataGrafik}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#f43f5e', fontWeight: 'bold' }}
                />
                <Bar dataKey="Stok" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* SEARCH BAR */}
      <div className="mb-6">
        <input 
          type="text" 
          placeholder="Cari nama produk atau kategori..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-1/2 px-5 py-3 bg-black/40 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all shadow-lg backdrop-blur-md"
        />
      </div>
      
      {/* TABEL DATA */}
      <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="text-xs text-rose-400 uppercase bg-black/60 border-b border-white/10 select-none">
              <tr>
                <th className="px-6 py-5 font-semibold tracking-wider">No</th>
                
                {/* HEADER TABEL YANG BISA DIKLIK */}
                <th className="px-6 py-5 font-semibold tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => requestSort('namaProduk')}>
                  Nama Produk <span className="text-[10px] opacity-70">{getSortIcon('namaProduk')}</span>
                </th>
                <th className="px-6 py-5 font-semibold tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => requestSort('kategori')}>
                  Kategori <span className="text-[10px] opacity-70">{getSortIcon('kategori')}</span>
                </th>
                <th className="px-6 py-5 font-semibold tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => requestSort('harga')}>
                  Harga <span className="text-[10px] opacity-70">{getSortIcon('harga')}</span>
                </th>
                <th className="px-6 py-5 font-semibold tracking-wider cursor-pointer hover:text-white transition-colors" onClick={() => requestSort('stok')}>
                  Stok <span className="text-[10px] opacity-70">{getSortIcon('stok')}</span>
                </th>
                
                <th className="px-6 py-5 font-semibold tracking-wider text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredAndSortedData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500 font-light">
                    {data.length === 0 ? "Belum ada data yang tersimpan di sistem." : "Produk tidak ditemukan."}
                  </td>
                </tr>
              ) : (
                filteredAndSortedData.map((produk, index) => (
                  <tr key={produk.id} className="hover:bg-white/5 transition duration-200">
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-white">{produk.namaProduk}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-xs border border-white/10">{produk.kategori}</span>
                    </td>
                    <td className="px-6 py-4 text-emerald-400 font-medium">{formatRupiah(produk.harga)}</td>
                    
                    <td className="px-6 py-4">
                      {produk.stok <= 5 ? (
                        <div className="flex items-center gap-2">
                          <span className="text-rose-500 font-bold text-base">{produk.stok}</span>
                          <span className="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded text-[10px] font-bold uppercase tracking-wider animate-pulse">Kritis</span>
                        </div>
                      ) : (
                        <span className="text-white font-medium">{produk.stok}</span>
                      )}
                    </td>

                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button onClick={() => handleEdit(produk)} className="px-4 py-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg transition-all text-xs font-bold border border-blue-500/20 hover:border-blue-500 shadow-sm">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(produk.id, produk.namaProduk)} className="px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-all text-xs font-bold border border-red-500/20 hover:border-red-500 shadow-sm">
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