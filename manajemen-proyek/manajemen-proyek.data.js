// manajemen-proyek.data.js - skema dan data contoh Manajemen Proyek (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  proyek: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Website Baru","Aktif"],
    ["PRO2","Aplikasi Internal","Nonaktif"]]),
  tugas: _T("nomor|tgl:date|nama|pengaju|proyek_id:ref:proyek|prioritas:option:Rendah,Sedang,Tinggi|status:option:Todo,Dikerjakan,Selesai", [
    ["TUG-001/2026","2026-11-28","Tugas 1","Budi Santoso",1,"Rendah","Todo"],
    ["TUG-002/2026","2026-12-01","Tugas 2","Siti Aminah",2,"Sedang","Dikerjakan"]]),
  tindak_tugas: _T("tugas_id:ref:tugas|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
