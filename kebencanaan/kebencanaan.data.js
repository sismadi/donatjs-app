// kebencanaan.data.js - skema dan data contoh Manajemen Kebencanaan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Banjir","Aktif"],
    ["JEN2","Gempa","Nonaktif"]]),
  kejadian: _T("nomor|tgl:date|nama|pengaju|jenis_id:ref:jenis|prioritas:option:Rendah,Sedang,Tinggi|status:option:Dilaporkan,Penanganan,Selesai", [
    ["KEJ-001/2026","2026-11-28","Kejadian 1","Budi Santoso",1,"Rendah","Dilaporkan"],
    ["KEJ-002/2026","2026-12-01","Kejadian 2","Siti Aminah",2,"Sedang","Penanganan"]]),
  tindak_kejadian: _T("kejadian_id:ref:kejadian|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
