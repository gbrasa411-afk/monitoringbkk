import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { hash } from 'bcryptjs';
import * as schema from './schema';
import type { ChecklistTemplateItem } from './schema/checklists';

// ═════════════════════════════════════════════════════════════════════════════
// SMAT PRO - Database Seed Script
// Sistem Monitoring Aset Terpadu - Professional Asset Management System
// ═════════════════════════════════════════════════════════════════════════════

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString);
const db = drizzle(client, { schema });

// ─── Checklist Templates ─────────────────────────────────────────────────────
// Detailed, professional checklist items for each asset type.

const CHECKLISTS: Record<string, ChecklistTemplateItem[]> = {
  Mobil: [
    // Eksterior
    { label: 'Kondisi body kendaraan (tidak penyok/baret dalam)', category: 'Eksterior' },
    { label: 'Cat kendaraan tidak mengelupas/pudar', category: 'Eksterior' },
    { label: 'Kaca depan (windshield) tidak retak/buram', category: 'Eksterior' },
    { label: 'Kaca belakang tidak retak/buram', category: 'Eksterior' },
    { label: 'Kaca samping kanan-kiri normal & berfungsi', category: 'Eksterior' },
    { label: 'Spion kanan-kiri terpasang baik & bisa diatur', category: 'Eksterior' },
    { label: 'Wiper depan berfungsi & karet tidak aus', category: 'Eksterior' },
    { label: 'Wiper belakang berfungsi (jika ada)', category: 'Eksterior' },

    // Kelistrikan
    { label: 'Lampu utama jauh (high beam) berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu utama dekat (low beam) berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu sein kanan-kiri depan & belakang berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu rem belakang berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu mundur berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu hazard/darurat berfungsi', category: 'Kelistrikan' },
    { label: 'Klakson berfungsi normal', category: 'Kelistrikan' },
    { label: 'Aki/baterai dalam kondisi baik & terminal bersih', category: 'Kelistrikan' },

    // Mesin
    { label: 'Level oli mesin normal (antara min-max)', category: 'Mesin' },
    { label: 'Level minyak rem mencukupi', category: 'Mesin' },
    { label: 'Level cairan power steering normal', category: 'Mesin' },
    { label: 'Level air radiator/coolant mencukupi', category: 'Mesin' },
    { label: 'Level air wiper mencukupi', category: 'Mesin' },
    { label: 'Tidak ada suara mesin abnormal (ketukan/gesekan)', category: 'Mesin' },
    { label: 'Tidak ada kebocoran oli/cairan di bawah kendaraan', category: 'Mesin' },

    // Ban & Kaki-kaki
    { label: 'Tekanan ban depan kanan sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Tekanan ban depan kiri sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Tekanan ban belakang kanan sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Tekanan ban belakang kiri sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Ban serep tersedia & tekanan normal', category: 'Ban & Kaki-kaki' },
    { label: 'Kedalaman tapak ban masih memadai (>1.6mm)', category: 'Ban & Kaki-kaki' },
    { label: 'Kondisi velg tidak peyang/retak', category: 'Ban & Kaki-kaki' },
    { label: 'Suspensi tidak bunyi/bocor', category: 'Ban & Kaki-kaki' },

    // Rem
    { label: 'Kampas rem depan masih tebal (>3mm)', category: 'Rem' },
    { label: 'Kampas rem belakang masih tebal (>3mm)', category: 'Rem' },
    { label: 'Handbrake/rem tangan berfungsi baik', category: 'Rem' },
    { label: 'Pedal rem tidak terlalu dalam & responsif', category: 'Rem' },

    // Interior
    { label: 'Sabuk pengaman semua seat berfungsi', category: 'Interior' },
    { label: 'AC berfungsi normal & dingin', category: 'Interior' },
    { label: 'Dashboard warning light tidak ada yg menyala', category: 'Interior' },
    { label: 'Jok & karpet dalam kondisi baik', category: 'Interior' },
    { label: 'Audio/head unit berfungsi', category: 'Interior' },
    { label: 'Power window berfungsi semua', category: 'Interior' },
    { label: 'Central lock berfungsi', category: 'Interior' },

    // Kelengkapan
    { label: 'Kotak P3K tersedia & isi lengkap', category: 'Kelengkapan' },
    { label: 'APAR mini tersedia & tidak kadaluarsa', category: 'Kelengkapan' },
    { label: 'Dongkrak tersedia & berfungsi', category: 'Kelengkapan' },
    { label: 'Kunci roda tersedia', category: 'Kelengkapan' },
    { label: 'Segitiga pengaman tersedia', category: 'Kelengkapan' },
    { label: 'Ban serep tersedia & layak pakai', category: 'Kelengkapan' },
    { label: 'Toolkit dasar tersedia', category: 'Kelengkapan' },

    // Dokumen
    { label: 'STNK asli tersedia di kendaraan', category: 'Dokumen' },
    { label: 'KIR berlaku (untuk angkutan)', category: 'Dokumen' },
    { label: 'Asuransi kendaraan masih berlaku', category: 'Dokumen' },
    { label: 'Pajak kendaraan masih berlaku', category: 'Dokumen' },

    // Kebersihan
    { label: 'Eksterior kendaraan bersih', category: 'Kebersihan' },
    { label: 'Interior kendaraan bersih & rapi', category: 'Kebersihan' },
    { label: 'Bagasi rapi & bersih', category: 'Kebersihan' },
  ],

  Motor: [
    // Eksterior
    { label: 'Kondisi body motor (tidak penyok/retak)', category: 'Eksterior' },
    { label: 'Spion kanan-kiri terpasang baik', category: 'Eksterior' },
    { label: 'Jok tidak sobek/rusak', category: 'Eksterior' },
    { label: 'Behel/pegangan belakang kokoh', category: 'Eksterior' },
    { label: 'Standar samping & tengah berfungsi', category: 'Eksterior' },

    // Kelistrikan
    { label: 'Lampu utama jauh (high beam) berfungsi', category: 'Kelistrikan' },
    { label: 'Lampu utama dekat (low beam) berfungsi', category: 'Kelistrikan' },
    { label: 'Sein kanan berfungsi (depan & belakang)', category: 'Kelistrikan' },
    { label: 'Sein kiri berfungsi (depan & belakang)', category: 'Kelistrikan' },
    { label: 'Lampu rem belakang berfungsi', category: 'Kelistrikan' },
    { label: 'Klakson berfungsi normal', category: 'Kelistrikan' },
    { label: 'Starter elektrik berfungsi', category: 'Kelistrikan' },
    { label: 'Kick starter berfungsi (jika ada)', category: 'Kelistrikan' },
    { label: 'Aki dalam kondisi baik', category: 'Kelistrikan' },

    // Mesin
    { label: 'Level oli mesin normal', category: 'Mesin' },
    { label: 'Suara mesin halus & normal (idle/gas)', category: 'Mesin' },
    { label: 'Tidak ada rembesan oli dari mesin', category: 'Mesin' },
    { label: 'Busi dalam kondisi baik', category: 'Mesin' },
    { label: 'Filter udara bersih', category: 'Mesin' },
    { label: 'Throttle/gas responsif & tidak macet', category: 'Mesin' },

    // Ban & Kaki-kaki
    { label: 'Tekanan ban depan sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Tekanan ban belakang sesuai standar', category: 'Ban & Kaki-kaki' },
    { label: 'Tapak ban depan masih memadai', category: 'Ban & Kaki-kaki' },
    { label: 'Tapak ban belakang masih memadai', category: 'Ban & Kaki-kaki' },
    { label: 'Rantai/V-Belt tidak kendor & terlumasi', category: 'Ban & Kaki-kaki' },
    { label: 'Shock absorber depan berfungsi normal', category: 'Ban & Kaki-kaki' },
    { label: 'Shock absorber belakang berfungsi normal', category: 'Ban & Kaki-kaki' },

    // Rem
    { label: 'Rem depan (cakram/tromol) berfungsi baik', category: 'Rem' },
    { label: 'Rem belakang (cakram/tromol) berfungsi baik', category: 'Rem' },
    { label: 'Kampas rem depan masih tebal', category: 'Rem' },
    { label: 'Kampas rem belakang masih tebal', category: 'Rem' },
    { label: 'Minyak rem mencukupi', category: 'Rem' },

    // Dokumen
    { label: 'STNK asli tersedia', category: 'Dokumen' },
    { label: 'Pajak kendaraan masih berlaku', category: 'Dokumen' },
    { label: 'SIM pengendara sesuai golongan', category: 'Dokumen' },

    // Kebersihan
    { label: 'Body motor bersih', category: 'Kebersihan' },
    { label: 'Mesin bersih dari debu/oli', category: 'Kebersihan' },
  ],

  APAR: [
    { label: 'Lokasi penempatan sesuai denah & mudah dijangkau', category: 'Lokasi & Akses' },
    { label: 'Tinggi pemasangan sesuai standar (max 125cm dari lantai)', category: 'Lokasi & Akses' },
    { label: 'Akses menuju APAR tidak terhalang barang', category: 'Lokasi & Akses' },
    { label: 'Rambu/tanda APAR terpasang & terlihat jelas', category: 'Lokasi & Akses' },
    { label: 'Kondisi fisik tabung baik (tidak berkarat)', category: 'Kondisi Fisik' },
    { label: 'Tabung tidak penyok/deformasi', category: 'Kondisi Fisik' },
    { label: 'Tabung tidak bocor', category: 'Kondisi Fisik' },
    { label: 'Cat tabung tidak mengelupas', category: 'Kondisi Fisik' },
    { label: 'Segel pengaman (safety seal) utuh terpasang', category: 'Pengaman & Pin' },
    { label: 'Pin pengaman utuh & mudah dicabut', category: 'Pengaman & Pin' },
    { label: 'Pressure gauge/manometer di zona HIJAU (tekanan normal)', category: 'Tekanan' },
    { label: 'Jarum gauge tidak di zona merah', category: 'Tekanan' },
    { label: 'Selang/hose tidak retak/pecah', category: 'Selang & Nozzle' },
    { label: 'Selang tidak tersumbat', category: 'Selang & Nozzle' },
    { label: 'Nozzle/corong dalam kondisi baik', category: 'Selang & Nozzle' },
    { label: 'Label instruksi penggunaan terbaca jelas', category: 'Label & Dokumen' },
    { label: 'Tanggal kadaluarsa media pemadam masih berlaku', category: 'Label & Dokumen' },
    { label: 'Sticker inspeksi terakhir terpasang', category: 'Label & Dokumen' },
    { label: 'Tanggal pengisian ulang terakhir tercatat', category: 'Label & Dokumen' },
    { label: 'Berat tabung sesuai (tidak berkurang signifikan)', category: 'Media Pemadam' },
  ],

  Genset: [
    { label: 'Level bahan bakar (solar/bensin) mencukupi', category: 'Bahan Bakar & Cairan' },
    { label: 'Level oli mesin normal & kondisi oli baik', category: 'Bahan Bakar & Cairan' },
    { label: 'Level air radiator/coolant mencukupi', category: 'Bahan Bakar & Cairan' },
    { label: 'Filter bahan bakar bersih & tidak tersumbat', category: 'Bahan Bakar & Cairan' },
    { label: 'Filter oli bersih & tidak tersumbat', category: 'Bahan Bakar & Cairan' },
    { label: 'Tegangan baterai/aki normal (≥12V)', category: 'Kelistrikan' },
    { label: 'Terminal aki bersih & kencang', category: 'Kelistrikan' },
    { label: 'Kabel power output tidak lecet/rusak', category: 'Kelistrikan' },
    { label: 'Grounding/pembumian terpasang baik', category: 'Kelistrikan' },
    { label: 'Panel instrumen & indikator berfungsi normal', category: 'Kelistrikan' },
    { label: 'Tidak ada kebocoran oli dari mesin', category: 'Kebocoran' },
    { label: 'Tidak ada kebocoran air/coolant', category: 'Kebocoran' },
    { label: 'Tidak ada kebocoran bahan bakar', category: 'Kebocoran' },
    { label: 'Tes start genset berhasil', category: 'Operasional' },
    { label: 'Tes running minimal 15 menit normal', category: 'Operasional' },
    { label: 'Frekuensi output stabil (50Hz)', category: 'Operasional' },
    { label: 'Tegangan output stabil (220V/380V)', category: 'Operasional' },
    { label: 'Suara mesin normal (tidak ada getaran berlebih)', category: 'Operasional' },
    { label: 'Exhaust/knalpot tidak tersumbat & normal', category: 'Exhaust & Ventilasi' },
    { label: 'Ventilasi ruang genset memadai', category: 'Exhaust & Ventilasi' },
    { label: 'Kebersihan ruang genset', category: 'Kebersihan' },
    { label: 'Area sekitar genset bebas dari bahan mudah terbakar', category: 'Kebersihan' },
    { label: 'Catatan jam operasional (hour meter) tercatat', category: 'Dokumentasi' },
  ],

  AC: [
    { label: 'Suhu pendinginan tercapai sesuai setting thermostat', category: 'Performa' },
    { label: 'Distribusi udara merata di seluruh ruangan', category: 'Performa' },
    { label: 'Waktu pendinginan ruangan wajar', category: 'Performa' },
    { label: 'Kebersihan filter udara indoor unit', category: 'Filter & Kebersihan' },
    { label: 'Evaporator coil bersih dari debu/jamur', category: 'Filter & Kebersihan' },
    { label: 'Body indoor unit bersih', category: 'Filter & Kebersihan' },
    { label: 'Drainase/pembuangan air kondensasi lancar', category: 'Drainase' },
    { label: 'Tidak ada tetesan air dari indoor unit', category: 'Drainase' },
    { label: 'Pipa drain tidak tersumbat', category: 'Drainase' },
    { label: 'Suara kompresor outdoor unit normal', category: 'Outdoor Unit' },
    { label: 'Fan outdoor unit berputar normal', category: 'Outdoor Unit' },
    { label: 'Kondensor coil bersih', category: 'Outdoor Unit' },
    { label: 'Remote control berfungsi normal', category: 'Kontrol' },
    { label: 'Swing/arah udara berfungsi', category: 'Kontrol' },
    { label: 'Mode operasi (cool/fan/dry/auto) berfungsi', category: 'Kontrol' },
    { label: 'Timer berfungsi (jika ada)', category: 'Kontrol' },
    { label: 'Tidak ada bau tidak sedap/apek dari AC', category: 'Kualitas Udara' },
    { label: 'Freon/refrigerant mencukupi (pipa dingin merata)', category: 'Refrigerant' },
    { label: 'Pipa instalasi tidak bocor/berembun berlebih', category: 'Instalasi' },
    { label: 'Isolasi pipa terpasang baik & tidak rusak', category: 'Instalasi' },
    { label: 'Kabel power & sambungan aman', category: 'Instalasi' },
  ],

  Komputer: [
    { label: 'Sistem pendingin/kipas CPU berfungsi normal', category: 'Hardware' },
    { label: 'Temperatur CPU/GPU dalam batas normal', category: 'Hardware' },
    { label: 'RAM terpasang & terbaca penuh', category: 'Hardware' },
    { label: 'Hard disk/SSD tidak ada bad sector', category: 'Hardware' },
    { label: 'Monitor display normal (tidak ada dead pixel/flicker)', category: 'Periferal' },
    { label: 'Keyboard berfungsi semua tombol', category: 'Periferal' },
    { label: 'Mouse/trackpad berfungsi normal', category: 'Periferal' },
    { label: 'Speaker/audio output berfungsi', category: 'Periferal' },
    { label: 'Port USB berfungsi (minimal 2 port)', category: 'Periferal' },
    { label: 'Manajemen kabel rapi & aman (tidak menggantung)', category: 'Kabel & Power' },
    { label: 'Kabel power tidak lecet/rusak', category: 'Kabel & Power' },
    { label: 'UPS/backup power berfungsi & baterai baik', category: 'Kabel & Power' },
    { label: 'Stabilizer tegangan berfungsi (jika ada)', category: 'Kabel & Power' },
    { label: 'Update OS/patch terkini sudah terpasang', category: 'Software' },
    { label: 'Antivirus aktif & database virus terupdate', category: 'Software' },
    { label: 'Tidak ada malware/program mencurigakan', category: 'Software' },
    { label: 'Storage disk usage normal (<85% kapasitas)', category: 'Software' },
    { label: 'Backup data terakhir masih sesuai jadwal', category: 'Software' },
    { label: 'Koneksi jaringan LAN/WiFi normal', category: 'Jaringan' },
    { label: 'Kecepatan internet sesuai standar', category: 'Jaringan' },
    { label: 'Kebersihan PC/laptop dari debu', category: 'Kebersihan' },
    { label: 'Layar monitor bersih', category: 'Kebersihan' },
  ],

  Printer: [
    { label: 'Ketersediaan tinta/toner mencukupi (>20%)', category: 'Tinta & Toner' },
    { label: 'Cartridge/toner terpasang dengan benar', category: 'Tinta & Toner' },
    { label: 'Tidak ada tanda kebocoran tinta', category: 'Tinta & Toner' },
    { label: 'Roller kertas berfungsi normal', category: 'Mekanik' },
    { label: 'Tidak sering paper jam', category: 'Mekanik' },
    { label: 'Mekanisme pengambilan kertas lancar', category: 'Mekanik' },
    { label: 'Kebersihan kaca scanner (untuk multifungsi)', category: 'Scanner' },
    { label: 'Fungsi scan berfungsi normal', category: 'Scanner' },
    { label: 'ADF (Auto Document Feeder) berfungsi (jika ada)', category: 'Scanner' },
    { label: 'Kabel power terhubung & aman', category: 'Koneksi' },
    { label: 'Kabel USB/LAN terhubung dengan baik', category: 'Koneksi' },
    { label: 'Koneksi WiFi printer stabil (jika wireless)', category: 'Koneksi' },
    { label: 'Tes cetak: kualitas teks tajam & jelas', category: 'Kualitas Cetak' },
    { label: 'Tes cetak: warna akurat (untuk printer warna)', category: 'Kualitas Cetak' },
    { label: 'Tes cetak: tidak ada garis/bercak', category: 'Kualitas Cetak' },
    { label: 'Paper tray kertas terisi & terpasang benar', category: 'Paper Handling' },
    { label: 'Output tray berfungsi & tidak penuh', category: 'Paper Handling' },
    { label: 'Kebersihan luar printer', category: 'Kebersihan' },
  ],

  'Mesin Fogging': [
    { label: 'Ketersediaan bahan bakar (bensin) mencukupi', category: 'Bahan Bakar & Kimia' },
    { label: 'Ketersediaan cairan kimia fogging mencukupi', category: 'Bahan Bakar & Kimia' },
    { label: 'Cairan kimia tidak kadaluarsa', category: 'Bahan Bakar & Kimia' },
    { label: 'Tangki bahan bakar tidak bocor', category: 'Bahan Bakar & Kimia' },
    { label: 'Tangki cairan kimia tidak bocor', category: 'Bahan Bakar & Kimia' },
    { label: 'Kondisi koil pemanas baik & tidak aus', category: 'Komponen Utama' },
    { label: 'Pompa cairan berfungsi normal', category: 'Komponen Utama' },
    { label: 'Karburator bersih & berfungsi', category: 'Komponen Utama' },
    { label: 'Starter & penyalaan normal', category: 'Operasional' },
    { label: 'Mesin hidup stabil setelah start', category: 'Operasional' },
    { label: 'Volume asap/fog sesuai standar', category: 'Operasional' },
    { label: 'Selang bahan bakar tidak retak/bocor', category: 'Selang & Nozzle' },
    { label: 'Selang cairan kimia tidak retak/bocor', category: 'Selang & Nozzle' },
    { label: 'Nozzle semprot tidak tersumbat', category: 'Selang & Nozzle' },
    { label: 'Pegangan/handle nyaman & tidak panas berlebih', category: 'Keselamatan' },
    { label: 'Pelindung panas terpasang baik', category: 'Keselamatan' },
    { label: 'Kebersihan mesin secara keseluruhan', category: 'Kebersihan' },
    { label: 'Penyimpanan mesin di tempat kering & aman', category: 'Kebersihan' },
  ],

  'Peralatan Labor': [
    { label: 'Kondisi fisik alat baik (tidak retak/penyok/berkarat)', category: 'Kondisi Fisik' },
    { label: 'Semua komponen terpasang lengkap & kokoh', category: 'Kondisi Fisik' },
    { label: 'Tidak ada kerusakan pada bagian kritis', category: 'Kondisi Fisik' },
    { label: 'Kalibrasi terakhir masih berlaku', category: 'Kalibrasi' },
    { label: 'Sticker kalibrasi terpasang & terbaca', category: 'Kalibrasi' },
    { label: 'Akurasi pengukuran sesuai toleransi', category: 'Kalibrasi' },
    { label: 'Alat bersih dari kontaminan/residu', category: 'Kebersihan' },
    { label: 'Tempat penyimpanan bersih & sesuai', category: 'Kebersihan' },
    { label: 'Kelengkapan aksesoris/suku cadang tersedia', category: 'Kelengkapan' },
    { label: 'Manual/SOP penggunaan tersedia', category: 'Kelengkapan' },
    { label: 'Label identitas alat terpasang jelas', category: 'Identifikasi' },
    { label: 'Nomor inventaris terbaca', category: 'Identifikasi' },
    { label: 'Fungsi utama alat berjalan normal', category: 'Fungsi' },
    { label: 'Tidak ada bunyi/getaran abnormal saat beroperasi', category: 'Fungsi' },
    { label: 'Indikator/display berfungsi normal', category: 'Fungsi' },
    { label: 'Power supply/kabel tidak rusak', category: 'Kelistrikan' },
  ],

  'Peralatan Teknologi': [
    { label: 'Kondisi fisik perangkat baik (tidak retak/penyok)', category: 'Kondisi Fisik' },
    { label: 'Layar/display tidak ada kerusakan', category: 'Kondisi Fisik' },
    { label: 'Port/konektor tidak rusak/longgar', category: 'Kondisi Fisik' },
    { label: 'Koneksi jaringan/sinyal normal & stabil', category: 'Konektivitas' },
    { label: 'WiFi/Bluetooth berfungsi (jika ada)', category: 'Konektivitas' },
    { label: 'Baterai/power supply berfungsi baik', category: 'Power' },
    { label: 'Daya tahan baterai memadai (>60% health)', category: 'Power' },
    { label: 'Charger/adaptor berfungsi & kabel tidak rusak', category: 'Power' },
    { label: 'Software/firmware sudah versi terbaru', category: 'Software' },
    { label: 'Lisensi software masih berlaku', category: 'Software' },
    { label: 'Tidak ada error/crash berulang', category: 'Software' },
    { label: 'Kebersihan perangkat dari debu/kotoran', category: 'Kebersihan' },
    { label: 'Label inventaris terpasang', category: 'Identifikasi' },
  ],
};

// ─── Seed Function ───────────────────────────────────────────────────────────

async function seed() {
  console.log('🌱 Starting SMAT PRO database seed...\n');

  // ── 1. Seed Users ────────────────────────────────────────────────────────

  console.log('👤 Creating users...');
  const hashedPasswords = await Promise.all([
    hash('Super@dmin123', 12),
    hash('Admin@123', 12),
    hash('Petugas@123', 12),
  ]);

  const insertedUsers = await db
    .insert(schema.users)
    .values([
      {
        username: 'super_admin',
        password: hashedPasswords[0],
        fullName: 'Super Administrator',
        role: 'SUPER_ADMIN' as const,
        email: 'superadmin@smatpro.id',
        isActive: true,
      },
      {
        username: 'admin',
        password: hashedPasswords[1],
        fullName: 'Administrator Kantor',
        role: 'ADMIN' as const,
        email: 'admin@smatpro.id',
        isActive: true,
      },
      {
        username: 'petugas',
        password: hashedPasswords[2],
        fullName: 'Petugas Inspeksi Lapangan',
        role: 'INSPECTOR' as const,
        email: 'petugas@smatpro.id',
        isActive: true,
      },
    ])
    .returning();

  console.log(`   ✅ Created ${insertedUsers.length} users`);

  // ── 2. Seed Categories ───────────────────────────────────────────────────

  console.log('📁 Creating categories...');
  const categoriesData: schema.NewCategory[] = [
    {
      name: 'Kendaraan',
      icon: 'Car',
      description: 'Kendaraan dinas roda dua dan roda empat',
      sortOrder: 1,
    },
    {
      name: 'Peralatan Labor',
      icon: 'FlaskConical',
      description: 'Peralatan laboratorium dan alat ukur',
      sortOrder: 2,
    },
    {
      name: 'Peralatan Teknologi & Komunikasi',
      icon: 'Monitor',
      description: 'Komputer, printer, jaringan, dan perangkat komunikasi',
      sortOrder: 3,
    },
    {
      name: 'Safety & K3',
      icon: 'ShieldCheck',
      description: 'Peralatan keselamatan dan kesehatan kerja',
      sortOrder: 4,
    },
    {
      name: 'Fasilitas Ruangan',
      icon: 'Building2',
      description: 'Fasilitas penunjang ruangan kantor dan gedung',
      sortOrder: 5,
    },
    {
      name: 'Peralatan Lainnya',
      icon: 'Wrench',
      description: 'Peralatan operasional lainnya',
      sortOrder: 6,
    },
  ];

  const insertedCategories = await db
    .insert(schema.categories)
    .values(categoriesData)
    .returning();

  console.log(`   ✅ Created ${insertedCategories.length} categories`);

  // Build category lookup by name
  const categoryMap = new Map(
    insertedCategories.map((c) => [c.name, c.id])
  );

  // ── 3. Seed Asset Types ──────────────────────────────────────────────────

  console.log('🏷️  Creating asset types...');
  const assetTypesData: schema.NewAssetType[] = [
    // Kendaraan
    { categoryId: categoryMap.get('Kendaraan')!, name: 'Mobil', icon: 'Car' },
    { categoryId: categoryMap.get('Kendaraan')!, name: 'Motor', icon: 'Bike' },

    // Peralatan Labor
    {
      categoryId: categoryMap.get('Peralatan Labor')!,
      name: 'Mesin Fogging',
      icon: 'Wind',
    },
    {
      categoryId: categoryMap.get('Peralatan Labor')!,
      name: 'Peralatan Labor',
      icon: 'FlaskConical',
    },

    // Teknologi & Komunikasi
    {
      categoryId: categoryMap.get('Peralatan Teknologi & Komunikasi')!,
      name: 'Komputer',
      icon: 'Monitor',
    },
    {
      categoryId: categoryMap.get('Peralatan Teknologi & Komunikasi')!,
      name: 'Printer',
      icon: 'Printer',
    },
    {
      categoryId: categoryMap.get('Peralatan Teknologi & Komunikasi')!,
      name: 'Peralatan Teknologi',
      icon: 'Smartphone',
    },

    // Safety & K3
    {
      categoryId: categoryMap.get('Safety & K3')!,
      name: 'APAR',
      icon: 'FireExtinguisher',
    },

    // Fasilitas Ruangan
    {
      categoryId: categoryMap.get('Fasilitas Ruangan')!,
      name: 'AC',
      icon: 'AirVent',
    },
    {
      categoryId: categoryMap.get('Fasilitas Ruangan')!,
      name: 'Genset',
      icon: 'Zap',
    },
  ];

  const insertedAssetTypes = await db
    .insert(schema.assetTypes)
    .values(assetTypesData)
    .returning();

  console.log(`   ✅ Created ${insertedAssetTypes.length} asset types`);

  // Build asset type lookup by name
  const assetTypeMap = new Map(
    insertedAssetTypes.map((at) => [at.name, at.id])
  );

  // ── 4. Seed Assets ───────────────────────────────────────────────────────

  console.log('📦 Creating sample assets...');
  const assetsData: schema.NewAsset[] = [
    {
      id: 'MOB-001',
      name: 'Toyota Avanza - Mobil Dinas Kepala',
      categoryId: categoryMap.get('Kendaraan')!,
      assetTypeId: assetTypeMap.get('Mobil')!,
      location: 'Garasi Kantor',
      plateNumber: 'BM 1234 AB',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'MOB-002',
      name: 'Daihatsu Xenia - Mobil Operasional',
      categoryId: categoryMap.get('Kendaraan')!,
      assetTypeId: assetTypeMap.get('Mobil')!,
      location: 'Garasi Kantor',
      plateNumber: 'BM 5678 CD',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'MTR-001',
      name: 'Honda Beat - Motor Operasional 1',
      categoryId: categoryMap.get('Kendaraan')!,
      assetTypeId: assetTypeMap.get('Motor')!,
      location: 'Garasi Kantor',
      plateNumber: 'BM 9012 EF',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'APR-001',
      name: 'APAR Powder 6Kg - Lobby Utama',
      categoryId: categoryMap.get('Safety & K3')!,
      assetTypeId: assetTypeMap.get('APAR')!,
      location: 'Lobby Lantai 1',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'GEN-001',
      name: 'Genset Perkins 100 KVA',
      categoryId: categoryMap.get('Fasilitas Ruangan')!,
      assetTypeId: assetTypeMap.get('Genset')!,
      location: 'Ruang Genset Belakang',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'AC-001',
      name: 'AC Daikin 2 PK - Ruang Kepala',
      categoryId: categoryMap.get('Fasilitas Ruangan')!,
      assetTypeId: assetTypeMap.get('AC')!,
      location: 'Ruang Kepala Lt. 2',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'KOM-001',
      name: 'Komputer Desktop - Admin Umum',
      categoryId: categoryMap.get('Peralatan Teknologi & Komunikasi')!,
      assetTypeId: assetTypeMap.get('Komputer')!,
      location: 'Ruang Tata Usaha',
      lastStatus: 'Belum Diinspeksi',
    },
    {
      id: 'PRN-001',
      name: 'Printer HP LaserJet Pro MFP',
      categoryId: categoryMap.get('Peralatan Teknologi & Komunikasi')!,
      assetTypeId: assetTypeMap.get('Printer')!,
      location: 'Ruang Tata Usaha',
      lastStatus: 'Belum Diinspeksi',
    },
  ];

  const insertedAssets = await db
    .insert(schema.assets)
    .values(assetsData)
    .returning();

  console.log(`   ✅ Created ${insertedAssets.length} assets`);

  // ── 5. Seed Checklist Templates ──────────────────────────────────────────

  console.log('📋 Creating checklist templates...');
  const checklistValues: schema.NewChecklistTemplate[] = [];

  for (const [typeName, items] of Object.entries(CHECKLISTS)) {
    const typeId = assetTypeMap.get(typeName);
    if (typeId) {
      checklistValues.push({
        assetTypeId: typeId,
        items,
      });
    } else {
      console.warn(`   ⚠️  Asset type "${typeName}" not found, skipping checklist`);
    }
  }

  const insertedChecklists = await db
    .insert(schema.checklistTemplates)
    .values(checklistValues)
    .returning();

  console.log(`   ✅ Created ${insertedChecklists.length} checklist templates`);

  // ── Summary ──────────────────────────────────────────────────────────────

  console.log('\n════════════════════════════════════════════════');
  console.log('🎉 SMAT PRO Database seeded successfully!');
  console.log('════════════════════════════════════════════════');
  console.log(`   Users:               ${insertedUsers.length}`);
  console.log(`   Categories:          ${insertedCategories.length}`);
  console.log(`   Asset Types:         ${insertedAssetTypes.length}`);
  console.log(`   Assets:              ${insertedAssets.length}`);
  console.log(`   Checklist Templates: ${insertedChecklists.length}`);
  console.log('════════════════════════════════════════════════');
  console.log('\n📌 Default login credentials:');
  console.log('   super_admin / Super@dmin123  (Super Admin)');
  console.log('   admin       / Admin@123      (Admin)');
  console.log('   petugas     / Petugas@123    (Inspector)');
  console.log('════════════════════════════════════════════════\n');
}

// ─── Run ─────────────────────────────────────────────────────────────────────

seed()
  .then(() => {
    process.exit(0);
  })
  .catch((error: unknown) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  });
