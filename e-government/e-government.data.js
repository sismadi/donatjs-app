// e-government.data.js - skema dan data contoh E-Government dan SPBE (Layanan) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  instansi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["INS1","Instansi 1","Aktif"],
    ["INS2","Instansi 2","Nonaktif"]]),
  layanan: _T("nomor|tgl:date|nama|pengaju|instansi_id:ref:instansi|prioritas:option:Rendah,Sedang,Tinggi|status:option:Diajukan,Diproses,Selesai", [
    ["LAY-001/2026","2026-11-28","Layanan 1","Budi Santoso",1,"Rendah","Diajukan"],
    ["LAY-002/2026","2026-12-01","Layanan 2","Siti Aminah",2,"Sedang","Diproses"]]),
  tindak_layanan: _T("layanan_id:ref:layanan|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
