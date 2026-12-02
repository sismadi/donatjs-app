// perikanan.data.js - skema dan data contoh Manajemen Perikanan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  komoditas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KOM1","Lele","Aktif"],
    ["KOM2","Nila","Nonaktif"]]),
  kolam: _T("kode|nama|komoditas_id:ref:komoditas|lokasi|status:option:Aktif,Kosong", [
    ["KOL1","Kolam A1",1,"Lokasi 1","Aktif"],
    ["KOL2","Kolam B2",2,"Lokasi 2","Kosong"]]),
  kegiatan: _T("nomor|tgl:date|nama|kolam_id:ref:kolam|jenis:option:Pakan,Panen,Perawatan|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["KEG-001/2026","2026-11-28","Kegiatan 1",1,"Pakan",50000,"Direncanakan"],
    ["KEG-002/2026","2026-12-01","Kegiatan 2",2,"Panen",75000,"Berjalan"]])
};
