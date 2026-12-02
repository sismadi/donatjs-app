// portal-alumni.data.js - skema dan data contoh Portal Alumni (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  angkatan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["ANG1","2015","Aktif"],
    ["ANG2","2018","Nonaktif"]]),
  alumni: _T("kode|nama|angkatan_id:ref:angkatan|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["ALU1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["ALU2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kontribusi: _T("nomor|tgl:date|nama|alumni_id:ref:alumni|jenis:option:Donasi,Mentoring,Acara|nominal:rp|status:option:Dicatat,Diverifikasi", [
    ["KON-001/2026","2026-11-28","Kontribusi 1",1,"Donasi",50000,"Dicatat"],
    ["KON-002/2026","2026-12-01","Kontribusi 2",2,"Mentoring",75000,"Diverifikasi"]])
};
