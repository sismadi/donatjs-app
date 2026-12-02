// note-taking.data.js - skema dan data contoh Note-taking dan Mind Map (Catatan) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  buku: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["BUK1","Pekerjaan","Aktif"],
    ["BUK2","Pribadi","Nonaktif"]]),
  catatan: _T("nomor|tgl:date|nama|buku_id:ref:buku|isi:textarea|status:option:Draf,Final", [
    ["CAT-001/2026","2026-11-28","Catatan 1",1,"","Draf"],
    ["CAT-002/2026","2026-12-01","Catatan 2",2,"","Final"]])
};
