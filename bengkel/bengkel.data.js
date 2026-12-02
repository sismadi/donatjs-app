// bengkel.data.js - skema dan data contoh Bengkel dan Servis Kendaraan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  sparepart: _T("kode|nama|satuan|stok:number|harga:rp|status:option:Aktif,Nonaktif", [
    ["SPA1","Oli Mesin","Satuan 1",10,25000,"Aktif"],
    ["SPA2","Kampas Rem","Satuan 2",20,40000,"Nonaktif"]]),
  servis: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|status:option:Antre,Dikerjakan,Selesai,Diambil", [
    ["SER-001/2026","2026-11-28","Servis 1",1,"Antre"],
    ["SER-002/2026","2026-12-01","Servis 2",2,"Dikerjakan"]]),
  servis_item: _T("servis_id:ref:servis|sparepart_id:ref:sparepart|jumlah:number|harga:rp", [
    [1,1,1,25000],
    [2,2,2,40000]], "Rincian servis")
};
