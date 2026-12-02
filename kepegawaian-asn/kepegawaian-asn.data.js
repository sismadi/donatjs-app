// kepegawaian-asn.data.js - skema dan data contoh Kepegawaian ASN dan e-Kinerja (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  unit: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["UNI1","Unit 1","Aktif"],
    ["UNI2","Unit 2","Nonaktif"]]),
  pegawai: _T("kode|nama|unit_id:ref:unit|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEG1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEG2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kinerja: _T("nomor|tgl:date|nama|pegawai_id:ref:pegawai|jenis:option:Bulanan,Tahunan|skor:number|status:option:Diajukan,Dinilai", [
    ["KIN-001/2026","2026-11-28","Kinerja 1",1,"Bulanan",10,"Diajukan"],
    ["KIN-002/2026","2026-12-01","Kinerja 2",2,"Tahunan",20,"Dinilai"]])
};
