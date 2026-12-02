// manajemen-legal.data.js - skema dan data contoh Manajemen Legal dan Kasus (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  perkara: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PER1","Perdata","Aktif"],
    ["PER2","Ketenagakerjaan","Nonaktif"]]),
  kasus: _T("nomor|tgl:date|nama|pengaju|perkara_id:ref:perkara|prioritas:option:Rendah,Sedang,Tinggi|status:option:Dibuka,Proses,Ditutup", [
    ["KAS-001/2026","2026-11-28","Kasus 1","Budi Santoso",1,"Rendah","Dibuka"],
    ["KAS-002/2026","2026-12-01","Kasus 2","Siti Aminah",2,"Sedang","Proses"]]),
  tindak_kasus: _T("kasus_id:ref:kasus|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
