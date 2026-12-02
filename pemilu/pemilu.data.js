// pemilu.data.js - skema dan data contoh Manajemen Pemilu (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  dapil: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["DAP1","Dapil 1","Aktif"],
    ["DAP2","Dapil 2","Nonaktif"]]),
  calon: _T("kode|nama|dapil_id:ref:dapil|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["CAL1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["CAL2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  rekap: _T("nomor|tgl:date|nama|calon_id:ref:calon|jenis:option:TPS,Kecamatan|suara:number|status:option:Dicatat,Disahkan", [
    ["REK-001/2026","2026-11-28","Rekap 1",1,"TPS",10,"Dicatat"],
    ["REK-002/2026","2026-12-01","Rekap 2",2,"Kecamatan",20,"Disahkan"]])
};
