// perizinan-online.data.js - skema dan data contoh Perizinan Online (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Jenis 1","Aktif"],
    ["JEN2","Jenis 2","Nonaktif"]]),
  permohonan: _T("nomor|tgl:date|nama|pengaju|jenis_id:ref:jenis|prioritas:option:Rendah,Sedang,Tinggi|status:option:Diajukan,Verifikasi,Terbit", [
    ["PER-001/2026","2026-11-28","Permohonan 1","Budi Santoso",1,"Rendah","Diajukan"],
    ["PER-002/2026","2026-12-01","Permohonan 2","Siti Aminah",2,"Sedang","Verifikasi"]]),
  tindak_permohonan: _T("permohonan_id:ref:permohonan|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
