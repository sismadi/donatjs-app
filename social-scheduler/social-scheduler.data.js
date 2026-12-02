// social-scheduler.data.js - skema dan data contoh Social Media Scheduler (Perencana) (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  akun: _T("kode|nama|platform:option:Instagram,Facebook,X|status:option:Aktif,Nonaktif", [
    ["AKU1","Akun 1","Instagram","Aktif"],
    ["AKU2","Akun 2","Facebook","Nonaktif"]]),
  jadwal: _T("nomor|tgl:date|nama|akun_id:ref:akun|isi:textarea|status:option:Draf,Terjadwal,Terbit", [
    ["JAD-001/2026","2026-11-28","Jadwal 1",1,"","Draf"],
    ["JAD-002/2026","2026-12-01","Jadwal 2",2,"","Terjadwal"]])
};
