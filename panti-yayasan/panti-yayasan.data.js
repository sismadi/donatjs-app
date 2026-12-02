// panti-yayasan.data.js - skema dan data contoh Manajemen Panti dan Yayasan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  penghuni: _T("kode|nama|program_id:ref:program|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  bantuan: _T("nomor|tgl:date|nama|penghuni_id:ref:penghuni|jenis:option:Uang,Barang|nominal:rp|status:option:Dicatat,Diverifikasi", [
    ["BAN-001/2026","2026-11-28","Bantuan 1",1,"Uang",50000,"Dicatat"],
    ["BAN-002/2026","2026-12-01","Bantuan 2",2,"Barang",75000,"Diverifikasi"]])
};
