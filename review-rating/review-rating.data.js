// review-rating.data.js - skema dan data contoh Review dan Rating (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  produk: _T("kode|nama|kategori|status:option:Aktif,Nonaktif", [
    ["PRO1","Produk 1","Kategori 1","Aktif"],
    ["PRO2","Produk 2","Kategori 2","Nonaktif"]]),
  ulasan: _T("nomor|tgl:date|nama|produk_id:ref:produk|reviewer|rating:option:1,2,3,4,5|status:option:Menunggu,Disetujui,Ditolak", [
    ["ULA-001/2026","2026-11-28","Ulasan 1",1,"Reviewer 1","5","Menunggu"],
    ["ULA-002/2026","2026-12-01","Ulasan 2",2,"Reviewer 2","3","Disetujui"]])
};
