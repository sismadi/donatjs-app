// donor-darah.data.js - skema dan data contoh Donor Darah (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  golongan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["GOL1","A","Aktif"],
    ["GOL2","O","Nonaktif"]]),
  donor: _T("kode|nama|golongan_id:ref:golongan|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["DON1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["DON2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  donasi: _T("nomor|tgl:date|nama|donor_id:ref:donor|jenis:option:Reguler,Darurat|volume:number|status:option:Dicatat,Diperiksa", [
    ["DON-001/2026","2026-11-28","Donasi 1",1,"Reguler",10,"Dicatat"],
    ["DON-002/2026","2026-12-01","Donasi 2",2,"Darurat",20,"Diperiksa"]])
};
