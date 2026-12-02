// rental-kendaraan.data.js - skema dan data contoh Rental Kendaraan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kendaraan: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["KEN1","Avanza B 1234 XY",10,25000,"Aktif"],
    ["KEN2","Brio D 5678 ZZ",20,40000,"Nonaktif"]]),
  penyewa: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEN2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  sewa: _T("nomor|tgl:date|nama|penyewa_id:ref:penyewa|kendaraan_id:ref:kendaraan|hari:number|tarif:rp|status:option:Dipesan,Berjalan,Kembali,Batal", [
    ["SEW-001/2026","2026-11-28","Sewa 1",1,1,10,25000,"Dipesan"],
    ["SEW-002/2026","2026-12-01","Sewa 2",2,2,20,40000,"Berjalan"]])
};
