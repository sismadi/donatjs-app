// fitness-tracker.data.js - skema dan data contoh Fitness Tracker (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  latihan: _T("kode|nama|kategori:option:Kardio,Beban,Peregangan|kalori:number|status:option:Aktif,Nonaktif", [
    ["LAT1","Lari Pagi","Kardio",10,"Aktif"],
    ["LAT2","Angkat Beban","Beban",20,"Nonaktif"]]),
  sesi: _T("nomor|tgl:date|nama|latihan_id:ref:latihan|durasi:number|status:option:Rencana,Selesai", [
    ["SES-001/2026","2026-11-28","Sesi 1",1,10,"Rencana"],
    ["SES-002/2026","2026-12-01","Sesi 2",2,20,"Selesai"]])
};
