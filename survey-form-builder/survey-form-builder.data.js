// survey-form-builder.data.js - skema dan data contoh Survey dan Form Builder (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  survei: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SUR1","Kepuasan Layanan","Aktif"],
    ["SUR2","Kebutuhan Pelatihan","Nonaktif"]]),
  responden: _T("nomor|tgl:date|nama|survei_id:ref:survei|skor:option:1,2,3,4,5|status:option:Masuk,Valid", [
    ["RES-001/2026","2026-11-28","Responden 1",1,"5","Masuk"],
    ["RES-002/2026","2026-12-01","Responden 2",2,"4","Valid"]])
};
