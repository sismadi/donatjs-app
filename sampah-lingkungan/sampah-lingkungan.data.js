// sampah-lingkungan.data.js - skema dan data contoh Manajemen Sampah dan Lingkungan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Organik","Aktif"],
    ["JEN2","Plastik","Nonaktif"]]),
  titik: _T("kode|nama|jenis_id:ref:jenis|lokasi|status:option:Normal,Penuh", [
    ["TIT1","TPS RW 01",1,"Lokasi 1","Normal"],
    ["TIT2","TPS RW 02",2,"Lokasi 2","Penuh"]]),
  pengangkutan: _T("nomor|tgl:date|nama|titik_id:ref:titik|jenis:option:Organik,Anorganik,B3|biaya:rp|status:option:Dijadwalkan,Diangkut,Selesai", [
    ["PEN-001/2026","2026-11-28","Pengangkutan 1",1,"Organik",50000,"Dijadwalkan"],
    ["PEN-002/2026","2026-12-01","Pengangkutan 2",2,"Anorganik",75000,"Diangkut"]])
};
