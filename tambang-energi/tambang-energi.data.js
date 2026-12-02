// tambang-energi.data.js - skema dan data contoh Tambang dan Energi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  komoditas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KOM1","Batubara","Aktif"],
    ["KOM2","Nikel","Nonaktif"]]),
  blok: _T("kode|nama|komoditas_id:ref:komoditas|lokasi|status:option:Aktif,Tutup", [
    ["BLO1","Blok 1",1,"Lokasi 1","Aktif"],
    ["BLO2","Blok 2",2,"Lokasi 2","Tutup"]]),
  produksi: _T("nomor|tgl:date|nama|blok_id:ref:blok|jenis:option:Ekstraksi,Angkut|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["PRO-001/2026","2026-11-28","Produksi 1",1,"Ekstraksi",50000,"Direncanakan"],
    ["PRO-002/2026","2026-12-01","Produksi 2",2,"Angkut",75000,"Berjalan"]])
};
