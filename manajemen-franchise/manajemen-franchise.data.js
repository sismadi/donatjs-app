// manajemen-franchise.data.js - skema dan data contoh Manajemen Franchise (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  wilayah: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["WIL1","Wilayah 1","Aktif"],
    ["WIL2","Wilayah 2","Nonaktif"]]),
  gerai: _T("kode|nama|wilayah_id:ref:wilayah|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["GER1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["GER2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  royalti: _T("nomor|tgl:date|nama|gerai_id:ref:gerai|jenis:option:Royalti,Biaya|nominal:rp|status:option:Ditagih,Lunas", [
    ["ROY-001/2026","2026-11-28","Royalti 1",1,"Royalti",50000,"Ditagih"],
    ["ROY-002/2026","2026-12-01","Royalti 2",2,"Biaya",75000,"Lunas"]])
};
