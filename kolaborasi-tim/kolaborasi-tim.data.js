// kolaborasi-tim.data.js - skema dan data contoh Alat Kolaborasi Tim (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  ruang: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["RUA1","Ruang 1","Aktif"],
    ["RUA2","Ruang 2","Nonaktif"]]),
  diskusi: _T("nomor|tgl:date|nama|penulis|ruang_id:ref:ruang|status:option:Terbuka,Ditutup", [
    ["DIS-001/2026","2026-11-28","Diskusi 1","Budi Santoso",1,"Terbuka"],
    ["DIS-002/2026","2026-12-01","Diskusi 2","Siti Aminah",2,"Ditutup"]]),
  pesan: _T("diskusi_id:ref:diskusi|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Pesan")
};
