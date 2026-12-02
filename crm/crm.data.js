// crm.data.js - skema dan data contoh CRM (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  segmen: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["SEG1","Korporasi","Aktif"],
    ["SEG2","UMKM","Nonaktif"]]),
  peluang: _T("nomor|tgl:date|nama|pengaju|segmen_id:ref:segmen|prioritas:option:Rendah,Sedang,Tinggi|status:option:Prospek,Negosiasi,Menang", [
    ["PEL-001/2026","2026-11-28","Peluang 1","Budi Santoso",1,"Rendah","Prospek"],
    ["PEL-002/2026","2026-12-01","Peluang 2","Siti Aminah",2,"Sedang","Negosiasi"]]),
  tindak_peluang: _T("peluang_id:ref:peluang|tgl:date|nama|petugas", [
    [1,"2026-11-28","Diterima dan dicek","Petugas 1"],
    [2,"2026-12-01","Diteruskan ke petugas","Petugas 2"]], "Tindak lanjut")
};
