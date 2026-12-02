// website-builder.data.js - skema dan data contoh Website Builder (Konten Halaman) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  situs: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SIT1","Situs 1","Aktif"],
    ["SIT2","Situs 2","Nonaktif"]]),
  halaman: _T("nomor|tgl:date|nama|penulis|situs_id:ref:situs|status:option:Draf,Terbit", [
    ["HAL-001/2026","2026-11-28","Halaman 1","Budi Santoso",1,"Draf"],
    ["HAL-002/2026","2026-12-01","Halaman 2","Siti Aminah",2,"Terbit"]]),
  blok: _T("halaman_id:ref:halaman|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Blok")
};
