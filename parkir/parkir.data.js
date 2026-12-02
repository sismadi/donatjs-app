// parkir.data.js - skema dan data contoh aplikasi Parkir (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
// Relasi: karcis -> area, kendaraan (kendaraan langganan; kosong untuk tamu). Alur karcis: Masuk > Keluar.
// Biaya = jam x tarif (appHitung.biaya): jam dan tarif diisi per karcis, tarif tidak diambil otomatis dari master.
var datasetVersi = "2026-11-30a";

var dataset = {
  // master (kendaraan: kolom nama berisi plat nomor)
  area: _T("kode|nama|kapasitas:number|status:option:Aktif,Nonaktif", [["AR1", "Lantai 1", 50, "Aktif"], ["AR2", "Basement", 80, "Aktif"]]),
  kendaraan: _T("kode|nama|jenis:option:Motor,Mobil|pemilik|status:option:Aktif,Nonaktif", [
    ["KD1", "D 1234 AB", "Mobil", "Budi Santoso", "Aktif"], ["KD2", "B 9999 ZZ", "Motor", "Siti Aminah", "Aktif"]]),

  // transaksi: alur Masuk > Keluar; jam (lama parkir) diisi saat keluar
  karcis: _T("nomor|tgl:date|plat|jenis:option:Motor,Mobil|area_id:ref:area|kendaraan_id:ref:kendaraan|jam:number|tarif:rp|status:option:Masuk,Keluar", [
    ["P-001", "2026-11-30", "D 1234 AB", "Mobil", 1, 1, 2, 5000, "Keluar"], ["P-002", "2026-11-30", "B 5678 CD", "Motor", 2, "", 0, 2000, "Masuk"]])
};
