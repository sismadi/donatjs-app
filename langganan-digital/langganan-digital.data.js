// langganan-digital.data.js - skema dan data contoh Langganan Digital (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  paket: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PAK1","Paket 1","Aktif"],
    ["PAK2","Paket 2","Nonaktif"]]),
  pelanggan: _T("kode|nama|paket_id:ref:paket|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEL2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  tagihan: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|jenis:option:Bulanan,Tahunan|nominal:rp|status:option:Menunggu,Lunas", [
    ["TAG-001/2026","2026-11-28","Tagihan 1",1,"Bulanan",50000,"Menunggu"],
    ["TAG-002/2026","2026-12-01","Tagihan 2",2,"Tahunan",75000,"Lunas"]])
};
