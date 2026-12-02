// vendor-procurement.data.js - skema dan data contoh Manajemen Vendor dan Procurement (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  vendor: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["VEN1","Budi Santoso","0812-0000-0001","Aktif"],
    ["VEN2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  barang: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["BAR1","Barang 1","Satuan 1",25000,"Aktif"],
    ["BAR2","Barang 2","Satuan 2",40000,"Nonaktif"]]),
  pembelian: _T("nomor|tgl:date|nama|vendor_id:ref:vendor|status:option:Draft,Disetujui,Diterima", [
    ["PEM-001/2026","2026-11-28","Pembelian 1",1,"Draft"],
    ["PEM-002/2026","2026-12-01","Pembelian 2",2,"Disetujui"]]),
  pembelian_item: _T("pembelian_id:ref:pembelian|barang_id:ref:barang|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian pembelian")
};
