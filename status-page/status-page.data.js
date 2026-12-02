// status-page.data.js - skema dan data contoh Status Page dan Incident Management (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  layanan: _T("kode|nama|status:option:Operasional,Gangguan", [
    ["LAY1","API Utama","Operasional"],
    ["LAY2","Situs Web","Gangguan"]]),
  insiden: _T("nomor|tgl:date|nama|layanan_id:ref:layanan|dampak:option:Rendah,Sedang,Tinggi|status:option:Investigasi,Perbaikan,Selesai", [
    ["INS-001/2026","2026-11-28","Insiden 1",1,"Rendah","Investigasi"],
    ["INS-002/2026","2026-12-01","Insiden 2",2,"Sedang","Perbaikan"]])
};
