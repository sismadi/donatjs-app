// affiliate-referral.data.js - skema dan data contoh Affiliate dan Referral (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  afiliator: _T("kode|nama|program_id:ref:program|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["AFI1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["AFI2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  komisi: _T("nomor|tgl:date|nama|afiliator_id:ref:afiliator|jenis:option:Klik,Penjualan|komisi:rp|status:option:Menunggu,Dibayar", [
    ["KOM-001/2026","2026-11-28","Komisi 1",1,"Klik",50000,"Menunggu"],
    ["KOM-002/2026","2026-12-01","Komisi 2",2,"Penjualan",75000,"Dibayar"]])
};
