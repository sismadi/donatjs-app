// beasiswa.data.js - skema dan data contoh Manajemen Beasiswa (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  pendaftar: _T("kode|nama|program_id:ref:program|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  pengajuan: _T("nomor|tgl:date|nama|pendaftar_id:ref:pendaftar|jenis:option:Prestasi,Kurang-mampu|skor:number|status:option:Diajukan,Seleksi,Diterima", [
    ["PEN-001/2026","2026-11-28","Pengajuan 1",1,"Prestasi",10,"Diajukan"],
    ["PEN-002/2026","2026-12-01","Pengajuan 2",2,"Kurang-mampu",20,"Seleksi"]])
};
