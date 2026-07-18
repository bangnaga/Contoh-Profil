import { ProfileData, PortfolioItem, MedicationReminder } from './types';

export const defaultProfile: ProfileData = {
  name: 'Ahmad Fauzi, S.Farm (Cand.)',
  title: 'Pharmacy Student & Health Educator',
  university: 'Universitas Indonesia',
  semester: 'Semester 7 (Tingkat Akhir)',
  bio: 'Mahasiswa akhir program studi S1 Farmasi dengan minat mendalam pada Farmasi Klinis, Farmakoterapi, serta Edukasi Kesehatan Masyarakat. Aktif menulis ulasan obat ilmiah populer dan mengampanyekan gerakan penggunaan obat yang bijak (DAGUSIBU) untuk mewujudkan Patient Safety.',
  email: 'ahmad.fauzi@ui.ac.id',
  linkedin: 'https://linkedin.com/in/ahmad-fauzi-pharm',
  github: 'https://github.com/ahmadfauzi-pharm',
  avatarSeed: 'ahmad-fauzi',
};

export const defaultPortfolio: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Analisis Komparatif: Parasetamol vs Ibuprofen dalam Manajemen Demam Anak',
    category: 'Review Obat',
    drugName: 'Paracetamol & Ibuprofen',
    date: '12 Juni 2026',
    summary: 'Studi literatur farmakologis mengenai mekanisme aksi, efikasi antipiretik, serta profil keamanan sistem pencernaan pada penggunaan parasetamol dibanding ibuprofen untuk pasien pediatrik.',
    content: `### Pendahuluan
Demam pada anak merupakan salah satu keluhan paling umum yang dihadapi oleh tenaga medis dan orang tua. Dua agen antipiretik yang paling sering digunakan secara luas adalah Parasetamol (Asetaminofen) dan Ibuprofen. Artikel ini mengulas perbandingan efikasi dan profil keamanan keduanya berdasarkan bukti klinis terkini.

### Mekanisme Aksi (Farmakodinamika)
1. **Parasetamol**: Bekerja terutama dengan menghambat sintesis prostaglandin di Sistem Saraf Pusat (SSP). Efek anti-inflamasinya sangat lemah di jaringan perifer karena adanya peroksida seluler yang menonaktifkannya.
2. **Ibuprofen**: Merupakan golongan NSAID (Non-Steroidal Anti-Inflammatory Drug) yang menghambat enzim Siklooksigenase-1 (COX-1) dan Siklooksigenase-2 (COX-2) secara reversibel di SSP maupun perifer, sehingga mengurangi produksi prostaglandin perifer secara signifikan. Hal ini memberikannya efek anti-inflamasi tambahan selain antipiretik dan analgesik.

### Efikasi Klinis
- **Kecepatan Penurunan Suhu**: Studi menunjukkan bahwa ibuprofen dosis 10 mg/kgBB memberikan efek penurunan demam yang sedikit lebih cepat dan bertahan lebih lama (hingga 6-8 jam) dibandingkan parasetamol dosis 15 mg/kgBB (yang bertahan sekitar 4-6 jam).
- **Dosis Maksimum**: 
  - Parasetamol: 10-15 mg/kgBB per dosis (maksimal 4 kali sehari, dosis harian maksimal 75 mg/kgBB atau 4 gram).
  - Ibuprofen: 5-10 mg/kgBB per dosis (maksimal 3-4 kali sehari, dosis harian maksimal 40 mg/kgBB).

### Profil Keamanan dan Efek Samping
- **Toksisitas Hepar**: Parasetamol dimetabolisme di hati. Pada dosis berlebih, cadangan glutation habis, menyebabkan akumulasi metabolit toksik NAPQI yang memicu nekrosis sentrilobular hati. Parasetamol sangat aman pada rentang dosis terapi.
- **Efek Samping Gastrointestinal (GI) dan Ginjal**: Ibuprofen dapat mengiritasi mukosa lambung karena menghambat prostaglandin pelindung lambung (COX-1). Penggunaan jangka panjang atau pada anak yang mengalami dehidrasi juga berisiko menurunkan laju filtrasi glomerulus ginjal. Oleh karena itu, ibuprofen tidak direkomendasikan pada anak di bawah usia 6 bulan tanpa pengawasan dokter.

### Kesimpulan & Rekomendasi Konseling
Parasetamol tetap menjadi pilihan pertama (first-line) untuk penanganan demam anak karena indeks terapinya yang aman dan minim efek samping lambung. Ibuprofen dapat dipertimbangkan sebagai alternatif yang efektif jika demam tinggi tidak merespon parasetamol, atau jika disertai peradangan aktif, dengan catatan anak terhidrasi dengan baik dan berusia di atas 6 bulan.`,
    tags: ['Pediatri', 'Farmakologi', 'Antipiretik', 'NSAID'],
    author: 'Ahmad Fauzi',
  },
  {
    id: 'p2',
    title: 'Studi Interaksi Farmakodinamik Warfarin dengan Sayuran Hijau (Vitamin K)',
    category: 'Review Obat',
    drugName: 'Warfarin',
    date: '28 Mei 2026',
    summary: 'Ulasan mendalam mengenai interaksi klinis warfarin sebagai antikoagulan dengan asupan vitamin K dari makanan sehari-hari, serta penyusunan panduan edukasi diet untuk pasien rawat jalan.',
    content: `### Latar Belakang
Warfarin adalah obat antikoagulan oral golongan antagonis vitamin K yang sering digunakan untuk mencegah stroke pada pasien fibrilasi atrium, serta terapi deep vein thrombosis (DVT). Tantangan terbesar terapi warfarin adalah indeks terapi yang sempit, yang mengharuskan pemantauan nilai INR (International Normalized Ratio) secara ketat (target berkisar antara 2.0 hingga 3.0).

### Mekanisme Interaksi
Warfarin bekerja dengan menghambat enzim Vitamin K Epoxide Reductase Complex 1 (VKORC1), sehingga menghalangi daur ulang vitamin K yang diperlukan untuk aktivasi faktor-faktor koagulasi (Faktor II, VII, IX, dan X). 

Ketika pasien mengonsumsi makanan yang kaya akan Vitamin K (seperti bayam, kangkung, brokoli, dan selada) dalam jumlah besar secara mendadak, kadar vitamin K dalam sirkulasi akan meningkat. Vitamin K yang melimpah ini secara langsung melampaui efek blokade warfarin, mengaktifkan kembali kaskade pembekuan darah, sehingga menurunkan efektivitas warfarin dan meningkatkan risiko trombosis (pembekuan darah).

### Dampak Klinis pada Nilai INR
- **Asupan Vitamin K Berlebih**: Menurunkan waktu pembekuan darah (INR turun < 2.0), meningkatkan risiko penggumpalan darah berbahaya.
- **Asupan Vitamin K Sangat Rendah**: Meningkatkan sensitivitas warfarin (INR naik > 3.0), memicu risiko perdarahan hebat (misal gusi berdarah, memar, atau perdarahan internal).

### Strategi Manajemen Diet & Konseling Apoteker
Mitos utama yang sering salah dipahami adalah *"pasien warfarin harus menghindari sayuran hijau sama sekali"*. Edukasi farmasi modern menekankan konsep konsistensi:
1. **Konsistensi Asupan**: Pasien diinstruksikan untuk mempertahankan porsi makan sayuran hijau yang konsisten dari hari ke hari (tidak makan bayam dalam porsi sangat banyak dalam satu hari, lalu tidak makan sama sekali di hari berikutnya).
2. **Penyesuaian Dosis**: Dosis warfarin disesuaikan berdasarkan kebiasaan makan harian pasien yang stabil, bukan sebaliknya memaksa pasien mengubah diet sehat mereka secara drastis.
3. **Edukasi Tanda Bahaya**: Pasien diajarkan mengenali gejala efek samping warfarin seperti memar yang tidak jelas sebabnya, urin berwarna kemerahan, atau mimisan.`,
    tags: ['Antikoagulan', 'Interaksi Obat', 'Nutrisi', 'Farmasi Klinis'],
    author: 'Ahmad Fauzi',
  },
  {
    id: 'p3',
    title: 'DAGUSIBU: Langkah Cerdas Mengelola Obat Rumah Tangga secara Aman',
    category: 'Artikel Kesehatan',
    date: '10 April 2026',
    summary: 'Artikel edukasi publik mengenai gerakan nasional DAGUSIBU (Dapatkan, Gunakan, Simpan, Buang) guna meminimalisir penyalahgunaan obat dan pencemaran lingkungan di lingkungan warga binaan.',
    content: `### Pendahuluan
Banyaknya obat bebas yang beredar di masyarakat sering kali tidak diimbangi dengan pengetahuan cara mengelola obat yang aman. Akibatnya, banyak obat kedaluwarsa menumpuk di rumah, dibuang sembarangan hingga mencemari tanah, atau bahkan disalahgunakan. Pengurus Ikatan Apoteker Indonesia (IAI) merumuskan gerakan edukasi **DAGUSIBU** untuk membimbing masyarakat.

### 1. DApatkan Obat dengan Benar
Masyarakat dihimbau membeli obat hanya di sarana pelayanan kesehatan resmi:
- **Apotek Resmi, Rumah Sakit, atau Puskesmas**: Menjamin keaslian obat (terhindar dari obat palsu) serta menjamin penyimpanan obat sesuai standar suhu farmasi.
- **Periksa Logo Obat**: 
  - Hijau: Obat Bebas.
  - Biru: Obat Bebas Terbatas.
  - Merah dengan huruf 'K': Obat Keras (Wajib Resep Dokter).

### 2. GUnakan Obat dengan Benar
Gunakan obat sesuai aturan pemakaian yang tertera pada kemasan atau penjelasan apoteker:
- **Kepatuhan Aturan**: Minum obat tepat waktu (misalnya "tiap 8 jam" untuk dosis 3x sehari, bukan sekadar pagi-siang-malam).
- **Tuntaskan Antibiotik**: Mencegah terjadinya resistensi bakteri.
- **Konsultasikan Efek Samping**: Hubungi apoteker jika merasa tidak nyaman setelah minum obat.

### 3. SImpan Obat dengan Benar
Penyimpanan yang salah merusak efektivitas zat aktif obat sebelum masa kedaluwarsa tiba:
- **Jauhkan dari Sinar Matahari Langsung**: Simpan di tempat sejuk dan kering (suhu kamar < 30°C).
- **Simpan di Wadah Asli**: Pertahankan etiket asli obat agar tidak tertukar.
- **Jauhkan dari Jangkauan Anak-anak**: Untuk mencegah kecelakaan konsumsi obat tidak sengaja.
- **Suhu Khusus**: Simpan insulin atau sirup kering tertentu di lemari es (suhu 2-8°C, jangan dibekukan).

### 4. BUpas (BUang) Obat dengan Benar
Membuang obat sembarangan berisiko disalahgunakan oknum pembuat obat palsu atau merusak ekosistem air/tanah:
- **Hancurkan Sediaan**: Keluar tablet/kapsul dari blister, hancurkan, campur dengan tanah atau sampah organik agar tidak bisa diambil kembali.
- **Rusak Kemasan**: Gunting etiket, hancurkan botol plastik atau dus kemasan sebelum dibuang ke tempat sampah.
- **Sirup**: Encerkan sirup dengan air dan buang ke saluran pembuangan air (pastikan dilarutkan terlebih dahulu).`,
    tags: ['Edukasi Publik', 'DAGUSIBU', 'Apoteker Keluarga', 'Keamanan Obat'],
    author: 'Ahmad Fauzi',
  },
  {
    id: 'p4',
    title: 'Ancaman "Silent Pandemic" Resistensi Antimikroba (AMR) di Indonesia',
    category: 'Artikel Kesehatan',
    date: '15 Maret 2026',
    summary: 'Tinjauan kritis tentang penyalahgunaan antibiotik di kalangan masyarakat umum dan urgensi kolaborasi interprofesional untuk menekan laju resistensi bakteri pembunuh.',
    content: `### Menghadapi "Silent Pandemic"
Sementara perhatian dunia sering tertuju pada pandemi virus baru, ancaman yang jauh lebih sunyi namun mematikan terus berkembang di sekitar kita: **Resistensi Antimikroba (AMR)**. Organisasi Kesehatan Dunia (WHO) memproyeksikan bahwa pada tahun 2050, infeksi akibat bakteri kebal obat dapat merenggut hingga 10 juta jiwa per tahun jika tidak ada tindakan preventif yang radikal.

### Mengapa Bakteri Menjadi Kebal?
Resistensi sebenarnya adalah proses evolusi alami bakteri. Namun, tindakan manusia mempercepat proses ini secara eksponensial melalui beberapa faktor:
1. **Penggunaan Antibiotik Tanpa Resep**: Membeli antibiotik secara bebas di warung atau toko obat tidak berizin untuk penyakit akibat virus (seperti flu, batuk, atau diare biasa). Antibiotik hanya bekerja melawan bakteri, bukan virus!
2. **Kepatuhan yang Rendah**: Berhenti meminum antibiotik setelah gejala mereda sebelum dosis habis. Hal ini meninggalkan bakteri terkuat yang setengah mati bertahan, bermutasi, dan menjadi kebal.
3. **Penyalahgunaan di Sektor Peternakan**: Menggunakan antibiotik sebagai pemacu pertumbuhan hewan (growth promoter) yang kemudian residunya masuk ke rantai makanan manusia.

### Peran Krusial Calon Apoteker
Sebagai calon garda depan pelayanan kefarmasian, apoteker memiliki tanggung jawab moral:
- **Skrining Resep**: Menolak penyerahan antibiotik tanpa resep dokter yang sah, serta melakukan konfirmasi indikasi medis kepada dokter penulis resep.
- **Konseling Berkelanjutan**: Memberikan edukasi yang jelas saat menyerahkan antibiotik, mengingatkan pasien dengan kalimat: *"Antibiotik ini wajib dihabiskan pada jam yang sama setiap hari agar infeksinya sembuh total dan tidak kebal."*
- **Kampanye Antimicrobial Stewardship (Penatagunaan Antimikroba)**: Terlibat dalam komite pengendalian infeksi di rumah sakit untuk membatasi peresepan antibiotik spektrum luas yang berlebihan.`,
    tags: ['Antibiotik', 'Resistensi Bakteri', 'Kesehatan Global', 'Pelayanan Farmasi'],
    author: 'Ahmad Fauzi',
  }
];

export const defaultReminders: MedicationReminder[] = [
  {
    id: 'r1',
    drugName: 'Captopril 25 mg',
    time: '06:00',
    dosage: '1 Tablet',
    instruction: 'Sebelum Makan',
    isTaken: false,
  },
  {
    id: 'r2',
    drugName: 'Amoxicillin 500 mg',
    time: '14:00',
    dosage: '1 Tablet',
    instruction: 'Sesudah Makan',
    isTaken: true,
    takenAt: '13:58',
  },
  {
    id: 'r3',
    drugName: 'Simvastatin 20 mg',
    time: '21:00',
    dosage: '1 Tablet',
    instruction: 'Sebelum Makan',
    isTaken: false,
  },
];
