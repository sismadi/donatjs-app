// chatbot-builder.data.js - skema dan data contoh Chatbot dan Customer Service Builder (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  topik: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["TOP1","Topik 1","Aktif"],
    ["TOP2","Topik 2","Nonaktif"]]),
  skenario: _T("nomor|tgl:date|nama|penulis|topik_id:ref:topik|status:option:Draf,Aktif", [
    ["SKE-001/2026","2026-11-28","Skenario 1","Budi Santoso",1,"Draf"],
    ["SKE-002/2026","2026-12-01","Skenario 2","Siti Aminah",2,"Aktif"]]),
  langkah: _T("skenario_id:ref:skenario|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Langkah")
};
