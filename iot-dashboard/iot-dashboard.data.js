// iot-dashboard.data.js - skema dan data contoh IoT Dashboard dan Smart Home (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Jenis 1","Aktif"],
    ["JEN2","Jenis 2","Nonaktif"]]),
  perangkat: _T("kode|nama|jenis_id:ref:jenis|lokasi|status:option:Online,Offline", [
    ["PER1","Perangkat 1",1,"Lokasi 1","Online"],
    ["PER2","Perangkat 2",2,"Lokasi 2","Offline"]]),
  pembacaan: _T("nomor|tgl:date|nama|perangkat_id:ref:perangkat|jenis:option:Suhu,Daya|biaya:rp|status:option:Dicatat,Diverifikasi", [
    ["PEM-001/2026","2026-11-28","Pembacaan 1",1,"Suhu",50000,"Dicatat"],
    ["PEM-002/2026","2026-12-01","Pembacaan 2",2,"Daya",75000,"Diverifikasi"]])
};
