// cloud-storage.data.js - skema dan data contoh Cloud Storage dan Drive (Katalog) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  folder: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["FOL1","Dokumen","Aktif"],
    ["FOL2","Foto","Nonaktif"]]),
  berkas: _T("nomor|tgl:date|nama|folder_id:ref:folder|ukuran:number|akses:option:Privat,Bagikan|status:option:Aktif,Arsip", [
    ["BER-001/2026","2026-11-28","Berkas 1",1,10,"Privat","Aktif"],
    ["BER-002/2026","2026-12-01","Berkas 2",2,20,"Bagikan","Arsip"]])
};
