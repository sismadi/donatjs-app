// food-delivery.data.js - skema dan data contoh Food Delivery (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  menu: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["MEN1","Nasi Goreng","Satuan 1",25000,"Aktif"],
    ["MEN2","Es Teh","Satuan 2",40000,"Nonaktif"]]),
  pesanan: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|status:option:Baru,Dimasak,Diantar,Selesai", [
    ["PES-001/2026","2026-11-28","Pesanan 1",1,"Baru"],
    ["PES-002/2026","2026-12-01","Pesanan 2",2,"Dimasak"]]),
  pesanan_item: _T("pesanan_id:ref:pesanan|menu_id:ref:menu|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian pesanan")
};
