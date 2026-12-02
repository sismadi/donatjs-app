// transportasi-publik.data.js - skema dan data contoh Transportasi Publik (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  rute: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["RUT1","Rute 1",10,25000,"Aktif"],
    ["RUT2","Rute 2",20,40000,"Nonaktif"]]),
  penumpang: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEN2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  tiket: _T("nomor|tgl:date|nama|penumpang_id:ref:penumpang|rute_id:ref:rute|kursi:number|tarif:rp|status:option:Dipesan,Dibayar,Naik,Batal", [
    ["TIK-001/2026","2026-11-28","Tiket 1",1,1,10,25000,"Dipesan"],
    ["TIK-002/2026","2026-12-01","Tiket 2",2,2,20,40000,"Dibayar"]])
};
