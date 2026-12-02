// marketplace.data.js - skema dan data contoh Marketplace (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pembeli: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEM1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEM2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  produk: _T("kode|nama|satuan|stok:number|harga:rp|status:option:Aktif,Nonaktif", [
    ["PRO1","Produk 1","Satuan 1",10,25000,"Aktif"],
    ["PRO2","Produk 2","Satuan 2",20,40000,"Nonaktif"]]),
  penjual: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEN1","Penjual 1","0812-0000-0001","Aktif"],
    ["PEN2","Penjual 2","0812-0000-0002","Nonaktif"]]),
  pesanan: _T("nomor|tgl:date|nama|pembeli_id:ref:pembeli|status:option:Baru,Dibayar,Dikirim,Selesai", [
    ["PES-001/2026","2026-11-28","Pesanan 1",1,"Baru"],
    ["PES-002/2026","2026-12-01","Pesanan 2",2,"Dibayar"]]),
  pesanan_item: _T("pesanan_id:ref:pesanan|produk_id:ref:produk|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian pesanan")
};
