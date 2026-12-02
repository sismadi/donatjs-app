// wms-gudang.data.js - skema dan data contoh Manajemen Gudang (WMS) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  gudang: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["GUD1","Budi Santoso","0812-0000-0001","Aktif"],
    ["GUD2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  barang: _T("kode|nama|satuan|stok:number|harga:rp|status:option:Aktif,Nonaktif", [
    ["BAR1","Barang 1","Satuan 1",10,25000,"Aktif"],
    ["BAR2","Barang 2","Satuan 2",20,40000,"Nonaktif"]]),
  mutasi: _T("nomor|tgl:date|nama|gudang_id:ref:gudang|status:option:Draft,Disetujui,Selesai", [
    ["MUT-001/2026","2026-11-28","Mutasi 1",1,"Draft"],
    ["MUT-002/2026","2026-12-01","Mutasi 2",2,"Disetujui"]]),
  mutasi_item: _T("mutasi_id:ref:mutasi|barang_id:ref:barang|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian mutasi")
};
