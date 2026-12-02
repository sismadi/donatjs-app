// manajemen-dokumen.data.js - skema dan data contoh Manajemen Dokumen dan Arsip (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAT1","Kategori 1","Aktif"],
    ["KAT2","Kategori 2","Nonaktif"]]),
  dokumen: _T("nomor|tgl:date|nama|penulis|kategori_id:ref:kategori|status:option:Draf,Disahkan,Arsip", [
    ["DOK-001/2026","2026-11-28","Dokumen 1","Budi Santoso",1,"Draf"],
    ["DOK-002/2026","2026-12-01","Dokumen 2","Siti Aminah",2,"Disahkan"]]),
  versi: _T("dokumen_id:ref:dokumen|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Versi")
};
