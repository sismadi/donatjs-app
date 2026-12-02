// monitoring-analytics.data.js - skema dan data contoh Monitoring dan Analytics (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  sumber: _T("kode|nama|jenis:option:Aplikasi,Server|status:option:Aktif,Nonaktif", [
    ["SUM1","Sumber 1","Aplikasi","Aktif"],
    ["SUM2","Sumber 2","Server","Nonaktif"]]),
  peringatan: _T("nomor|tgl:date|nama|sumber_id:ref:sumber|tingkat:option:Info,Peringatan,Kritis|status:option:Baru,Ditangani,Selesai", [
    ["PER-001/2026","2026-11-28","Peringatan 1",1,"Info","Baru"],
    ["PER-002/2026","2026-12-01","Peringatan 2",2,"Peringatan","Ditangani"]])
};
