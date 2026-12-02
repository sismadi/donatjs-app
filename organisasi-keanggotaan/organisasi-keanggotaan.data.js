// organisasi-keanggotaan.data.js - skema dan data contoh Manajemen Organisasi dan Keanggotaan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  bidang: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["BID1","Bidang 1","Aktif"],
    ["BID2","Bidang 2","Nonaktif"]]),
  anggota: _T("kode|nama|bidang_id:ref:bidang|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["ANG1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["ANG2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  iuran: _T("nomor|tgl:date|nama|anggota_id:ref:anggota|jenis:option:Bulanan,Tahunan|nominal:rp|status:option:Dicatat,Lunas", [
    ["IUR-001/2026","2026-11-28","Iuran 1",1,"Bulanan",50000,"Dicatat"],
    ["IUR-002/2026","2026-12-01","Iuran 2",2,"Tahunan",75000,"Lunas"]])
};
