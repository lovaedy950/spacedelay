PRODUCT REQUIREMENTS DOCUMENT
TumbuhKata.com
Platform Pendampingan Perkembangan Bicara Anak Usia 0–7 Tahun — Web App & Roadmap Mobile

0. Ringkasan Produk & Batasan Penting
VISI PRODUK
TumbuhKata membantu orang tua mengubah kekhawatiran soal speech delay menjadi tindakan harian yang terarah, melalui empat pilar: Screening, Checklist Milestone, Program Stimulasi Harian, AI Parenting Assistant, dan Progress Tracker — dengan jalur rujukan yang jelas ke profesional saat dibutuhkan.
TARGET PENGGUNA
    • Orang tua usia 25–40 tahun yang sudah menyadari ada indikasi speech delay pada anak dan sedang mencari solusi terarah (tahap consideration).
    • Keluarga dengan multi-pengasuh (ayah, ibu, kakek/nenek, pengasuh) yang butuh panduan stimulasi yang konsisten.
BATASAN & RISIKO YANG WAJIB DIPERHATIKAN TIM PRODUK
PENTING — Status Konten Klinis
Bank pertanyaan screening, daftar milestone, dan red flag pada versi awal disusun internal berdasarkan referensi publik (CDC, WHO), bukan disusun atau divalidasi langsung oleh psikolog anak/SLP berlisensi. Implikasi pada desain produk: (1) seluruh output sistem harus diberi label ‘alat bantu pemantauan’, bukan ‘hasil diagnosis’; (2) wajib ada disclaimer di setiap hasil screening dan red flag; (3) sangat disarankan ada tahap review konten oleh profesional bersertifikat sebelum rilis publik, minimal sebagai quality check, untuk mengurangi risiko klaim kesehatan yang tidak akurat dan risiko reputasi/hukum.

1. Information Architecture — Daftar Modul/Item Program
Berikut struktur modul aplikasi secara lengkap. Setiap modul memiliki prioritas build: P0 (wajib ada untuk bisa disebut MVP fungsional), P1 (penting, bisa menyusul dalam 4–6 minggu setelah P0 jalan), P2 (nice-to-have, fase pertumbuhan).
Kode	Modul	Prioritas
M1	Onboarding & Profil Anak	P0
M2	Smart Screening	P0
M3	Dashboard Hasil & Checklist Milestone	P0
M4	Program Stimulasi Harian	P0
M5	AI Parenting Assistant	P0
M6	Progress Tracker	P1
M7	Manajemen Multi-Pengasuh	P1
M8	Notifikasi & Reminder	P1
M9	Akun, Paket & Billing	P0
M10	Rujukan ke Profesional	P0
M11	Laporan & Ekspor Progres	P2
M12	Admin/CMS Konten Internal	P0 (internal)

Catatan urutan build yang disarankan walau scope MVP mencakup semua fitur: M1 → M2 → M3 → M9 → M10 → M4 → M5 → M6/M7/M8. Alasannya, modul M2–M3 adalah inti nilai produk yang perlu divalidasi dulu sebelum investasi besar di M4/M5 yang lebih kompleks secara konten dan teknis (AI).

2. Detail Modul
M1 — Onboarding & Profil Anak  [P0]
Tujuan: mengumpulkan data minimal yang dibutuhkan agar screening dan rekomendasi bisa dipersonalisasi sejak interaksi pertama, dengan friksi serendah mungkin.
USER FLOW
    1. Sign up (email/Google) atau lanjut sebagai guest untuk coba screening dulu (mengurangi friksi awal).
    2. Input data anak: nama panggilan, tanggal lahir (untuk hitung usia presisi bulan), jenis kelamin (opsional, untuk referensi milestone yang kadang berbeda).
    3. Input konteks singkat (opsional): apakah sudah pernah konsultasi sebelumnya, bahasa yang digunakan di rumah (penting untuk anak bilingual).
    4. Lanjut otomatis ke Smart Screening (M2).
DATA YANG DISIMPAN
    • child_id, nama, tanggal_lahir, jenis_kelamin, bahasa_rumah, parent_account_id, created_at
ACCEPTANCE CRITERIA
    • Pengguna bisa menyelesaikan onboarding dalam <2 menit di perangkat mobile.
    • Sistem otomatis menghitung usia anak dalam bulan untuk dipakai modul lain.
    • Mendukung lebih dari satu profil anak per akun (untuk keluarga dengan >1 anak).
M2 — Smart Screening  [P0]
Tujuan: memberi gambaran objektif posisi anak terhadap milestone bahasa sesuai usianya, dan mengarahkan ke tindakan berikutnya.
USER FLOW
    5. Sistem menampilkan set pertanyaan sesuai rentang usia anak (lihat struktur bank soal di bawah).
    6. Orang tua menjawab via pilihan (Ya / Belum / Kadang) — bukan isian bebas, untuk menjaga skor tetap konsisten dan cepat diisi (target 5–7 menit).
    7. Sistem menghitung skor per domain (lihat domain di bawah) dan menentukan level: Sesuai Usia / Perlu Dipantau / Red Flag.
    8. Hasil ditampilkan di Dashboard (M3), dengan jalur otomatis ke M10 (Rujukan) jika hasil Red Flag.
STRUKTUR BANK SOAL (REKOMENDASI DOMAIN, MENGIKUTI KERANGKA UMUM MILESTONE BAHASA ANAK)
    • Reseptif: pemahaman terhadap instruksi dan kosakata yang didengar.
    • Ekspresif: jumlah kosakata aktif, kemampuan menyusun frasa/kalimat sesuai usia.
    • Sosial-pragmatik: kontak mata, joint attention, respons terhadap nama dipanggil, gestur (menunjuk, melambai).
    • Artikulasi/fonologi dasar (untuk usia >3 tahun): kejelasan ucapan dibandingkan rentang usia.
RENTANG USIA SET SOAL
    • 6 bulan, 12 bulan, 18 bulan, 24 bulan, 3 tahun, 4 tahun, 5 tahun, 6 tahun, 7 tahun — sesuai checklist yang sudah direncanakan.
ACCEPTANCE CRITERIA
    • Set soal otomatis menyesuaikan usia anak dari data M1, tanpa orang tua perlu memilih manual.
    • Hasil red flag pada domain apa pun memicu banner rujukan profesional yang tidak bisa di-dismiss permanen (lihat M10).
    • Setiap hasil screening menyertakan teks disclaimer baku (lihat Lampiran B).
    • Screening dapat diulang setiap interval tertentu (mis. 4–6 minggu) untuk melihat perubahan, bukan hanya sekali di awal.
M3 — Dashboard Hasil & Checklist Milestone  [P0]
Tujuan: menerjemahkan hasil screening menjadi tampilan yang mudah dipahami orang tua non-klinis, dan menjadi ‘home base’ setiap kali login.
KOMPONEN UTAMA
    • Ringkasan status per domain (Reseptif, Ekspresif, Sosial-pragmatik, Artikulasi) dengan indikator visual sederhana (bukan skor angka mentah yang membingungkan).
    • Checklist milestone usia saat ini: daftar kemampuan yang ‘sudah tercapai’, ‘belum tercapai’, ‘dalam proses’.
    • Rekomendasi tindakan berikutnya: lanjut ke Program Stimulasi (M4), atau lihat jalur rujukan (M10) jika red flag.
    • Riwayat screening sebelumnya (begitu sudah >1 kali screening) untuk melihat tren.
ACCEPTANCE CRITERIA
    • Dashboard dapat dipahami tanpa istilah klinis yang rumit — gunakan bahasa orang tua awam, dengan tooltip penjelasan istilah bila perlu.
    • Status red flag selalu ditampilkan dengan warna dan ikon yang konsisten (mis. merah/oranye), tidak boleh disamarkan agar terlihat positif.
M4 — Program Stimulasi Harian  [P0]
Tujuan: memberi satu aktivitas konkret per hari yang realistis dilakukan orang tua sibuk, dipersonalisasi dari hasil screening dan progres.
USER FLOW
    9. Setiap hari, sistem menampilkan 1 kartu aktivitas di dashboard (durasi 5–10 menit).
    10. Kartu aktivitas berisi: judul, konteks pelaksanaan (mis. ‘saat mandi’), langkah singkat, dan contoh kalimat/skrip percakapan yang bisa langsung dipakai.
    11. Orang tua menandai aktivitas sebagai selesai / lewati / ulangi besok.
    12. Sistem menyesuaikan aktivitas berikutnya berdasarkan riwayat (mis. jika satu jenis aktivitas selalu di-skip, sistem mengganti pendekatan).
STRUKTUR KONTEN AKTIVITAS (UNTUK TIM KONTEN/CMS)
    • activity_id, judul, rentang_usia_bulan_min, rentang_usia_bulan_max, domain_target (reseptif/ekspresif/sosial/artikulasi), konteks (sarapan/mandi/bermain/jalan/sebelum_tidur), durasi_menit, langkah_instruksi, skrip_percakapan, level_kesulitan.
ACCEPTANCE CRITERIA
    • Tidak ada aktivitas yang berulang identik dalam 7 hari berturut-turut selama library mencukupi.
    • Aktivitas yang ditampilkan selalu sesuai usia anak saat ini (dihitung ulang otomatis tiap bulan anak bertambah usia).
    • Tersedia minimal 4 konteks pelaksanaan berbeda agar orang tua bisa pilih sesuai rutinitas harian mereka.
M5 — AI Parenting Assistant  [P0]
Tujuan: menjawab pertanyaan situasional orang tua secara cepat dan kontekstual terhadap profil & hasil screening anak, dengan batasan yang jelas.
USER FLOW
    13. Orang tua mengetik pertanyaan bebas (mis. ‘anak saya cuma menunjuk, harus saya respons bagaimana?’).
    14. Sistem menyertakan konteks usia anak dan hasil screening terakhir ke dalam prompt sebelum memanggil model AI, agar jawaban relevan terhadap kondisi spesifik anak.
    15. Jawaban ditampilkan dalam bahasa yang mudah dipahami, beserta saran tindak lanjut bila relevan (mis. arahkan ke aktivitas tertentu di M4).
    16. Jika pertanyaan mengindikasikan kondisi yang berpotensi serius (kata kunci red flag, mis. regresi kemampuan, kehilangan kemampuan yang sudah ada), sistem wajib menyisipkan rekomendasi konsultasi profesional, bukan hanya menjawab teknis.
BATASAN WAJIB (GUARDRAIL)
    • AI tidak diberi izin untuk memberikan diagnosis (‘anak Anda mengalami X’) — hanya memberi informasi umum dan mengarahkan ke screening/profesional.
    • Setiap sesi AI menyertakan disclaimer ringkas yang sama dengan M2.
    • Riwayat percakapan tersimpan per anak agar AI bisa menjawab dengan konteks berkelanjutan, dengan kontrol privasi yang jelas ke pengguna.
    • Integrasi LLM menggunakan API OpenRouter untuk fleksibilitas dalam memilih dan mengganti model (seperti model dari Google, Anthropic, atau OpenAI) sesuai kebutuhan performa dan efisiensi biaya.
ACCEPTANCE CRITERIA
    • Waktu respons AI di bawah ambang yang nyaman untuk percakapan (target awal: di bawah beberapa detik, disesuaikan saat testing performa).
    • Sistem mendeteksi minimal satu set kata kunci red flag dan menampilkan rekomendasi rujukan otomatis.
M6 — Progress Tracker  [P1]
Tujuan: memvisualisasikan perubahan dari waktu ke waktu agar orang tua merasakan progres, bukan hanya snapshot satu kali.
KOMPONEN UTAMA
    • Grafik tren skor per domain dari setiap sesi screening berkala.
    • Log kata baru yang dicatat manual oleh orang tua (‘anak saya baru bisa bilang X minggu ini’).
    • Ringkasan tingkat penyelesaian Program Stimulasi Harian (konsistensi mingguan).
ACCEPTANCE CRITERIA
    • Data tracker dapat difilter per rentang waktu (1 bulan, 3 bulan, sejak awal).
    • Tidak ada perbandingan antar-anak pengguna lain ditampilkan di sini (untuk menghindari kecemasan kompetitif yang justru jadi sumber masalah di problem section landing page).
M7 — Manajemen Multi-Pengasuh  [P1]
Tujuan: memungkinkan ayah, ibu, dan pengasuh lain mengikuti panduan yang sama dan konsisten, sesuai janji di landing page.
USER FLOW
    17. Akun utama (mis. ibu) mengundang anggota keluarga lain via email/link/WhatsApp.
    18. Anggota yang diundang mendapat akses lihat dashboard & program stimulasi, dengan level akses yang bisa diatur (lihat-saja vs bisa-tandai-aktivitas-selesai).
ACCEPTANCE CRITERIA
    • Maksimal jumlah anggota per profil anak ditentukan oleh paket (mis. paket Starter 2 anggota, Premium tanpa batas wajar).
    • Aktivitas yang ditandai selesai oleh siapa pun tercatat dengan atribusi (‘ditandai oleh Ayah’) agar tidak duplikat pencatatan.
M8 — Notifikasi & Reminder  [P1]
ACCEPTANCE CRITERIA
    • Reminder aktivitas harian dapat diatur jamnya oleh pengguna, default jam yang masuk akal (mis. pagi dan sore).
    • Reminder jadwal screening berkala (setiap 4–6 minggu).
    • Pengguna dapat menonaktifkan notifikasi tanpa kehilangan akses fitur lain.
M9 — Akun, Paket & Billing  [P0]
STRUKTUR PAKET (MENGACU PADA NASKAH LANDING PAGE SEBELUMNYA)
    • Trial Gratis 7 hari: Smart Screening lengkap, Checklist Milestone, AI Assistant terbatas (mis. 3 sesi/hari), Tracking dasar.
    • Starter: semua fitur trial tanpa batas waktu, AI Assistant tanpa batas harian, tracking lengkap.
    • Premium: semua fitur Starter + Program Stimulasi Harian Personal, library aktivitas lengkap, skrip percakapan, program terstruktur 30 hari, reminder, laporan bulanan.
ACCEPTANCE CRITERIA
    • Pengguna dapat upgrade/downgrade paket kapan saja, dengan data anak tidak hilang saat downgrade (fitur premium hanya terkunci, bukan terhapus).
    • Integrasi payment gateway lokal yang umum dipakai SaaS Indonesia (mis. mendukung kartu, e-wallet, dan transfer virtual account).
    • Tidak meminta data kartu pembayaran saat mendaftar trial gratis, sesuai janji di landing page.
M10 — Rujukan ke Profesional  [P0]
Tujuan: memastikan produk tidak menahan orang tua dari bantuan profesional saat dibutuhkan — ini bagian dari tanggung jawab etis produk kesehatan anak, sekaligus pembeda kredibilitas dibanding kompetitor yang hanya jual ebook.
KOMPONEN UTAMA
    • Banner/alert otomatis saat hasil screening menunjukkan red flag, menjelaskan secara spesifik domain apa yang perlu diperhatikan.
    • Halaman edukasi singkat: kapan sebaiknya konsultasi ke psikolog anak, dokter tumbuh kembang, atau terapis wicara, dan apa bedanya masing-masing profesi.
    • Fitur ekspor ringkasan hasil screening dan progres dalam format yang mudah dibawa ke sesi konsultasi (lihat M11).
ACCEPTANCE CRITERIA
    • Banner rujukan red flag tidak bisa dihilangkan permanen oleh pengguna, hanya bisa di-minimize sementara, untuk memastikan pesan ini tidak terlewat.
M11 — Laporan & Ekspor Progres  [P2]
ACCEPTANCE CRITERIA
    • Pengguna Premium dapat mengunduh laporan bulanan dalam format PDF berisi ringkasan domain, tren, dan catatan aktivitas.
    • Laporan ditulis dengan bahasa yang juga relevan dibaca profesional (mis. menyebut domain dan skor, bukan hanya bahasa awam) agar berguna saat dibawa ke sesi konsultasi.
M12 — Admin/CMS Konten Internal  [P0 (internal)]
Tujuan: memungkinkan tim internal mengelola bank soal screening, library aktivitas, dan skrip percakapan tanpa perlu deploy ulang aplikasi.
KEBUTUHAN FUNGSIONAL
    • CRUD bank soal screening per rentang usia dan domain.
    • CRUD library aktivitas stimulasi (lihat struktur data di M4).
    • Version history sederhana untuk setiap perubahan konten klinis, agar bisa dilacak siapa mengubah apa dan kapan — penting untuk audit kualitas konten.
    • Flag status review: draft → menunggu review → disetujui → publish, terutama jika ke depan ada reviewer profesional eksternal (lihat catatan di Bagian 0).

3. Model Data Konseptual (Ringkas)
Ini bukan skema database final, tetapi peta entitas utama untuk memudahkan diskusi dengan tim engineering.
Entitas	Atribut Utama
User (Orang Tua/Pengasuh)	user_id, nama, email, role (primary/invited), paket_aktif, created_at
Child (Profil Anak)	child_id, user_id (owner), nama, tanggal_lahir, jenis_kelamin, bahasa_rumah
ScreeningSession	session_id, child_id, tanggal, usia_bulan_saat_screening, hasil_per_domain (json), level_keseluruhan
MilestoneItem	milestone_id, rentang_usia_bulan, domain, deskripsi, status (referensi konten, bukan per anak)
ChildMilestoneStatus	child_id, milestone_id, status (tercapai/belum/proses), updated_at
Activity (Aktivitas Stimulasi)	activity_id, judul, rentang_usia, domain_target, konteks, durasi_menit, instruksi, skrip
ActivityLog	log_id, child_id, activity_id, tanggal, status (selesai/lewati), ditandai_oleh (user_id)
AIConversation	conversation_id, child_id, user_id, riwayat_pesan (json), red_flag_terdeteksi (boolean)
Subscription	subscription_id, user_id, paket, status, tanggal_mulai, tanggal_berakhir


4. Kebutuhan Non-Fungsional
4.1 Platform & Kompatibilitas
    • Fase 1: web app responsif, dioptimalkan untuk penggunaan mobile-first (mayoritas orang tua akan akses via HP saat momen sehari-hari seperti mandi/makan).
    • Fase 2 (roadmap): aplikasi mobile native (iOS/Android) terutama untuk mendukung notifikasi push yang lebih reliable dan pengalaman offline-first saat mencatat aktivitas tanpa koneksi stabil.
    • Rekomendasi teknis: bangun web app dengan arsitektur API-first di awal, supaya logic screening/AI/tracking bisa dipakai ulang oleh aplikasi mobile native nanti tanpa membangun ulang dari nol.
4.2 Privasi & Keamanan Data
    • Data anak (termasuk hasil screening) tergolong data sensitif terkait kesehatan — wajib enkripsi saat disimpan (at rest) dan saat dikirim (in transit).
    • Kebijakan privasi wajib menjelaskan secara spesifik penggunaan data anak untuk personalisasi AI, dan opsi penghapusan data atas permintaan pengguna.
    • Akses tim internal ke data screening anak dibatasi dengan role-based access control, terutama jika ada reviewer profesional eksternal yang mengakses data secara agregat untuk QA konten.
4.3 Kualitas Konten Klinis
    • Setiap item bank soal, milestone, dan rekomendasi aktivitas perlu mencantumkan sumber referensi (mis. CDC Milestone Tracker, WHO) di metadata internal CMS, walau tidak perlu ditampilkan ke pengguna akhir.
    • Disarankan ada siklus review konten berkala (mis. setiap 6 bulan) untuk memastikan referensi yang dipakai masih versi terbaru.
4.4 Performa
    • Smart Screening dapat diselesaikan dan menampilkan hasil tanpa loading yang mengganggu alur (target pengisian total 5–7 menit sesuai janji di landing page).
    • AI Assistant perlu strategi caching/context management agar biaya panggilan API tetap terkendali saat skala pengguna bertambah.

5. Metrik Keberhasilan Produk
5.1 Metrik Aktivasi
    • Persentase pengguna trial yang menyelesaikan Smart Screening pertama (target awal: tetapkan baseline dari hasil testing, lalu tingkatkan).
    • Waktu rata-rata dari sign up sampai screening pertama selesai.
5.2 Metrik Engagement
    • Persentase pengguna yang menyelesaikan minimal 4 dari 7 aktivitas stimulasi harian per minggu (indikator konsistensi, bukan hanya buka app).
    • Jumlah pertanyaan rata-rata ke AI Assistant per pengguna aktif per minggu.
5.3 Metrik Bisnis
    • Conversion rate trial → paket berbayar.
    • Retention bulanan (terutama setelah bulan pertama, titik kritis umum di SaaS parenting).
5.4 Metrik Tanggung Jawab Produk (khusus produk kesehatan anak)
    • Persentase kasus red flag yang berhasil ditampilkan banner rujukan (target: 100%, ini bukan metrik pertumbuhan tapi metrik kepatuhan yang wajib dipantau).
    • Jumlah pengguna yang mengklik/membuka halaman edukasi rujukan profesional setelah red flag muncul, sebagai indikator apakah pesan rujukan benar-benar efektif, bukan hanya formalitas.

6. Roadmap Build (Acuan Sequencing)
Walau keputusan Anda adalah merilis semua fitur sekaligus, urutan pengerjaan internal berikut disarankan agar setiap fase tetap bisa diuji secara bertahap sebelum lanjut ke fase berikutnya, tanpa mengubah target rilis akhir yang lengkap.
Fase	Modul Termasuk	Fokus Validasi
Fase A	M1, M2, M3, M9 (struktur dasar + screening + akun/paket)	Memvalidasi alur inti: profil anak → screening → hasil bisa dipahami pengguna.
Fase B	M10, M4 (rujukan + stimulasi harian)	Memastikan jalur etis (rujukan) berfungsi sebelum konten stimulasi diperluas.
Fase C	M5 (AI Assistant) dengan guardrail red flag	AI dibangun setelah ada data screening nyata untuk diuji konteksnya.
Fase D	M6, M7, M8 (tracker, multi-pengasuh, notifikasi)	Fitur retensi yang melengkapi pengalaman setelah inti produk stabil.
Fase E	M11, M12 penyempurnaan + roadmap mobile app	Fase pertumbuhan dan ekspansi platform.


Lampiran A — Pertanyaan Terbuka untuk Tim Produk
Hal-hal berikut belum ditentukan dan perlu didiskusikan sebelum atau selama development, karena akan mengubah scope teknis secara signifikan:
    • Apakah akan ada keterlibatan psikolog/SLP eksternal untuk review konten sebelum rilis publik, atau diputuskan untuk diluncurkan dengan disclaimer saja terlebih dahulu?
    • Model AI Assistant akan dibangun di atas API OpenRouter — perlu ditentukan pilihan model spesifik yang akan digunakan (mis. Gemini atau Llama), batasan biaya per pengguna, serta strategi rate-limiting untuk paket gratis/trial.
    • Apakah laporan progres (M11) perlu format yang distandardisasi agar bisa diterima sebagai dokumen pendukung oleh praktik terapi wicara di Indonesia?
    • Kebijakan retensi data anak setelah pengguna berhenti berlangganan — berapa lama data disimpan sebelum dihapus permanen?

Lampiran B — Teks Disclaimer Baku (Wajib Digunakan Konsisten)
Gunakan teks ini secara konsisten di hasil screening, sesi AI Assistant, dan laporan progres, agar pesan tanggung jawab produk seragam di seluruh aplikasi:
Disclaimer Standar
TumbuhKata adalah alat bantu pemantauan dan stimulasi perkembangan bicara anak, bukan alat diagnosis medis. Hasil yang ditampilkan membantu Anda memahami kondisi anak secara umum berdasarkan referensi milestone perkembangan, namun tidak menggantikan pemeriksaan oleh psikolog anak, dokter tumbuh kembang, atau terapis wicara bersertifikat. Jika muncul indikasi yang perlu diperhatikan lebih lanjut, kami akan menyarankan Anda berkonsultasi dengan profesional terkait.
TumbuhKata adalah alat bantu pemantauan dan stimulasi perkembangan bicara anak, bukan alat diagnosis medis. Hasil yang ditampilkan membantu Anda memahami kondisi anak secara umum berdasarkan referensi milestone perkembangan, namun tidak menggantikan pemeriksaan oleh psikolog anak, dokter tumbuh kembang, atau terapis wicara bersertifikat. Jika muncul indikasi yang perlu diperhatikan lebih lanjut, kami akan menyarankan Anda berkonsultasi dengan profesional terkait.