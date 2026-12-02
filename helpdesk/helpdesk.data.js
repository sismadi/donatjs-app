// helpdesk.data.js - skema dan data contoh Helpdesk dan Ticketing (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kategori: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAT1","Jaringan","Aktif"],
    ["KAT2","Perangkat Lunak","Nonaktif"]]),
  tiket: _T("nomor|tgl:date|nama|pengaju|kategori_id:ref:kategori|prioritas:option:Rendah,Sedang,Tinggi|status:option:Baru,Diproses,Selesai", [
    ["TIK-001/2026","2026-11-28","Tiket 1","Budi Santoso",1,"Rendah","Baru"],
    ["TIK-002/2026","2026-12-01","Tiket 2","Siti Aminah",2,"Sedang","Diproses"]]),
  tindak_tiket: _T("tiket_id:ref:tiket|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
