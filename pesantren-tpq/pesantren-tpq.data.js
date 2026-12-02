// pesantren-tpq.data.js - skema dan data contoh Pesantren dan Manajemen TPQ (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kelas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KEL1","Kelas 1","Aktif"],
    ["KEL2","Kelas 2","Nonaktif"]]),
  santri: _T("kode|nama|kelas_id:ref:kelas|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["SAN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["SAN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  penilaian: _T("nomor|tgl:date|nama|santri_id:ref:santri|jenis:option:Hafalan,Akademik|nilai:number|status:option:Dicatat,Dinilai", [
    ["PEN-001/2026","2026-11-28","Penilaian 1",1,"Hafalan",10,"Dicatat"],
    ["PEN-002/2026","2026-12-01","Penilaian 2",2,"Akademik",20,"Dinilai"]])
};
