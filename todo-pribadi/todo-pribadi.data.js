// todo-pribadi.data.js - skema dan data contoh To-Do Pribadi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  proyek: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PR1","Pekerjaan","Aktif"],
    ["PR2","Rumah","Aktif"]]),
  tugas: _T("nomor|nama|proyek_id:ref:proyek|tenggat:date|prioritas:option:Rendah,Sedang,Tinggi|status:option:Baru,Dikerjakan,Selesai", [
    ["T-001","Susun laporan bulanan",1,"2026-12-05","Tinggi","Dikerjakan"],
    ["T-002","Bayar listrik",2,"2026-12-10","Sedang","Baru"]])
};
