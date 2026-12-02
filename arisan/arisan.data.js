// arisan.data.js - skema dan data contoh Arisan dan Tabungan Kelompok (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  arisan: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["ARI1","Arisan 1","Aktif"],
    ["ARI2","Arisan 2","Nonaktif"]]),
  peserta: _T("kode|nama|arisan_id:ref:arisan|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PES1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PES2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  setoran: _T("nomor|tgl:date|nama|peserta_id:ref:peserta|jenis:option:Setoran,Undian|nominal:rp|status:option:Dicatat,Lunas", [
    ["SET-001/2026","2026-11-28","Setoran 1",1,"Setoran",50000,"Dicatat"],
    ["SET-002/2026","2026-12-01","Setoran 2",2,"Undian",75000,"Lunas"]])
};
