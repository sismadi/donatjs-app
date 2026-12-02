// manajemen-event.data.js - skema dan data contoh Manajemen Event (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  acara: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["ACA1","Acara 1","Aktif"],
    ["ACA2","Acara 2","Nonaktif"]]),
  peserta: _T("kode|nama|acara_id:ref:acara|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["PES1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["PES2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  registrasi: _T("nomor|tgl:date|nama|peserta_id:ref:peserta|jenis:option:Umum,VIP|tiket:rp|status:option:Terdaftar,Hadir", [
    ["REG-001/2026","2026-11-28","Registrasi 1",1,"Umum",50000,"Terdaftar"],
    ["REG-002/2026","2026-12-01","Registrasi 2",2,"VIP",75000,"Hadir"]])
};
