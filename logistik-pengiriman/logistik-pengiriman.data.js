// logistik-pengiriman.data.js - skema dan data contoh Logistik dan Pengiriman (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pengirim: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEN1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEN2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  layanan: _T("kode|nama|satuan|harga:rp|status:option:Aktif,Nonaktif", [
    ["LAY1","Reguler","Satuan 1",25000,"Aktif"],
    ["LAY2","Kilat","Satuan 2",40000,"Nonaktif"]]),
  pengiriman: _T("nomor|tgl:date|nama|pengirim_id:ref:pengirim|status:option:Diterima,Dikirim,Tiba", [
    ["PEN-001/2026","2026-11-28","Pengiriman 1",1,"Diterima"],
    ["PEN-002/2026","2026-12-01","Pengiriman 2",2,"Dikirim"]]),
  pengiriman_item: _T("pengiriman_id:ref:pengiriman|layanan_id:ref:layanan|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian pengiriman")
};
