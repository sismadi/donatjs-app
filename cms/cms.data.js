// cms.data.js - skema dan data contoh CMS (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  seksi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SEK1","Seksi 1","Aktif"],
    ["SEK2","Seksi 2","Nonaktif"]]),
  artikel: _T("nomor|tgl:date|nama|penulis|seksi_id:ref:seksi|status:option:Draf,Review,Terbit", [
    ["ART-001/2026","2026-11-28","Artikel 1","Budi Santoso",1,"Draf"],
    ["ART-002/2026","2026-12-01","Artikel 2","Siti Aminah",2,"Review"]]),
  halaman: _T("nomor|tgl:date|nama|status:option:Draf,Terbit", [
    ["HAL-001/2026","2026-11-28","Halaman 1","Draf"],
    ["HAL-002/2026","2026-12-01","Halaman 2","Terbit"]]),
  revisi: _T("artikel_id:ref:artikel|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Revisi")
};
