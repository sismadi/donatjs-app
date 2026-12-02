// invoice-billing.data.js - skema dan data contoh Invoice dan Billing (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  klien: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["KLI1","Budi Santoso","0812-0000-0001","Aktif"],
    ["KLI2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  produk: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["PRO1","Produk 1","Satuan 1",25000,"Aktif"],
    ["PRO2","Produk 2","Satuan 2",40000,"Nonaktif"]]),
  invoice: _T("nomor|tgl:date|nama|klien_id:ref:klien|status:option:Draft,Terkirim,Lunas", [
    ["INV-001/2026","2026-11-28","Invoice 1",1,"Draft"],
    ["INV-002/2026","2026-12-01","Invoice 2",2,"Terkirim"]]),
  invoice_item: _T("invoice_id:ref:invoice|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian invoice")
};
