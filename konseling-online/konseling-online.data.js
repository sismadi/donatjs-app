// konseling-online.data.js - skema dan data contoh Konseling Online (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  konselor: _T("kode|nama|kapasitas:number|tarif:rp|status:option:Aktif,Nonaktif", [
    ["KON1","Konselor A",10,25000,"Aktif"],
    ["KON2","Konselor B",20,40000,"Nonaktif"]]),
  klien: _T("kode|nama|telepon|status:option:Aktif,Nonaktif", [
    ["KLI1","Budi Santoso","0812-0000-0001","Aktif"],
    ["KLI2","Siti Aminah","0812-0000-0002","Nonaktif"]]),
  sesi: _T("nomor|tgl:date|nama|klien_id:ref:klien|konselor_id:ref:konselor|jam:number|tarif:rp|status:option:Dijadwalkan,Berlangsung,Selesai,Batal", [
    ["SES-001/2026","2026-11-28","Sesi 1",1,1,10,25000,"Dijadwalkan"],
    ["SES-002/2026","2026-12-01","Sesi 2",2,2,20,40000,"Berlangsung"]])
};
