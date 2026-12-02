// hobi-koleksi.data.js - skema dan data contoh Manajemen Hobi dan Koleksi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Perangko","Aktif"],
    ["JEN2","Buku Langka","Nonaktif"]]),
  koleksi: _T("kode|nama|jenis_id:ref:jenis|lokasi|status:option:Baik,Rusak", [
    ["KOL1","Perangko Seri 1950",1,"Lokasi 1","Baik"],
    ["KOL2","Novel Cetakan Pertama",2,"Lokasi 2","Rusak"]]),
  perolehan: _T("nomor|tgl:date|nama|koleksi_id:ref:koleksi|jenis:option:Beli,Hadiah,Tukar|biaya:rp|status:option:Dicatat,Dipajang", [
    ["PER-001/2026","2026-11-28","Perolehan 1",1,"Beli",50000,"Dicatat"],
    ["PER-002/2026","2026-12-01","Perolehan 2",2,"Hadiah",75000,"Dipajang"]])
};
