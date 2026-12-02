// blog-publishing.data.js - skema dan data contoh Blog dan Publishing (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAT1","Berita","Aktif"],
    ["KAT2","Opini","Nonaktif"]]),
  artikel: _T("nomor|tgl:date|nama|penulis|kategori_id:ref:kategori|status:option:Draf,Review,Terbit", [
    ["ART-001/2026","2026-11-28","Artikel 1","Budi Santoso",1,"Draf"],
    ["ART-002/2026","2026-12-01","Artikel 2","Siti Aminah",2,"Review"]]),
  komentar: _T("artikel_id:ref:artikel|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Komentar")
};
