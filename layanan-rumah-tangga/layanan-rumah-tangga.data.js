// layanan-rumah-tangga.data.js - skema dan data contoh Layanan Rumah Tangga On-Demand (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  penyedia: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["PEN1","Penyedia 1",10,25000,"Aktif"],
    ["PEN2","Penyedia 2",20,40000,"Nonaktif"]]),
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  pesanan: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|penyedia_id:ref:penyedia|jam:number|tarif:rp|status:option:Dipesan,Berjalan,Selesai,Batal", [
    ["PES-001/2026","2026-11-28","Pesanan 1",1,1,10,25000,"Dipesan"],
    ["PES-002/2026","2026-12-01","Pesanan 2",2,2,20,40000,"Berjalan"]])
};
