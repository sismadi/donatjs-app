// kehutanan.data.js - skema dan data contoh Kehutanan dan Lingkungan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kawasan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAW1","Kawasan 1","Aktif"],
    ["KAW2","Kawasan 2","Nonaktif"]]),
  petak: _T("kode|nama|kawasan_id:ref:kawasan|lokasi|status:option:Baik,Kritis", [
    ["PET1","Petak 1",1,"Lokasi 1","Baik"],
    ["PET2","Petak 2",2,"Lokasi 2","Kritis"]]),
  patroli: _T("nomor|tgl:date|nama|petak_id:ref:petak|jenis:option:Patroli,Penanaman,Pemadaman|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["PAT-001/2026","2026-11-28","Patroli 1",1,"Patroli",50000,"Direncanakan"],
    ["PAT-002/2026","2026-12-01","Patroli 2",2,"Penanaman",75000,"Berjalan"]]),
  temuan: _T("nomor|tgl:date|nama|petak_id:ref:petak|jenis:option:Kebakaran,Penebangan|status:option:Baru,Ditangani", [
    ["TEM-001/2026","2026-11-28","Temuan 1",1,"Kebakaran","Baru"],
    ["TEM-002/2026","2026-12-01","Temuan 2",2,"Penebangan","Ditangani"]])
};
