// Database seed and reference content for TumbuhKata.com

export interface Question {
  id: string;
  ageGroup: number; // in months
  domain: 'reseptif' | 'ekspresif' | 'sosial' | 'artikulasi';
  questionText: string;
  tooltipText?: string;
}

export interface Milestone {
  id: string;
  ageGroup: number; // in months
  domain: 'reseptif' | 'ekspresif' | 'sosial' | 'artikulasi';
  description: string;
  category: 'sudah' | 'belum' | 'proses';
}

export interface StimulationActivity {
  id: string;
  title: string;
  ageMin: number; // in months
  ageMax: number; // in months
  domain: 'reseptif' | 'ekspresif' | 'sosial' | 'artikulasi';
  context: 'sarapan' | 'mandi' | 'bermain' | 'jalan-jalan' | 'sebelum tidur';
  durationMinutes: number;
  instructions: string[];
  conversationScript: string;
  difficulty: 'pemula' | 'menengah' | 'mahir';
}

export interface ReferralResource {
  id: string;
  category: 'SLP' | 'Pediatrician' | 'Psychologist';
  name: string;
  description: string;
  contact: string;
  location: string;
}

export const SCREENING_QUESTIONS: Question[] = [
  // 6 Bulan
  {
    id: 'q_6_res_1',
    ageGroup: 6,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda menoleh atau mencari sumber suara ketika Anda membuat suara berisik di dekatnya?',
    tooltipText: 'Suara bisa berupa tepuk tangan ringan atau bunyi mainan di luar jangkauan pandangan matanya.'
  },
  {
    id: 'q_6_exp_1',
    ageGroup: 6,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda mengeluarkan suara mengoceh (babbling) dengan konsonan seperti "ba-ba", "ma-ma", atau "da-da"?',
    tooltipText: 'Ocehan ini belum tentu memiliki arti khusus, namun menandakan anak sedang mengeksplorasi suaranya.'
  },
  {
    id: 'q_6_sos_1',
    ageGroup: 6,
    domain: 'sosial',
    questionText: 'Apakah anak Anda menatap mata Anda saat Anda mengajaknya berbicara atau tersenyum padanya?',
    tooltipText: 'Kontak mata adalah dasar komunikasi sosial pertama pada anak.'
  },

  // 12 Bulan
  {
    id: 'q_12_res_1',
    ageGroup: 12,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda menghentikan aktivitasnya sejenak atau melihat ke arah Anda ketika Anda mengucapkan kata "tidak" atau "jangan"?',
  },
  {
    id: 'q_12_exp_1',
    ageGroup: 12,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda bisa mengucapkan minimal 1 atau 2 kata bermakna (misal "mama" hanya untuk ibunya, atau "mam" untuk makan)?',
    tooltipText: 'Kata-kata ini harus digunakan secara konsisten untuk merujuk pada objek/orang yang sama.'
  },
  {
    id: 'q_12_sos_1',
    ageGroup: 12,
    domain: 'sosial',
    questionText: 'Apakah anak Anda menunjuk dengan jari telunjuk ketika ingin meminta atau menunjukkan sesuatu yang menarik perhatiannya?',
    tooltipText: 'Menunjuk menggunakan jari telunjuk (pointing) adalah milestone sosial-pragmatik yang sangat penting pada usia 1 tahun.'
  },

  // 18 Bulan
  {
    id: 'q_18_res_1',
    ageGroup: 18,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda dapat mengikuti instruksi satu langkah sederhana tanpa bantuan bahasa tubuh (misal "ambil bolanya" tanpa Anda menunjuk bolanya)?',
  },
  {
    id: 'q_18_exp_1',
    ageGroup: 18,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda memiliki minimal 6 hingga 10 kosakata aktif yang diucapkan dengan jelas (misal: susu, mau, dadah, bola, mobil)?',
  },
  {
    id: 'q_18_sos_1',
    ageGroup: 18,
    domain: 'sosial',
    questionText: 'Apakah anak Anda menoleh dan menatap Anda secara langsung dalam waktu 2 detik ketika namanya dipanggil?',
  },

  // 24 Bulan (2 Tahun)
  {
    id: 'q_24_res_1',
    ageGroup: 24,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda dapat menunjuk minimal 4-5 bagian tubuhnya sendiri atau menunjuk gambar yang tepat dalam buku saat Anda menyebutkannya?',
  },
  {
    id: 'q_24_exp_1',
    ageGroup: 24,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda mulai merangkai minimal 2 kata secara spontan untuk mengekspresikan keinginannya (misal "mau susu", "bapak pergi", "minta roti")?',
    tooltipText: 'Kalimat 2 kata ini bukan sekadar meniru ucapan orang lain secara instan (ekolalia).'
  },
  {
    id: 'q_24_sos_1',
    ageGroup: 24,
    domain: 'sosial',
    questionText: 'Apakah anak Anda meniru tindakan atau kebiasaan sehari-hari Anda di rumah (seperti pura-pura menyapu, menyuapi boneka, atau memegang telepon)?',
  },

  // 3 Tahun (36 Bulan)
  {
    id: 'q_36_res_1',
    ageGroup: 36,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda memahami konsep kata depan sederhana seperti meletakkan mainan "di atas", "di bawah", atau "di dalam" kotak?',
  },
  {
    id: 'q_36_exp_1',
    ageGroup: 36,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda sering berbicara menggunakan kalimat yang terdiri dari 3 kata atau lebih (misal: "aku mau main", "kucingnya tidur di sana")?',
  },
  {
    id: 'q_36_sos_1',
    ageGroup: 36,
    domain: 'sosial',
    questionText: 'Apakah anak Anda dapat melakukan kontak mata yang nyaman dan konsisten selama percakapan berlangsung?',
  },
  {
    id: 'q_36_art_1',
    ageGroup: 36,
    domain: 'artikulasi',
    questionText: 'Apakah ucapan anak Anda sudah dapat dipahami minimal 50% oleh orang asing yang jarang berinteraksi dengannya?',
    tooltipText: 'Orang asing merujuk pada kerabat jauh, tetangga, atau dokter anak.'
  },

  // 4 Tahun (48 Bulan)
  {
    id: 'q_48_res_1',
    ageGroup: 48,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda memahami sebagian besar pertanyaan sederhana dengan kata tanya "siapa", "apa", dan "di mana"?',
  },
  {
    id: 'q_48_exp_1',
    ageGroup: 48,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda dapat menceritakan kembali sebuah kejadian sederhana secara berurutan (misal: "tadi di sekolah aku makan donat, terus main perosotan")?',
  },
  {
    id: 'q_48_sos_1',
    ageGroup: 48,
    domain: 'sosial',
    questionText: 'Apakah anak Anda tertarik bermain interaktif dengan anak seusianya, seperti berbagi mainan atau bermain peran bersama?',
  },
  {
    id: 'q_48_art_1',
    ageGroup: 48,
    domain: 'artikulasi',
    questionText: 'Apakah anak Anda dapat mengucapkan sebagian besar kata dengan konsonan dasar (p, b, m, t, d, n, h) secara jelas tanpa cadel berat?',
  },

  // 5 Tahun (60 Bulan)
  {
    id: 'q_60_res_1',
    ageGroup: 60,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda dapat mengikuti 3 instruksi beruntun secara tepat (misal: "taruh tas di meja, cuci tangan, lalu kemari")?',
  },
  {
    id: 'q_60_exp_1',
    ageGroup: 60,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda dapat menjelaskan kegunaan dari benda-benda umum (misal ketika ditanya "gunting buat apa?", anak menjawab "buat potong kertas")?',
  },
  {
    id: 'q_60_sos_1',
    ageGroup: 60,
    domain: 'sosial',
    questionText: 'Apakah anak Anda bisa bergantian berbicara secara responsif tanpa terus-menerus menyela ketika diajak mengobrol?',
  },
  {
    id: 'q_60_art_1',
    ageGroup: 60,
    domain: 'artikulasi',
    questionText: 'Apakah perkataan anak Anda sudah dapat dipahami sepenuhnya (hampir 100%) oleh orang dewasa lainnya?',
  },

  // 6 Tahun (72 Bulan)
  {
    id: 'q_72_res_1',
    ageGroup: 72,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda memahami hubungan sebab-akibat sederhana (misalnya: "Kenapa kita pakai payung kalau hujan?")?',
  },
  {
    id: 'q_72_exp_1',
    ageGroup: 72,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda bisa mendefinisikan kata-kata sederhana atau menggunakan kalimat dengan tata bahasa yang sebagian besar benar?',
  },
  {
    id: 'q_72_sos_1',
    ageGroup: 72,
    domain: 'sosial',
    questionText: 'Apakah anak Anda dapat mengikuti aturan permainan kelompok yang sederhana (seperti ular tangga atau petak umpet)?',
  },
  {
    id: 'q_72_art_1',
    ageGroup: 72,
    domain: 'artikulasi',
    questionText: 'Apakah anak Anda sudah dapat melafalkan suara sulit seperti "r", "l", "s", dan "k" dengan benar dalam kalimat?',
  },

  // 7 Tahun (84 Bulan)
  {
    id: 'q_84_res_1',
    ageGroup: 84,
    domain: 'reseptif',
    questionText: 'Apakah anak Anda mampu memahami humor sederhana atau teka-teki kata?',
  },
  {
    id: 'q_84_exp_1',
    ageGroup: 84,
    domain: 'ekspresif',
    questionText: 'Apakah anak Anda dapat menceritakan kembali plot dari buku cerita atau kartun kesukaannya secara detail?',
  },
  {
    id: 'q_84_sos_1',
    ageGroup: 84,
    domain: 'sosial',
    questionText: 'Apakah anak Anda menunjukkan empati dengan menghibur temannya yang sedang sedih atau terluka?',
  },
  {
    id: 'q_84_art_1',
    ageGroup: 84,
    domain: 'artikulasi',
    questionText: 'Apakah ucapan anak Anda sudah terdengar persis seperti cara bicara orang dewasa, tanpa ada distorsi bunyi huruf konsonan?',
  }
];

export const MILESTONES: Milestone[] = [
  // 6 Bulan
  { id: 'm_6_1', ageGroup: 6, domain: 'reseptif', description: 'Menoleh ke arah sumber suara', category: 'sudah' },
  { id: 'm_6_2', ageGroup: 6, domain: 'ekspresif', description: 'Mengeluarkan suara ocehan (cooing & babbling)', category: 'sudah' },
  { id: 'm_6_3', ageGroup: 6, domain: 'sosial', description: 'Merespons senyuman dengan senyuman kembali', category: 'sudah' },

  // 12 Bulan
  { id: 'm_12_1', ageGroup: 12, domain: 'reseptif', description: 'Merespons kata "tidak" atau nama panggilannya sendiri', category: 'sudah' },
  { id: 'm_12_2', ageGroup: 12, domain: 'ekspresif', description: 'Mengucapkan 1-2 kata bermakna (misal: mama, papa, dadah)', category: 'sudah' },
  { id: 'm_12_3', ageGroup: 12, domain: 'sosial', description: 'Menunjuk objek dengan jari telunjuk untuk berkomunikasi', category: 'sudah' },

  // 18 Bulan
  { id: 'm_18_1', ageGroup: 18, domain: 'reseptif', description: 'Mengikuti perintah satu langkah tanpa bantuan gestur', category: 'sudah' },
  { id: 'm_18_2', ageGroup: 18, domain: 'ekspresif', description: 'Memiliki 6-10 kosakata aktif diucapkan secara konsisten', category: 'sudah' },
  { id: 'm_18_3', ageGroup: 18, domain: 'sosial', description: 'Menatap mata saat berinteraksi langsung', category: 'sudah' },

  // 24 Bulan
  { id: 'm_24_1', ageGroup: 24, domain: 'reseptif', description: 'Menunjuk bagian tubuh saat diminta', category: 'sudah' },
  { id: 'm_24_2', ageGroup: 24, domain: 'ekspresif', description: 'Merangkai frase 2 kata bermakna secara mandiri', category: 'sudah' },
  { id: 'm_24_3', ageGroup: 24, domain: 'sosial', description: 'Meniru aktivitas pengasuh sehari-hari di rumah', category: 'sudah' },

  // 3 Tahun (36 Bulan)
  { id: 'm_36_1', ageGroup: 36, domain: 'reseptif', description: 'Memahami kata depan sederhana seperti "atas", "bawah"', category: 'sudah' },
  { id: 'm_36_2', ageGroup: 36, domain: 'ekspresif', description: 'Berbicara menggunakan kalimat 3 kata secara teratur', category: 'sudah' },
  { id: 'm_36_3', ageGroup: 36, domain: 'sosial', description: 'Bermain peran secara sederhana (pretend play)', category: 'sudah' },
  { id: 'm_36_4', ageGroup: 36, domain: 'artikulasi', description: 'Ucapan dipahami hingga 50% oleh orang asing', category: 'sudah' },

  // 4 Tahun (48 Bulan)
  { id: 'm_48_1', ageGroup: 48, domain: 'reseptif', description: 'Memahami pertanyaan kata tanya "apa", "siapa", "di mana"', category: 'sudah' },
  { id: 'm_48_2', ageGroup: 48, domain: 'ekspresif', description: 'Menceritakan urutan kejadian sederhana secara runtut', category: 'sudah' },
  { id: 'm_48_3', ageGroup: 48, domain: 'sosial', description: 'Mulai berinteraksi dan bermain bersama teman sebaya', category: 'sudah' },
  { id: 'm_48_4', ageGroup: 48, domain: 'artikulasi', description: 'Sebagian besar pengucapan huruf konsonan terdengar jelas', category: 'sudah' },

  // 5 Tahun (60 Bulan)
  { id: 'm_60_1', ageGroup: 60, domain: 'reseptif', description: 'Mengikuti instruksi 3 langkah secara berurutan', category: 'sudah' },
  { id: 'm_60_2', ageGroup: 60, domain: 'ekspresif', description: 'Mendeskripsikan fungsi/kegunaan dari benda di sekitarnya', category: 'sudah' },
  { id: 'm_60_3', ageGroup: 60, domain: 'sosial', description: 'Mampu bercakap-cakap dua arah secara bergantian', category: 'sudah' },
  { id: 'm_60_4', ageGroup: 60, domain: 'artikulasi', description: 'Ucapan dipahami 100% oleh orang asing', category: 'sudah' },

  // 6 Tahun (72 Bulan)
  { id: 'm_72_1', ageGroup: 72, domain: 'reseptif', description: 'Memahami sebab-akibat sederhana', category: 'sudah' },
  { id: 'm_72_2', ageGroup: 72, domain: 'ekspresif', description: 'Menggunakan kalimat dengan tata bahasa yang benar', category: 'sudah' },
  { id: 'm_72_3', ageGroup: 72, domain: 'sosial', description: 'Mengikuti aturan permainan berkelompok', category: 'sudah' },
  { id: 'm_72_4', ageGroup: 72, domain: 'artikulasi', description: 'Mampu melafalkan huruf r, l, s secara sempurna', category: 'sudah' },

  // 7 Tahun (84 Bulan)
  { id: 'm_84_1', ageGroup: 84, domain: 'reseptif', description: 'Memahami teka-teki kata atau humor ringan', category: 'sudah' },
  { id: 'm_84_2', ageGroup: 84, domain: 'ekspresif', description: 'Menceritakan detail buku cerita atau film kesukaan', category: 'sudah' },
  { id: 'm_84_3', ageGroup: 84, domain: 'sosial', description: 'Menunjukkan empati terhadap teman sebaya', category: 'sudah' },
  { id: 'm_84_4', ageGroup: 84, domain: 'artikulasi', description: 'Cara melafalkan kata sudah persis orang dewasa', category: 'sudah' }
];

export const STIMULATION_ACTIVITIES: StimulationActivity[] = [
  // 0-12 Bulan
  {
    id: 'act_1',
    title: 'Menirukan Suara Hewan & Wajah Lucu',
    ageMin: 0,
    ageMax: 12,
    domain: 'ekspresif',
    context: 'bermain',
    durationMinutes: 5,
    instructions: [
      'Posisikan wajah Anda sejajar dengan wajah anak (jarak sekitar 30 cm).',
      'Buat ekspresi lucu, lalu bunyikan suara hewan yang sederhana seperti "mooo", "mbeee", atau "cit-cit".',
      'Tunggu respons anak. Jika anak mengeluarkan suara atau tersenyum, tirukan kembali suaranya.',
      'Lakukan berulang-ulang dengan intonasi yang ceria.'
    ],
    conversationScript: '"Lihat Ibu/Ayah sayang... Sapi bunyinya: Mooo! Bisa ikuti? Moooo~ Pinter sekali anak soleh/soleha!"',
    difficulty: 'pemula'
  },
  {
    id: 'act_2',
    title: 'Bercermin dan Menunjuk Diri',
    ageMin: 0,
    ageMax: 12,
    domain: 'reseptif',
    context: 'mandi',
    durationMinutes: 5,
    instructions: [
      'Bawa anak berdiri atau duduk di depan cermin besar setelah mandi.',
      'Tunjuk bayangan anak di cermin lalu sebut namanya dengan jelas.',
      'Tunjuk bayangan Anda lalu sebut "Ibu" atau "Ayah".',
      'Pegang tangan anak dengan lembut, bantu dia menunjuk hidung atau pipinya sendiri di depan cermin.'
    ],
    conversationScript: '"Lihat di cermin sayang. Siapa itu? Itu Adek [Nama]! Dan ini siapa? Ini Ibu. Mana hidungnya Adek? Ini dia!"',
    difficulty: 'pemula'
  },

  // 12-24 Bulan
  {
    id: 'act_3',
    title: 'Bermain Tebak Mainan dalam Kotak',
    ageMin: 12,
    ageMax: 24,
    domain: 'reseptif',
    context: 'bermain',
    durationMinutes: 10,
    instructions: [
      'Masukkan beberapa benda atau mainan yang disukai anak ke dalam sebuah kotak tertutup.',
      'Buka kotak secara dramatis dan ambil satu mainan, lalu tanyakan namanya kepada anak.',
      'Minta anak mengambil mainan tertentu berdasarkan instruksi Anda tanpa Anda menunjuk mainannya.'
    ],
    conversationScript: '"Tadaaa! Kotak mainan! Coba Adek ambil MOBIL di dalam kotak ini... Mana mobilnya? Wah, pintar! Ini mobil merah!"',
    difficulty: 'pemula'
  },
  {
    id: 'act_4',
    title: 'Menceritakan Gambar di Buku',
    ageMin: 12,
    ageMax: 24,
    domain: 'ekspresif',
    context: 'sebelum tidur',
    durationMinutes: 10,
    instructions: [
      'Pangku anak dan buka buku cerita bergambar besar.',
      'Jangan hanya membaca teks buku, tetapi tunjuk gambar-gambar menarik di dalamnya.',
      'Tanyakan "Ini gambar apa?" atau "Kucingnya sedang apa?" dan tunggu anak mencoba menjawab.',
      'Jika anak menjawab dengan 1 kata, tambahkan kata lain untuk memperluas (misal anak berkata "kucing", Anda jawab "ya, kucing tidur").'
    ],
    conversationScript: '"Lihat sayang, ada bebek di sungai. Bebeknya warna apa? Kuning! Bebek bunyi bagaimana? Kwek-kwek!"',
    difficulty: 'menengah'
  },

  // 24-36 Bulan (2-3 Tahun)
  {
    id: 'act_5',
    title: 'Bernyanyi dan Mengisi Kata yang Hilang',
    ageMin: 24,
    ageMax: 36,
    domain: 'ekspresif',
    context: 'jalan-jalan',
    durationMinutes: 5,
    instructions: [
      'Nyanyikan lagu anak-anak yang populer dan disukai anak (misal: Balonku, Cicak di Dinding).',
      'Hentikan nyanyian di akhir bait secara sengaja dan biarkan anak mengisi kata yang hilang.',
      'Beri pujian yang meriah ketika anak berhasil melanjutkan liriknya.'
    ],
    conversationScript: '"Cicak cicak di dinding... diam diam me... [tunggu anak menyahut: rayap]... Datang seekor nyamuk, hap! lalu di... [tunggu anak menyahut: tangkap]!"',
    difficulty: 'menengah'
  },
  {
    id: 'act_6',
    title: 'Instruksi Dua Langkah Saat Sarapan',
    ageMin: 24,
    ageMax: 36,
    domain: 'reseptif',
    context: 'sarapan',
    durationMinutes: 5,
    instructions: [
      'Saat duduk di meja makan, berikan instruksi dua langkah yang berurutan.',
      'Pastikan anak sedang menatap Anda sebelum memberikan instruksi.',
      'Gunakan kata sambung yang jelas seperti "kemudian" atau "lalu".'
    ],
    conversationScript: '"Adek sayang, tolong ambil sendok Adek, lalu taruh di atas piring ya. Terima kasih pinter!"',
    difficulty: 'mahir'
  },

  // 3-5 Tahun
  {
    id: 'act_7',
    title: 'Pura-pura Berbelanja di Pasar',
    ageMin: 36,
    ageMax: 60,
    domain: 'sosial',
    context: 'bermain',
    durationMinutes: 10,
    instructions: [
      'Gunakan mainan buah, sayur, atau barang-barang rumah tangga kecil sebagai barang dagangan.',
      'Berperanlah sebagai pembeli dan biarkan anak menjadi penjual (atau sebaliknya).',
      'Lakukan dialog jual-beli, tanyakan harga, kegunaan buah tersebut, atau minta rekomendasi sayur enak.'
    ],
    conversationScript: '"Permisi Pak/Bu penjual, saya mau beli wortel dong. Wortel ini buat masak apa ya? Berapa harganya?"',
    difficulty: 'menengah'
  },
  {
    id: 'act_8',
    title: 'Menceritakan Ulang Hari Ini',
    ageMin: 36,
    ageMax: 60,
    domain: 'ekspresif',
    context: 'sebelum tidur',
    durationMinutes: 10,
    instructions: [
      'Sebelum tidur, tanyakan kepada anak tentang 3 hal paling menyenangkan yang dia lakukan hari ini.',
      'Bantu anak mengurutkan ceritanya dengan kata penghubung seperti "pertama", "terus", dan "akhirnya".',
      'Berikan pertanyaan terbuka seperti "Kenapa Adek suka main ayunan tadi?"'
    ],
    conversationScript: '"Adek, tadi siang seru ya main di taman. Coba ceritakan ke Ibu, tadi pertama kali Adek main apa? Terus setelah itu main apa lagi?"',
    difficulty: 'mahir'
  },

  // 5-7 Tahun
  {
    id: 'act_9',
    title: 'Bermain Tebak Kata / Deskripsi Benda',
    ageMin: 60,
    ageMax: 84,
    domain: 'reseptif',
    context: 'jalan-jalan',
    durationMinutes: 7,
    instructions: [
      'Pikirkan satu benda yang ada di sekitar Anda, namun jangan beri tahu anak.',
      'Berikan 3 petunjuk berupa ciri fisik dan fungsinya.',
      'Minta anak menebak nama benda tersebut. Setelah dia berhasil menebak, gantian anak yang memikirkan benda dan Anda yang menebak.'
    ],
    conversationScript: '"Aku adalah sebuah benda. Warnaku merah. Rodaku ada empat, dan aku berbunyi Wiuuu-Wiuuu kalau ada kebakaran. Aku apa? Ya betul, mobil pemadam kebakaran!"',
    difficulty: 'mahir'
  },
  {
    id: 'act_10',
    title: 'Melatih Suara Sulit dengan Rima Lucu',
    ageMin: 60,
    ageMax: 84,
    domain: 'artikulasi',
    context: 'bermain',
    durationMinutes: 5,
    instructions: [
      'Gunakan rima-rima kata pendek yang menargetkan konsonan sulit seperti "r", "l", atau "s" secara menyenangkan.',
      'Ucapkan rima dengan lambat terlebih dahulu, minta anak meniru posisi lidah Anda.',
      'Latih pengucapan secara berulang tanpa memaksa atau membuat anak merasa bersalah jika keliru.'
    ],
    conversationScript: '"Ayo ikuti lidah Ayah/Ibu: Ular melingkar-lingkar di atas pagar bundar. Sekali lagi yuk lebih cepat! Keren!"',
    difficulty: 'mahir'
  }
];

export const REFERRAL_RESOURCES: ReferralResource[] = [
  {
    id: 'ref_1',
    category: 'Pediatrician',
    name: 'Dokter Spesialis Anak - Konsultan Tumbuh Kembang (Sp.A(K))',
    description: 'Melakukan pemeriksaan medis menyeluruh terkait keterlambatan perkembangan saraf dan fisik anak secara komprehensif.',
    contact: 'Hubungi Rumah Sakit Umum atau Klinik Tumbuh Kembang terdekat.',
    location: 'Seluruh Indonesia (Layanan Rujukan RS Tipe A/B)'
  },
  {
    id: 'ref_2',
    category: 'SLP',
    name: 'Terapis Wicara (Speech-Language Pathologist - SLP)',
    description: 'Melatih kemampuan artikulasi, pemahaman bahasa (reseptif), cara mengekspresikan diri (ekspresif), serta terapi menelan makanan.',
    contact: 'Asosiasi Terapis Wicara Indonesia (IKATWI) / Klinik Terapi Mandiri.',
    location: 'Layanan Tersebar di Klinik Tumbuh Kembang Swasta dan RS'
  },
  {
    id: 'ref_3',
    category: 'Psychologist',
    name: 'Psikolog Anak / Psikolog Perkembangan',
    description: 'Membantu asesmen psikologis, mengukur tingkat kecerdasan, mendeteksi gangguan sosial-emosional, dan mendampingi terapi perilaku anak.',
    contact: 'Himpunan Psikologi Indonesia (HIMPSI) / Biro Psikologi Terdekat.',
    location: 'Klinik Psikologi, Rumah Sakit, atau Praktik Mandiri'
  }
];
