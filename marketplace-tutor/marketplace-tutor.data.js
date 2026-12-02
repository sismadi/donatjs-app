// marketplace-tutor.data.js - skema dan data contoh Marketplace Tutor dan Les Privat (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  tutor: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["TUT1","Tutor 1",10,25000,"Aktif"],
    ["TUT2","Tutor 2",20,40000,"Nonaktif"]]),
  murid: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["MUR1","Budi Santoso","0812-0000-0001","Aktif"],
    ["MUR2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  sesi: _T("nomor|tgl:date|nama|murid_id:ref:murid|tutor_id:ref:tutor|jam:number|tarif:rp|status:option:Dipesan,Checkin,Selesai,Batal", [
    ["SES-001/2026","2026-11-28","Sesi 1",1,1,10,25000,"Dipesan"],
    ["SES-002/2026","2026-12-01","Sesi 2",2,2,20,40000,"Checkin"]]),
  pembayaran: _T("nomor|tgl:date|nama|sesi_id:ref:sesi|nominal:rp|status:option:Menunggu,Lunas", [
    ["PEM-001/2026","2026-11-28","Pembayaran 1",1,50000,"Menunggu"],
    ["PEM-002/2026","2026-12-01","Pembayaran 2",2,75000,"Lunas"]])
};
