// job-portal.data.js - skema dan data contoh Job Portal dan Rekrutmen (ATS) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  lowongan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["LOW1","Lowongan 1","Aktif"],
    ["LOW2","Lowongan 2","Nonaktif"]]),
  pelamar: _T("kode|nama|lowongan_id:ref:lowongan|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEL2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  lamaran: _T("nomor|tgl:date|nama|pelamar_id:ref:pelamar|jenis:option:Online,Walkin|skor:number|status:option:Masuk,Seleksi,Diterima", [
    ["LAM-001/2026","2026-11-28","Lamaran 1",1,"Online",10,"Masuk"],
    ["LAM-002/2026","2026-12-01","Lamaran 2",2,"Walkin",20,"Seleksi"]])
};
