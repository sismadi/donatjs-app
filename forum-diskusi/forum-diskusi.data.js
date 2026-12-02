// forum-diskusi.data.js - skema dan data contoh Forum Diskusi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  topik: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["TOP1","Topik 1","Aktif"],
    ["TOP2","Topik 2","Nonaktif"]]),
  utas: _T("nomor|tgl:date|nama|penulis|topik_id:ref:topik|status:option:Draf,Moderasi,Tayang", [
    ["UTA-001/2026","2026-11-28","Utas 1","Budi Santoso",1,"Draf"],
    ["UTA-002/2026","2026-12-01","Utas 2","Siti Aminah",2,"Moderasi"]]),
  balasan: _T("utas_id:ref:utas|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Balasan")
};
