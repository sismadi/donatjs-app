// email-marketing.data.js - skema dan data contoh Email Marketing dan Newsletter (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  daftar: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["DAF1","Daftar 1","Aktif"],
    ["DAF2","Daftar 2","Nonaktif"]]),
  kampanye: _T("nomor|tgl:date|nama|penulis|daftar_id:ref:daftar|status:option:Draf,Terjadwal,Terkirim", [
    ["KAM-001/2026","2026-11-28","Kampanye 1","Budi Santoso",1,"Draf"],
    ["KAM-002/2026","2026-12-01","Kampanye 2","Siti Aminah",2,"Terjadwal"]]),
  penerima: _T("kampanye_id:ref:kampanye|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Penerima")
};
