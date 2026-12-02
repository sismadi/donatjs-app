// bi-dashboard.data.js - skema dan data contoh BI dan Dashboard Visualisasi Data (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  sumber: _T("kode|nama|jenis:option:Internal,Eksternal|status:option:Aktif,Nonaktif", [
    ["SUM1","Sumber 1","Internal","Aktif"],
    ["SUM2","Sumber 2","Eksternal","Nonaktif"]]),
  metrik: _T("nomor|tgl:date|nama|sumber_id:ref:sumber|nilai:number|status:option:Draf,Valid", [
    ["MET-001/2026","2026-11-28","Metrik 1",1,10,"Draf"],
    ["MET-002/2026","2026-12-01","Metrik 2",2,20,"Valid"]])
};
