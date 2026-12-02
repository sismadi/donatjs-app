// reservasi-hotel.data.js - skema dan data contoh Reservasi Hotel (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kamar: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["KAM1","Deluxe 101",10,25000,"Aktif"],
    ["KAM2","Suite 201",20,40000,"Nonaktif"]]),
  tamu: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["TAM1","Budi Santoso","0812-0000-0001","Aktif"],
    ["TAM2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  reservasi: _T("nomor|tgl:date|nama|tamu_id:ref:tamu|kamar_id:ref:kamar|malam:number|tarif:rp|status:option:Dipesan,Checkin,Checkout,Batal", [
    ["RES-001/2026","2026-11-28","Reservasi 1",1,1,10,25000,"Dipesan"],
    ["RES-002/2026","2026-12-01","Reservasi 2",2,2,20,40000,"Checkin"]])
};
