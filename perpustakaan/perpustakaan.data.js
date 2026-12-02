// perpustakaan.data.js - skema dan data contoh aplikasi Perpustakaan (helper _T ada di ../kit/dataset.js).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
// Relasi: buku -> kategori. peminjaman -> anggota. peminjaman <- peminjaman_item (rincian anak; item -> buku).
var datasetVersi = "2026-11-30a";

var dataset = {
  // master
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [["K01", "Fiksi", "Aktif"], ["K02", "Sains", "Aktif"]]),

  // data utama
  buku: _T("kode|nama|pengarang|kategori_id:ref:kategori|tahun:number|stok:number|status:option:Aktif,Nonaktif", [
    ["B001", "Buku Fiksi Contoh", "Penulis A", 1, 2015, 5, "Aktif"], ["B002", "Buku Sains Contoh", "Penulis B", 2, 2020, 3, "Aktif"]]),
  anggota: _T("kode|nama|telepon|tgl:date|status:option:Aktif,Nonaktif", [
    ["A001", "Budi Santoso", "0812-1111-2222", "2026-01-10", "Aktif"], ["A002", "Siti Aminah", "0813-3333-4444", "2026-02-15", "Aktif"]]),

  // transaksi: alur Dipinjam > Dikembalikan, daftar buku di tabel anak
  peminjaman: _T("nomor|tgl:date|anggota_id:ref:anggota|jatuh_tempo:date|denda:rp|status:option:Dipinjam,Dikembalikan", [
    ["PJ-001/2026", "2026-11-03", 1, "2026-11-10", 0, "Dikembalikan"], ["PJ-002/2026", "2026-11-25", 2, "2026-12-02", 0, "Dipinjam"]]),
  peminjaman_item: _T("peminjaman_id:ref:peminjaman|buku_id:ref:buku|jumlah:number", [
    [1, 1, 1], [2, 2, 2]], "Buku dipinjam")
};
