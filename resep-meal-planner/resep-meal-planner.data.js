// resep-meal-planner.data.js - skema dan data contoh Resep dan Meal Planner (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  bahan: _T("kode|nama|satuan|status:option:Aktif,Nonaktif", [
    ["BAH1","Beras","kg","Aktif"],
    ["BAH2","Telur","butir","Nonaktif"]]),
  resep: _T("nomor|tgl:date|nama|kategori:option:Sarapan,Makansiang,Makanmalam|porsi:number|status:option:Rencana,Dimasak,Selesai", [
    ["RES-001/2026","2026-11-28","Nasi Goreng Telur","Sarapan",10,"Rencana"],
    ["RES-002/2026","2026-12-01","Sup Ayam","Makansiang",20,"Dimasak"]]),
  komposisi: _T("resep_id:ref:resep|bahan_id:ref:bahan|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Komposisi bahan")
};
