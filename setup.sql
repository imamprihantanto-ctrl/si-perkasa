CREATE TABLE IF NOT EXISTS laporan (
  id bigint primary key generated always as identity,
  nomor_tiket text not null,
  nama_pelapor text not null,
  whatsapp_pelapor text not null,
  lokasi text not null,
  kategori text not null,
  deskripsi text not null,
  urgensi text not null,
  foto_url text,
  status text default 'Masuk',
  created_at timestamp with time zone default now()
);
ALTER TABLE laporan DISABLE ROW LEVEL SECURITY;