// e-budgeting.data.js - skema dan data contoh e-Budgeting (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  unit: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["UNI1","Unit 1","Aktif"],
    ["UNI2","Unit 2","Nonaktif"]]),
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  anggaran: _T("nomor|tgl:date|nama|unit_id:ref:unit|program_id:ref:program|pagu:rp|status:option:Draf,Diajukan,Disahkan", [
    ["ANG-001/2026","2026-11-28","Anggaran 1",1,1,50000,"Draf"],
    ["ANG-002/2026","2026-12-01","Anggaran 2",2,2,75000,"Diajukan"]]),
  realisasi: _T("anggaran_id:ref:anggaran|nama|jumlah:number|harga:rp", [
    [1,"Belanja ATK",1,25000],
    [2,"Belanja Jasa",2,40000]], "Realisasi")
};
