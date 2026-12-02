// laundry.data.js - skema dan data contoh Laundry (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  layanan: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["LAY1","Cuci Kiloan","Satuan 1",25000,"Aktif"],
    ["LAY2","Setrika","Satuan 2",40000,"Nonaktif"]]),
  order: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|status:option:Diterima,Dicuci,Selesai,Diambil", [
    ["ORD-001/2026","2026-11-28","Order 1",1,"Diterima"],
    ["ORD-002/2026","2026-12-01","Order 2",2,"Dicuci"]]),
  order_item: _T("order_id:ref:order|layanan_id:ref:layanan|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian order")
};
