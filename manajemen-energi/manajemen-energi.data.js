// manajemen-energi.data.js - skema dan data contoh Manajemen Energi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  sumber: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SUM1","Listrik","Aktif"],
    ["SUM2","Air","Nonaktif"]]),
  meter: _T("kode|nama|sumber_id:ref:sumber|lokasi|status:option:Normal,Gangguan", [
    ["MET1","Meter Lantai 1",1,"Lokasi 1","Normal"],
    ["MET2","Meter Lantai 2",2,"Lokasi 2","Gangguan"]]),
  pembacaan: _T("nomor|tgl:date|nama|meter_id:ref:meter|jenis:option:Listrik,Air,Gas|biaya:rp|status:option:Dicatat,Diverifikasi", [
    ["PEM-001/2026","2026-11-28","Pembacaan 1",1,"Listrik",50000,"Dicatat"],
    ["PEM-002/2026","2026-12-01","Pembacaan 2",2,"Air",75000,"Diverifikasi"]])
};
