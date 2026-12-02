// bansos.data.js - skema dan data contoh Manajemen Bansos (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  penerima: _T("kode|nama|program_id:ref:program|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  penyaluran: _T("nomor|tgl:date|nama|penerima_id:ref:penerima|jenis:option:Tunai,Sembako|nominal:rp|status:option:Dijadwalkan,Disalurkan", [
    ["PEN-001/2026","2026-11-28","Penyaluran 1",1,"Tunai",50000,"Dijadwalkan"],
    ["PEN-002/2026","2026-12-01","Penyaluran 2",2,"Sembako",75000,"Disalurkan"]])
};
