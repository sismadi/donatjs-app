// cbt-ujian.data.js - skema dan data contoh CBT dan Ujian Online (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  ujian: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["UJI1","Ujian 1","Aktif"],
    ["UJI2","Ujian 2","Nonaktif"]]),
  peserta: _T("kode|nama|ujian_id:ref:ujian|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PES1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PES2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  hasil: _T("nomor|tgl:date|nama|peserta_id:ref:peserta|jenis:option:Reguler,Remedial|skor:number|status:option:Terdaftar,Dinilai", [
    ["HAS-001/2026","2026-11-28","Hasil 1",1,"Reguler",10,"Terdaftar"],
    ["HAS-002/2026","2026-12-01","Hasil 2",2,"Remedial",20,"Dinilai"]])
};
