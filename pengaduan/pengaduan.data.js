// pengaduan.data.js - skema dan data contoh Pengaduan Masyarakat (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAT1","Infrastruktur","Aktif"],
    ["KAT2","Kebersihan","Nonaktif"]]),
  pengaduan: _T("nomor|tgl:date|nama|pengaju|kategori_id:ref:kategori|prioritas:option:Rendah,Sedang,Tinggi|status:option:Masuk,Diproses,Selesai", [
    ["PEN-001/2026","2026-11-28","Pengaduan 1","Budi Santoso",1,"Rendah","Masuk"],
    ["PEN-002/2026","2026-12-01","Pengaduan 2","Siti Aminah",2,"Sedang","Diproses"]]),
  tindak_pengaduan: _T("pengaduan_id:ref:pengaduan|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
