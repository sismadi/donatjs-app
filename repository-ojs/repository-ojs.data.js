// repository-ojs.data.js - skema dan data contoh Repository Institusi dan Jurnal (OJS) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jurnal: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JUR1","Jurnal 1","Aktif"],
    ["JUR2","Jurnal 2","Nonaktif"]]),
  naskah: _T("nomor|tgl:date|nama|penulis|jurnal_id:ref:jurnal|status:option:Diajukan,Review,Terbit", [
    ["NAS-001/2026","2026-11-28","Naskah 1","Budi Santoso",1,"Diajukan"],
    ["NAS-002/2026","2026-12-01","Naskah 2","Siti Aminah",2,"Review"]]),
  ulasan: _T("naskah_id:ref:naskah|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Ulasan")
};
