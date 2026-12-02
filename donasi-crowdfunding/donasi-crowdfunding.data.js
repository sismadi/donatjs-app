// donasi-crowdfunding.data.js - skema dan data contoh Donasi dan Crowdfunding (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kampanye: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAM1","Kampanye 1","Aktif"],
    ["KAM2","Kampanye 2","Nonaktif"]]),
  donatur: _T("kode|nama|kampanye_id:ref:kampanye|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["DON1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["DON2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  donasi: _T("nomor|tgl:date|nama|donatur_id:ref:donatur|jenis:option:Tunai,Transfer|nominal:rp|status:option:Menunggu,Diterima", [
    ["DON-001/2026","2026-11-28","Donasi 1",1,"Tunai",50000,"Menunggu"],
    ["DON-002/2026","2026-12-01","Donasi 2",2,"Transfer",75000,"Diterima"]])
};
