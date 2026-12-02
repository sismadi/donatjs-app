// apotek.data.js - skema dan data contoh Manajemen Apotek (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  obat: _T("kode|nama|satuan|stok:number|harga:rp|status:option:Aktif,Nonaktif", [
    ["OBA1","Paracetamol 500mg","Satuan 1",10,25000,"Aktif"],
    ["OBA2","Vitamin C","Satuan 2",20,40000,"Nonaktif"]]),
  penjualan: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|status:option:Draft,Dibayar,Selesai", [
    ["PEN-001/2026","2026-11-28","Penjualan 1",1,"Draft"],
    ["PEN-002/2026","2026-12-01","Penjualan 2",2,"Dibayar"]]),
  penjualan_item: _T("penjualan_id:ref:penjualan|obat_id:ref:obat|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian penjualan")
};
