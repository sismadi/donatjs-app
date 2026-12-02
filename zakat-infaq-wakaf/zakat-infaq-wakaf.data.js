// zakat-infaq-wakaf.data.js - skema dan data contoh Zakat, Infaq dan Wakaf (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  program: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["PRO1","Program 1","Aktif"],
    ["PRO2","Program 2","Nonaktif"]]),
  muzaki: _T("kode|nama|program_id:ref:program|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["MUZ1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["MUZ2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  penerimaan: _T("nomor|tgl:date|nama|muzaki_id:ref:muzaki|jenis:option:Zakat,Infaq,Wakaf|nominal:rp|status:option:Diterima,Disalurkan", [
    ["PEN-001/2026","2026-11-28","Penerimaan 1",1,"Zakat",50000,"Diterima"],
    ["PEN-002/2026","2026-12-01","Penerimaan 2",2,"Infaq",75000,"Disalurkan"]])
};
