// daycare.data.js - skema dan data contoh Penitipan Anak (Daycare) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kelas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KEL1","Kelas 1","Aktif"],
    ["KEL2","Kelas 2","Nonaktif"]]),
  anak: _T("kode|nama|kelas_id:ref:kelas|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["ANA1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["ANA2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kehadiran: _T("nomor|tgl:date|nama|anak_id:ref:anak|jenis:option:Penitipan,Penjemputan|biaya:rp|status:option:Dicatat,Dibayar", [
    ["KEH-001/2026","2026-11-28","Kehadiran 1",1,"Penitipan",50000,"Dicatat"],
    ["KEH-002/2026","2026-12-01","Kehadiran 2",2,"Penjemputan",75000,"Dibayar"]])
};
