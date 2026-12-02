// salon-spa.data.js - skema dan data contoh Salon dan Spa Booking (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  terapis: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["TER1","Dewi",10,25000,"Aktif"],
    ["TER2","Rina",20,40000,"Nonaktif"]]),
  pelanggan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEL1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEL2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  reservasi: _T("nomor|tgl:date|nama|pelanggan_id:ref:pelanggan|terapis_id:ref:terapis|jam:number|tarif:rp|status:option:Dipesan,Checkin,Selesai,Batal", [
    ["RES-001/2026","2026-11-28","Reservasi 1",1,1,10,25000,"Dipesan"],
    ["RES-002/2026","2026-12-01","Reservasi 2",2,2,20,40000,"Checkin"]])
};
