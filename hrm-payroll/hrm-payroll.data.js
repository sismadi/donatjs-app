// hrm-payroll.data.js - skema dan data contoh HRM dan Payroll (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  unit: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["UNI1","Unit 1","Aktif"],
    ["UNI2","Unit 2","Nonaktif"]]),
  pegawai: _T("kode|nama|unit_id:ref:unit|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEG1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEG2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  gaji: _T("nomor|tgl:date|nama|pegawai_id:ref:pegawai|jenis:option:Bulanan,Bonus|nominal:rp|status:option:Draft,Dibayar", [
    ["GAJ-001/2026","2026-11-28","Gaji 1",1,"Bulanan",50000,"Draft"],
    ["GAJ-002/2026","2026-12-01","Gaji 2",2,"Bonus",75000,"Dibayar"]]),
  presensi: _T("nomor|tgl:date|nama|pegawai_id:ref:pegawai|jenis:option:Hadir,Izin,Sakit|status:option:Dicatat,Valid", [
    ["PRE-001/2026","2026-11-28","Presensi 1",1,"Hadir","Dicatat"],
    ["PRE-002/2026","2026-12-01","Presensi 2",2,"Izin","Valid"]])
};
