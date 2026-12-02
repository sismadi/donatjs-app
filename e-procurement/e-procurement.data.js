// e-procurement.data.js - skema dan data contoh e-Procurement dan LPSE (Pencatat) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  paket: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PAK1","Paket 1","Aktif"],
    ["PAK2","Paket 2","Nonaktif"]]),
  penyedia: _T("kode|nama|paket_id:ref:paket|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PEN2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  penawaran: _T("nomor|tgl:date|nama|penyedia_id:ref:penyedia|jenis:option:Barang,Jasa|harga:rp|status:option:Masuk,Evaluasi,Pemenang", [
    ["PEN-001/2026","2026-11-28","Penawaran 1",1,"Barang",25000,"Masuk"],
    ["PEN-002/2026","2026-12-01","Penawaran 2",2,"Jasa",40000,"Evaluasi"]])
};
