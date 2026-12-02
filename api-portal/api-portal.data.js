// api-portal.data.js - skema dan data contoh API Gateway dan Developer Portal (Dokumentasi) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  api: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["API1","Api 1","Aktif"],
    ["API2","Api 2","Nonaktif"]]),
  endpoint: _T("nomor|tgl:date|nama|penulis|api_id:ref:api|status:option:Draf,Terbit", [
    ["END-001/2026","2026-11-28","Endpoint 1","Budi Santoso",1,"Draf"],
    ["END-002/2026","2026-12-01","Endpoint 2","Siti Aminah",2,"Terbit"]]),
  contoh: _T("endpoint_id:ref:endpoint|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Contoh")
};
