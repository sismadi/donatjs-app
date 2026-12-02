// research-data.data.js - skema dan data contoh Research Data Management (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  proyek: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Proyek 1","Aktif"],
    ["PRO2","Proyek 2","Nonaktif"]]),
  peneliti: _T("kode|nama|proyek_id:ref:proyek|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  dataset: _T("nomor|tgl:date|nama|peneliti_id:ref:peneliti|jenis:option:Mentah,Olahan|ukuran:number|status:option:Draf,Review,Terbit", [
    ["DAT-001/2026","2026-11-28","Dataset 1",1,"Mentah",10,"Draf"],
    ["DAT-002/2026","2026-12-01","Dataset 2",2,"Olahan",20,"Review"]])
};
