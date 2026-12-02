// tiket-acara.data.js - skema dan data contoh Tiket (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  acara: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["ACA1","Konser Musik",10,25000,"Aktif"],
    ["ACA2","Seminar Teknologi",20,40000,"Nonaktif"]]),
  pembeli: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["PEM1","Budi Santoso","0812-0000-0001","Aktif"],
    ["PEM2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  tiket: _T("nomor|tgl:date|nama|pembeli_id:ref:pembeli|acara_id:ref:acara|lembar:number|tarif:rp|status:option:Dipesan,Dibayar,Hadir,Batal", [
    ["TIK-001/2026","2026-11-28","Tiket 1",1,1,10,25000,"Dipesan"],
    ["TIK-002/2026","2026-12-01","Tiket 2",2,2,20,40000,"Dibayar"]])
};
