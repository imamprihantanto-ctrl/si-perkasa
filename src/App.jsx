import React, { useState, useEffect } from 'react';
import { Camera, Send, Image as ImageIcon, LayoutDashboard, Settings, Save, Check, Loader2, ShieldCheck, Trash2, Bell } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// Konfigurasi Database (Nanti ganti URL dan KEY dengan milik Bapak)
const supabase = createClient('https://GANTI_DENGAN_URL_SUPABASE_BAPAK.supabase.co', 'GANTI_DENGAN_KEY_SUPABASE_BAPAK');

export default function App() {
  const [tab, setTab] = useState('lapor');
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notif, setNotif] = useState(null);

  // Data dummy agar preview tidak blank sebelum database terkoneksi
  const demoData = [{
    id: 1, nomor_tiket: 'LPK-8821', lokasi: 'Blok Hunian A1', urgensi: '🚨 Darurat',
    deskripsi: 'Lampu koridor padam, membahayakan pengawasan malam.', kategori: 'Kelistrikan'
  }];

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data } = await supabase.from('laporan').select('*').order('created_at', { ascending: false });
      if (data && data.length > 0) setLaporan(data);
      else setLaporan(demoData);
    } catch (err) {
      setLaporan(demoData);
    } finally {
      setLoading(false);
    }
  };

  const handleSimpan = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setNotif("Laporan Terkirim!");
      setTab('admin');
      setTimeout(() => setNotif(null), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 pb-32">
      {notif && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] bg-white border border-emerald-100 shadow-2xl px-6 py-4 rounded-3xl flex items-center gap-4">
          <div className="bg-emerald-500 p-2 rounded-full text-white"><Check size={18} /></div>
          <span className="font-bold text-sm">{notif}</span>
        </div>
      )}

      {/* Header Modern Navy */}
      <header className="bg-[#0F172A] text-white px-6 py-10 rounded-b-[3.5rem] shadow-2xl">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
             <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl">
                <ShieldCheck className="text-cyan-400" size={28}/>
             </div>
             <div>
                <h1 className="text-2xl font-black italic tracking-tighter uppercase">SI-PERKASA</h1>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Lapas IIB Klaten</p>
             </div>
          </div>
        </div>
      </header>

      {/* Konten Menu */}
      <main className="max-w-xl mx-auto p-5 -mt-8">
        {tab === 'lapor' && (
          <div className="bg-white p-8 rounded-[3rem] shadow-xl space-y-6">
            <h2 className="text-xl font-black">Buat Laporan</h2>
            <form onSubmit={handleSimpan} className="space-y-4">
              <input required placeholder="Nama Petugas" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-indigo-500 font-bold" />
              <input required placeholder="Lokasi (Contoh: Area Dapur)" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-indigo-500 font-bold" />
              <textarea required placeholder="Jelaskan kendala..." rows="3" className="w-full p-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-indigo-500 font-medium"></textarea>
              <div className="w-full h-32 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center text-slate-400 bg-slate-50">
                   <ImageIcon size={32} />
                   <span className="text-[10px] font-bold mt-2 uppercase">Ambil Foto</span>
              </div>
              <button disabled={isSubmitting} className="w-full bg-[#4F46E5] text-white py-5 rounded-[2rem] font-black uppercase shadow-xl flex justify-center">
                {isSubmitting ? <Loader2 className="animate-spin"/> : "KIRIM SEKARANG"}
              </button>
            </form>
          </div>
        )}

        {tab === 'admin' && (
          <div className="space-y-6">
            <h2 className="text-xl font-black ml-2">Data Monitoring</h2>
            {laporan.map((item, index) => (
              <div key={index} className="bg-white rounded-[2.5rem] shadow-sm p-6 border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-black text-lg uppercase">{item.lokasi}</h4>
                  <span className="bg-red-500 text-white px-3 py-1 rounded-full text-[9px] font-black">{item.urgensi}</span>
                </div>
                <p className="text-sm text-slate-500 italic mb-4 p-4 bg-slate-50 rounded-xl">"{item.deskripsi}"</p>
                <button className="w-full bg-indigo-50 text-indigo-600 py-3 rounded-xl text-[10px] font-black uppercase">Hubungi WA Pelapor</button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Navigasi Bawah */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[85%] max-w-sm bg-[#0F172A]/95 backdrop-blur-xl p-4 flex justify-around items-center rounded-[2.5rem] shadow-2xl">
        <button onClick={() => setTab('lapor')} className={tab === 'lapor' ? 'text-white' : 'text-slate-500'}><Camera size={24} /></button>
        <button onClick={() => setTab('admin')} className={tab === 'admin' ? 'text-white' : 'text-slate-500'}><LayoutDashboard size={24} /></button>
      </nav>
    </div>
  );
}