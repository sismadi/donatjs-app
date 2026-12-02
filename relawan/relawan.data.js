// relawan.data.js - skema dan data contoh Manajemen Relawan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  divisi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["DIV1","Divisi 1","Aktif"],
    ["DIV2","Divisi 2","Nonaktif"]]),
  relawan: _T("kode|nama|divisi_id:ref:divisi|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["REL1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["REL2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  penugasan: _T("nomor|tgl:date|nama|relawan_id:ref:relawan|jenis:option:Lapangan,Administrasi|jam:number|status:option:Ditugaskan,Selesai", [
    ["PEN-001/2026","2026-11-28","Penugasan 1",1,"Lapangan",10,"Ditugaskan"],
    ["PEN-002/2026","2026-12-01","Penugasan 2",2,"Administrasi",20,"Selesai"]])
};
