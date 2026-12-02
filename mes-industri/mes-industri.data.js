// mes-industri.data.js - skema dan data contoh Manajemen Industri (MES) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  lini: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["LIN1","Lini 1","Aktif"],
    ["LIN2","Lini 2","Nonaktif"]]),
  mesin: _T("kode|nama|lini_id:ref:lini|lokasi|status:option:Jalan,Henti", [
    ["MES1","Mesin 1",1,"Lokasi 1","Jalan"],
    ["MES2","Mesin 2",2,"Lokasi 2","Henti"]]),
  produksi: _T("nomor|tgl:date|nama|mesin_id:ref:mesin|jenis:option:Batch,Perawatan|biaya:rp|status:option:Direncanakan,Berjalan,Selesai", [
    ["PRO-001/2026","2026-11-28","Produksi 1",1,"Batch",50000,"Direncanakan"],
    ["PRO-002/2026","2026-12-01","Produksi 2",2,"Perawatan",75000,"Berjalan"]])
};
