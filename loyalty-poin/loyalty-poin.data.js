// loyalty-poin.data.js - skema dan data contoh Loyalty, Poin dan Kupon (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  level: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["LEV1","Silver","Aktif"],
    ["LEV2","Gold","Nonaktif"]]),
  member: _T("kode|nama|level_id:ref:level|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["MEM1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["MEM2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  transaksi: _T("nomor|tgl:date|nama|member_id:ref:member|jenis:option:Tambah,Tukar|poin:number|status:option:Dicatat,Valid", [
    ["TRA-001/2026","2026-11-28","Transaksi 1",1,"Tambah",10,"Dicatat"],
    ["TRA-002/2026","2026-12-01","Transaksi 2",2,"Tukar",20,"Valid"]])
};
