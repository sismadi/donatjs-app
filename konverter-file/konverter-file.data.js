// konverter-file.data.js - skema dan data contoh Konverter File (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  format: _T("kode|nama|ekstensi|status:option:Aktif,Nonaktif", [
    ["FOR1","Dokumen PDF","pdf","Aktif"],
    ["FOR2","Gambar PNG","png","Nonaktif"]]),
  konversi: _T("nomor|tgl:date|nama|format_id:ref:format|ukuran:number|status:option:Antre,Proses,Selesai", [
    ["KON-001/2026","2026-11-28","Konversi 1",1,10,"Antre"],
    ["KON-002/2026","2026-12-01","Konversi 2",2,20,"Proses"]])
};
