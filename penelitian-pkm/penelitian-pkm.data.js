// penelitian-pkm.data.js - skema dan data contoh Penelitian dan PkM (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  skema: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SKE1","Skema 1","Aktif"],
    ["SKE2","Skema 2","Nonaktif"]]),
  peneliti: _T("kode|nama|skema_id:ref:skema|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  proposal: _T("nomor|tgl:date|nama|peneliti_id:ref:peneliti|jenis:option:Penelitian,PkM|dana:rp|status:option:Diajukan,Direview,Disetujui", [
    ["PRO-001/2026","2026-11-28","Proposal 1",1,"Penelitian",50000,"Diajukan"],
    ["PRO-002/2026","2026-12-01","Proposal 2",2,"PkM",75000,"Direview"]])
};
