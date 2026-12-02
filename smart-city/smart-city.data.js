// smart-city.data.js - skema dan data contoh Smart City Dashboard (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  sektor: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SEK1","Sektor 1","Aktif"],
    ["SEK2","Sektor 2","Nonaktif"]]),
  titik: _T("kode|nama|sektor_id:ref:sektor|lokasi|status:option:Normal,Siaga", [
    ["TIT1","Titik 1",1,"Lokasi 1","Normal"],
    ["TIT2","Titik 2",2,"Lokasi 2","Siaga"]]),
  laporan: _T("nomor|tgl:date|nama|titik_id:ref:titik|jenis:option:Lalu-lintas,Lingkungan,Keamanan|biaya:rp|status:option:Baru,Ditangani,Selesai", [
    ["LAP-001/2026","2026-11-28","Laporan 1",1,"Lalu-lintas",50000,"Baru"],
    ["LAP-002/2026","2026-12-01","Laporan 2",2,"Lingkungan",75000,"Ditangani"]])
};
