// manajemen-sekolah.data.js - skema dan data contoh Manajemen Sekolah (helper _T ada di dataset.js kit).
// MODE DEVELOP: 2 record per tabel. Naikkan datasetVersi bila skema berubah.
var datasetVersi = "2026-12-02a";

var dataset = {
  kelas: _T("kode|nama|status:option:Aktif,Nonaktif", [
    ["KEL1","Kelas 1","Aktif"],
    ["KEL2","Kelas 2","Nonaktif"]]),
  siswa: _T("kode|nama|kelas_id:ref:kelas|telepon|alamat|status:option:Aktif,Nonaktif", [
    ["SIS1","Budi Santoso",1,"0812-0000-0001","Alamat 1","Aktif"],
    ["SIS2","Siti Aminah",2,"0812-0000-0002","Alamat 2","Nonaktif"]]),
  nilai: _T("nomor|tgl:date|nama|siswa_id:ref:siswa|jenis:option:Tugas,Ujian|skor:number|status:option:Dicatat,Final", [
    ["NIL-001/2026","2026-11-28","Nilai 1",1,"Tugas",10,"Dicatat"],
    ["NIL-002/2026","2026-12-01","Nilai 2",2,"Ujian",20,"Final"]]),
  absensi: _T("nomor|tgl:date|nama|siswa_id:ref:siswa|jenis:option:Hadir,Izin,Sakit,Alpa|status:option:Dicatat,Valid", [
    ["ABS-001/2026","2026-11-28","Absensi 1",1,"Hadir","Dicatat"],
    ["ABS-002/2026","2026-12-01","Absensi 2",2,"Izin","Valid"]])
};
