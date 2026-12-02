// pajak-online.data.js - skema dan data contoh Pajak Online (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  jenis: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["JEN1","Jenis 1","Aktif"],
    ["JEN2","Jenis 2","Nonaktif"]]),
  wajib: _T("kode|nama|jenis_id:ref:jenis|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["WAJ1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["WAJ2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  setoran: _T("nomor|tgl:date|nama|wajib_id:ref:wajib|jenis:option:PPh,PPN|nominal:rp|status:option:Dicatat,Disetor", [
    ["SET-001/2026","2026-11-28","Setoran 1",1,"PPh",50000,"Dicatat"],
    ["SET-002/2026","2026-12-01","Setoran 2",2,"PPN",75000,"Disetor"]])
};
