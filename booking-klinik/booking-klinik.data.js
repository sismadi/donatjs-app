// booking-klinik.data.js - skema dan data contoh Booking Klinik dan Janji Medis (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  dokter: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["DOK1","dr. Ani",10,25000,"Aktif"],
    ["DOK2","dr. Bayu",20,40000,"Nonaktif"]]),
  pasien: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PAS1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PAS2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  janji: _T("nomor|tgl:date|nama|pasien_id:ref:pasien|dokter_id:ref:dokter|sesi:number|tarif:rp|status:option:Terjadwal,Hadir,Selesai,Batal", [
    ["JAN-001/2026","2026-11-28","Janji 1",1,1,10,25000,"Terjadwal"],
    ["JAN-002/2026","2026-12-01","Janji 2",2,2,20,40000,"Hadir"]])
};
