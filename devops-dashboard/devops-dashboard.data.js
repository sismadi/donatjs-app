// devops-dashboard.data.js - skema dan data contoh DevOps Dashboard (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  layanan: _T("kode|nama|lingkungan:option:Prod,Staging|status:option:Sehat,Gangguan", [
    ["LAY1","API Utama","Prod","Sehat"],
    ["LAY2","Web Admin","Staging","Gangguan"]]),
  deploy: _T("nomor|tgl:date|nama|layanan_id:ref:layanan|versi|status:option:Antre,Berjalan,Sukses,Gagal", [
    ["DEP-001/2026","2026-11-28","Deploy 1",1,"v1.4.0","Antre"],
    ["DEP-002/2026","2026-12-01","Deploy 2",2,"v2.0.1","Berjalan"]])
};
