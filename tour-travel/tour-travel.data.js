// tour-travel.data.js - skema dan data contoh Wisata, Tour dan Travel Booking (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  paket: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["PAK1","Paket 1",10,25000,"Aktif"],
    ["PAK2","Paket 2",20,40000,"Nonaktif"]]),
  peserta: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PES1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PES2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  booking: _T("nomor|tgl:date|nama|peserta_id:ref:peserta|paket_id:ref:paket|orang:number|tarif:rp|status:option:Dipesan,Dibayar,Berangkat,Batal", [
    ["BOO-001/2026","2026-11-28","Booking 1",1,1,10,25000,"Dipesan"],
    ["BOO-002/2026","2026-12-01","Booking 2",2,2,20,40000,"Dibayar"]])
};
