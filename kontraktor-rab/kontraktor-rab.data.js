// kontraktor-rab.data.js - skema dan data contoh Kontraktor dan Manajemen Konstruksi (RAB) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  klien: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["KLI1","Budi Santoso","0812-0000-0001","Aktif"],
    ["KLI2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  material: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["MAT1","Semen 50kg","Satuan 1",25000,"Aktif"],
    ["MAT2","Pasir per m3","Satuan 2",40000,"Nonaktif"]]),
  rab: _T("nomor|tgl:date|nama|klien_id:ref:klien|status:option:Draft,Disetujui,Berjalan,Selesai", [
    ["RAB-001/2026","2026-11-28","Rab 1",1,"Draft"],
    ["RAB-002/2026","2026-12-01","Rab 2",2,"Disetujui"]]),
  rab_item: _T("rab_id:ref:rab|material_id:ref:material|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian rab")
};
