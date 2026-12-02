// plagiarisme.data.js - skema dan data contoh Pengecekan Plagiarisme (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  koleksi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KOL1","Koleksi 1","Aktif"],
    ["KOL2","Koleksi 2","Nonaktif"]]),
  penulis: _T("kode|nama|koleksi_id:ref:koleksi|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  pengecekan: _T("nomor|tgl:date|nama|penulis_id:ref:penulis|jenis:option:Skripsi,Jurnal|kemiripan:number|status:option:Antre,Selesai", [
    ["PEN-001/2026","2026-11-28","Pengecekan 1",1,"Skripsi",10,"Antre"],
    ["PEN-002/2026","2026-12-01","Pengecekan 2",2,"Jurnal",20,"Selesai"]])
};
