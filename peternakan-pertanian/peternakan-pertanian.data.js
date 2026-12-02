// peternakan-pertanian.data.js - skema dan data contoh Peternakan dan Pertanian (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  komoditas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KOM1","Sapi","Aktif"],
    ["KOM2","Padi","Nonaktif"]]),
  lahan: _T("kode|nama|komoditas_id:ref:komoditas|lokasi|status:option:Aktif,Istirahat", [
    ["LAH1","Kandang 1",1,"Lokasi 1","Aktif"],
    ["LAH2","Sawah Utara",2,"Lokasi 2","Istirahat"]]),
  kegiatan: _T("nomor|tgl:date|nama|lahan_id:ref:lahan|jenis:option:Pakan,Vaksin,Panen,Pupuk|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["KEG-001/2026","2026-11-28","Kegiatan 1",1,"Pakan",50000,"Direncanakan"],
    ["KEG-002/2026","2026-12-01","Kegiatan 2",2,"Vaksin",75000,"Berjalan"]])
};
