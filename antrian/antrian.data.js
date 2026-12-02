// antrian.data.js - skema dan data contoh aplikasi Antrian (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
// Relasi: loket -> layanan. tiket -> layanan, loket. Alur tiket: Menunggu > Dipanggil > Selesai.
var datasetVersi = "2026-11-30a";

var dataset = {
  // master
  layanan: _T("kode|nama|awalan|status:option:Aktif,Nonaktif", [["L01", "Pelayanan Umum", "A", "Aktif"], ["L02", "Pelayanan Khusus", "B", "Aktif"]]),
  loket: _T("kode|nama|layanan_id:ref:layanan|status:option:Buka,Tutup", [["LK1", "Loket 1", 1, "Buka"], ["LK2", "Loket 2", 2, "Buka"]]),

  // transaksi: alur Menunggu > Dipanggil > Selesai; loket_id kosong sampai tiket dipanggil
  tiket: _T("nomor|tgl:date|layanan_id:ref:layanan|loket_id:ref:loket|nama|status:option:Menunggu,Dipanggil,Selesai", [
    ["A-001", "2026-11-30", 1, 1, "Budi Santoso", "Selesai"], ["B-001", "2026-11-30", 2, "", "Siti Aminah", "Menunggu"]])
};
