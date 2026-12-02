// kalender-penjadwalan.data.js - skema dan data contoh Kalender dan Penjadwalan (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kalender: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KAL1","Pekerjaan","Aktif"],
    ["KAL2","Keluarga","Nonaktif"]]),
  agenda: _T("nomor|tgl:date|nama|kalender_id:ref:kalender|lokasi|durasi:number|status:option:Terjadwal,Selesai,Batal", [
    ["AGE-001/2026","2026-11-28","Agenda 1",1,"Lokasi 1",10,"Terjadwal"],
    ["AGE-002/2026","2026-12-01","Agenda 2",2,"Lokasi 2",20,"Selesai"]])
};
