// booking-lapangan.data.js - skema dan data contoh Booking Lapangan Olahraga (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  lapangan: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["LAP1","Futsal A",10,25000,"Aktif"],
    ["LAP2","Badminton 1",20,40000,"Nonaktif"]]),
  pemesan: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEM1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEM2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  booking: _T("nomor|tgl:date|nama|pemesan_id:ref:pemesan|lapangan_id:ref:lapangan|jam:number|tarif:rp|status:option:Dipesan,Checkin,Selesai,Batal", [
    ["BOO-001/2026","2026-11-28","Booking 1",1,1,10,25000,"Dipesan"],
    ["BOO-002/2026","2026-12-01","Booking 2",2,2,20,40000,"Checkin"]])
};
