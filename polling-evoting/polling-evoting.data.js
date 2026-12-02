// polling-evoting.data.js - skema dan data contoh Polling dan E-Voting Organisasi (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  polling: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["POL1","Ketua Periode 2027","Aktif"],
    ["POL2","Lokasi Rapat Tahunan","Nonaktif"]]),
  pilihan: _T("kode|nama|polling_id:ref:polling|status:option:Aktif,Nonaktif", [
    ["PIL1","Pilihan 1",1,"Aktif"],
    ["PIL2","Pilihan 2",2,"Nonaktif"]]),
  suara: _T("nomor|tgl:date|nama|pilihan_id:ref:pilihan|status:option:Sah,Batal", [
    ["SUA-001/2026","2026-11-28","Kode A7X2",1,"Sah"],
    ["SUA-002/2026","2026-12-01","Kode K9P4",2,"Batal"]])
};
