// persuratan.data.js - skema dan data contoh Persuratan dan Naskah Dinas (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Jenis 1","Aktif"],
    ["JEN2","Jenis 2","Nonaktif"]]),
  surat: _T("nomor|tgl:date|nama|penulis|jenis_id:ref:jenis|status:option:Draf,Dikirim,Diarsipkan", [
    ["SUR-001/2026","2026-11-28","Surat 1","Budi Santoso",1,"Draf"],
    ["SUR-002/2026","2026-12-01","Surat 2","Siti Aminah",2,"Dikirim"]]),
  disposisi: _T("surat_id:ref:surat|tgl:date|oleh|isi", [
    [1,"2026-11-28","Oleh 1","Isi 1"],
    [2,"2026-12-01","Oleh 2","Isi 2"]], "Disposisi")
};
