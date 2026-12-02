// kos-sewa.data.js - skema dan data contoh Manajemen Kos dan Sewa Properti (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  blok: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["BLO1","Blok A","Aktif"],
    ["BLO2","Blok B","Nonaktif"]]),
  kamar: _T("kode|nama|blok_id:ref:blok|lokasi|status:option:Terisi,Kosong", [
    ["KAM1","Kamar A1",1,"Lokasi 1","Terisi"],
    ["KAM2","Kamar B2",2,"Lokasi 2","Kosong"]]),
  sewa: _T("nomor|tgl:date|nama|kamar_id:ref:kamar|jenis:option:Bulanan,Tahunan|biaya:rp|status:option:Ditagih,Lunas", [
    ["SEW-001/2026","2026-11-28","Sewa 1",1,"Bulanan",50000,"Ditagih"],
    ["SEW-002/2026","2026-12-01","Sewa 2",2,"Tahunan",75000,"Lunas"]])
};
