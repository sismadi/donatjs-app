// uji-klinis.data.js - skema dan data contoh Manajemen Uji Klinis (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  studi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["STU1","Studi 1","Aktif"],
    ["STU2","Studi 2","Nonaktif"]]),
  subjek: _T("kode|nama|studi_id:ref:studi|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["SUB1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["SUB2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kunjungan: _T("nomor|tgl:date|nama|subjek_id:ref:subjek|jenis:option:Skrining,Tindak-lanjut|skor:number|status:option:Dijadwalkan,Selesai", [
    ["KUN-001/2026","2026-11-28","Kunjungan 1",1,"Skrining",10,"Dijadwalkan"],
    ["KUN-002/2026","2026-12-01","Kunjungan 2",2,"Tindak-lanjut",20,"Selesai"]])
};
