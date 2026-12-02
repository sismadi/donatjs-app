// peer-review.data.js - skema dan data contoh Peer Review dan Manajemen Konferensi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  konferensi: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KON1","Konferensi 1","Aktif"],
    ["KON2","Konferensi 2","Nonaktif"]]),
  penulis: _T("kode|nama|konferensi_id:ref:konferensi|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  naskah: _T("nomor|tgl:date|nama|penulis_id:ref:penulis|jenis:option:Full,Short|skor:number|status:option:Diajukan,Direview,Diterima", [
    ["NAS-001/2026","2026-11-28","Naskah 1",1,"Full",10,"Diajukan"],
    ["NAS-002/2026","2026-12-01","Naskah 2",2,"Short",20,"Direview"]])
};
