// klinik-hewan.data.js - skema dan data contoh Klinik Hewan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  spesies: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SPE1","Kucing","Aktif"],
    ["SPE2","Anjing","Nonaktif"]]),
  hewan: _T("kode|nama|spesies_id:ref:spesies|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["HEW1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["HEW2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  kunjungan: _T("nomor|tgl:date|nama|hewan_id:ref:hewan|jenis:option:Periksa,Vaksin,Operasi|biaya:rp|status:option:Dicatat,Dibayar", [
    ["KUN-001/2026","2026-11-28","Kunjungan 1",1,"Periksa",50000,"Dicatat"],
    ["KUN-002/2026","2026-12-01","Kunjungan 2",2,"Vaksin",75000,"Dibayar"]])
};
