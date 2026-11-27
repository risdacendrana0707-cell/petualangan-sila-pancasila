# Prompt Google AI Studio: Petualangan Lima Sila (Misi Nusantara Digital)

Prompt ini disusun dari LK-1 dan LK-2 untuk gim edukasi **"Petualangan Lima Sila: Misi Nusantara Digital"** (RPG/petualangan berbasis web, murid SMP kelas VII–IX, Pendidikan Pancasila Fase D).

## Cara memakai

1. Buka **Google AI Studio**, pilih menu **Build** (pembuat aplikasi), lalu pilih model Pro terbaru yang tersedia.
2. Salin **seluruh isi blok "PROMPT UTAMA"** di bawah (tanpa tanda pagar kode di awal dan akhir) ke kotak prompt, lalu jalankan.
3. Setelah aplikasi terbentuk, uji di pratinjau, lalu pakai **Prompt Lanjutan** (bagian akhir) untuk memperbaiki hal yang kurang.
4. Unduh hasilnya (Download/Export) atau bagikan lewat tautan sesuai fitur yang tersedia di akun Anda.

Catatan: seluruh isi dialog, soal, dan umpan balik di bawah adalah **draf** untuk divalidasi oleh guru Pendidikan Pancasila sebelum dipakai di kelas.

---

## PROMPT UTAMA

````markdown
# PERAN
Kamu adalah pengembang web front-end senior sekaligus perancang gim edukasi. Buatkan sebuah aplikasi web gim edukasi lengkap, siap dijalankan, dengan kode yang rapi dan berkomentar singkat dalam bahasa Indonesia.

# TUJUAN APLIKASI
Nama gim: **Petualangan Lima Sila: Misi Nusantara Digital**
Genre: RPG/petualangan dengan dialog bercabang.
Sasaran: murid SMP/MTs kelas VII–IX (±12–15 tahun), mata pelajaran Pendidikan Pancasila (Fase D).
Konsep: pemain menjadi "Petualang Muda" yang menjelajahi peta digital Indonesia untuk mengumpulkan **lima Kepingan Lambang Garuda** yang tercerai. Setiap kepingan berada di satu wilayah yang mewakili satu sila dan hanya didapat dengan menyelesaikan misi sosial berdasarkan situasi sehari-hari.

Tujuan pembelajaran (TP): setelah bermain dan berdiskusi, murid mampu
(a) menjelaskan makna setiap sila dengan bahasa sendiri,
(b) mengidentifikasi contoh pengamalan setiap sila dalam kehidupan sehari-hari,
(c) memilih tindakan yang sesuai nilai Pancasila pada situasi dilema beserta alasannya,
(d) merencanakan satu aksi nyata di lingkungannya.

# BATASAN TEKNIS
- Aplikasi satu halaman (single-page app) berbasis web, **mobile-first** (nyaman di HP layar tegak 360 px) dan tetap bagus di laptop. Gunakan React + TypeScript + Tailwind CSS (bawaan Build) atau HTML/CSS/JS murni bila lebih sederhana.
- **Tanpa backend, tanpa login, tanpa memanggil API Gemini atau layanan lain, dan tanpa kunci API.** Semua konten sudah tertanam di kode.
- Simpan progres di `localStorage` dengan pembungkus `try/catch` (aplikasi tetap berjalan bila penyimpanan gagal). Sediakan tombol "Mulai Ulang Progres".
- Tanpa aset gambar atau audio eksternal. Buat semua visual dengan **SVG inline, CSS, dan emoji**. Audio memakai Web Audio API sederhana (bunyi klik dan bunyi berhasil), **mati secara bawaan**, dengan tombol nyala/mati.
- Font dari Google Fonts: **Baloo 2** (judul) dan **Nunito** (isi), dengan font cadangan sistem bila offline.
- Kode dipisah dalam komponen dan berkas data (`data/missions`, `data/quiz`, dsb.) agar guru mudah mengubah teks tanpa menyentuh logika.
- Jangan mengumpulkan data pribadi. Pemain hanya memasukkan **nama panggilan** dan memilih avatar.

# DESAIN VISUAL
- Warna: merah bata `#B5382C` (utama), krem `#FFF4E0` (latar), emas `#E0A526` (aksen), hijau daun `#2F7D4F` (sukses), cokelat tua `#3B2A20` (teks). Tiap wilayah punya warna tema lembut sendiri.
- Gaya: ilustrasi kartun datar yang ramah, ikon sederhana, ornamen batik/tenun halus sebagai pola latar. Tokoh dan busana digambarkan hormat, **tanpa stereotip** suku, agama, atau daerah.
- Logo: lima lambang sila (⭐ bintang, ⛓️ rantai, 🌳 pohon beringin, 🐂 kepala banteng, 🌾 padi dan kapas) yang disederhanakan menjadi lima kepingan membentuk lingkaran (SVG buatan sendiri, bukan Lambang Garuda resmi).
- Tombol besar (minimal 48 px) dan mudah disentuh. Animasi ringan (transisi layar, kepingan muncul) dan hormati `prefers-reduced-motion`.

# AKSESIBILITAS
- Teks isi minimal 16 px, kontras warna minimal 4,5:1, informasi tidak hanya bergantung pada warna (selalu ada ikon dan teks).
- Dialog maksimal 3 kalimat per layar.
- Pengaturan: ukuran huruf (Normal/Besar/Sangat Besar), suara nyala/mati, kurangi animasi.
- Dukungan keyboard (Tab/Enter), label `aria-label` pada tombol ikon, dan `lang="id"`.

# STRUKTUR HALAMAN DAN NAVIGASI
1. **Beranda**: judul, logo, sinopsis singkat ("Lima Kepingan Lambang Garuda tercerai di Nusantara. Bantu kami mengumpulkannya dengan tindakan yang bijak!"), isian nama panggilan, pilihan 4 avatar (emoji/SVG), tombol **Mulai Petualangan**, **Cara Bermain**, **Pengaturan**.
2. **Pra-tes**: 10 soal singkat (lihat DATA SOAL). Dikerjakan sekali di awal. Tanpa menampilkan benar/salah, hanya skor akhir.
3. **Peta Petualangan Nusantara**: peta Indonesia stilisasi (SVG sederhana, bukan peta presisi) dengan titik awal **Jakarta (Monas)** dan lima wilayah bernomor sila, diletakkan mendekati posisi sebenarnya: Sumatera (barat laut), Jawa (selatan-tengah), Kalimantan (tengah), Maluku (timur), Nusa Tenggara (tenggara). Ada bilah progres lima kepingan, dan ikon bilah bawah: Buku Harian, Lencana, Rekap, Beranda.
   - Wilayah dibuka **bertahap** sesuai urutan sila 1 → 5. Wilayah terkunci tampak abu-abu dan memunculkan petunjuk syarat membukanya saat diklik.
4. **Layar Misi** (RPG dialog bercabang): latar SVG wilayah, tokoh NPC dengan balon dialog, 3 tombol pilihan tindakan, **Meter Harmoni** (bilah 0–100), umpan balik setelah memilih, tombol **Lanjut** dan **Coba Lagi**.
5. **Mini-game dan Kuis Wilayah**: seret-lepas (dengan alternatif ketuk-pilih untuk HP) mencocokkan kartu perilaku ke sila yang tepat, lalu kuis 3 soal.
6. **Buku Harian Petualang dan Aksi Nyata**: 3 pertanyaan refleksi per misi dan pilihan satu kartu Aksi Nyata.
7. **Misi Pamungkas "Gerbang Garuda"** (Jakarta): terbuka setelah lima kepingan terkumpul; berisi 3 dilema gabungan.
8. **Pasca-tes dan Angket**: 10 soal yang sama dengan pra-tes (urutan opsi diacak) dan angket kebermanfaatan 4 butir skala 1–5.
9. **Halaman Penutup**: layar kemenangan, ringkasan perjalanan (skor pra-tes → pasca-tes, lencana), pesan penutup, tombol Main Lagi, dan **Kredit**.
10. **Lencana & Poin**: koleksi lencana dan poin karakter.
11. **Rekap Guru**: ringkasan data lokal (lihat REKAP GURU).

Alur: Beranda → Pra-tes → Peta → (pilih wilayah) Misi → Mini-game & Kuis → Buku Harian → kembali ke Peta → ulangi untuk 5 wilayah → Misi Pamungkas → Pasca-tes & Angket → Penutup.

# MEKANIK GIM
- **Meter Harmoni**: mulai dari 50 pada tiap misi. Setiap pilihan mengubah meter (+20, 0, atau −10) dan memunculkan umpan balik. Meter dibatasi 0–100.
- Satu misi berisi 2 situasi (scene). Misi dinyatakan **berhasil** bila meter akhir ≥ 60. Bila belum, tampilkan umpan balik penyemangat dan tombol **Coba Lagi** (tidak ada "kalah permanen"; murid dapat mengulang tanpa batas).
- **Kepingan Lambang Garuda** diperoleh setelah misi berhasil dan kuis wilayah selesai.
- **Poin Karakter**: +10 untuk setiap pilihan terbaik pada percobaan pertama, +5 untuk setiap jawaban kuis benar, +20 saat misi berhasil.
- **Lencana**: lima lencana sila (satu per kepingan), "Penengah Bijak" (menang Misi Sila 4 pada percobaan pertama), "Penolong Sesama" (menang Misi Sila 2 pada percobaan pertama), "Petualang Garuda" (menyelesaikan Misi Pamungkas).
- **Umpan balik** selalu mengaitkan pilihan dengan makna sila, bernada ajakan (bukan menggurui), maksimal 2 kalimat.
- Simpan: nama panggilan, avatar, kepingan, skor pra/pasca, jumlah percobaan tiap misi, jawaban refleksi, aksi nyata, lencana, poin, pengaturan.

# DATA MISI (gunakan persis sebagai konten awal)
Format tiap situasi: teks tokoh, 3 pilihan `[delta Meter Harmoni] teks pilihan → umpan balik`.

## Misi 1 — Sila 1 Ketuhanan Yang Maha Esa — JAWA: "Kampung Toleransi"
Tokoh: Pak Lurah Bima, Bu Rina, Dito.
**Situasi 1.** Pak Lurah Bima: "Besok pagi ada kerja bakti membersihkan saluran air. Namun, pada jam yang sama ada tetangga kita yang beribadah. Bagaimana menurutmu?"
- [+20] "Kita atur kerja bakti setelah ibadah selesai." → Tepat! Menghormati waktu ibadah adalah wujud nilai Sila 1.
- [−10] "Tetap mulai pagi dan pakai pengeras suara." → Kurang tepat. Suara keras dapat mengganggu ibadah tetangga.
- [0] "Biarkan saja, itu bukan urusanku." → Belum tepat. Sila 1 mengajak kita peduli dan saling menghormati.

**Situasi 2.** Dito: "Temanku sedang merayakan hari raya keagamaannya. Aku ingin menyapanya, tapi kita berbeda keyakinan."
- [+20] "Ucapkan selamat dengan sopan dan tanyakan apakah ia butuh bantuan." → Tepat! Saling menghormati perbedaan keyakinan menjaga kerukunan.
- [−10] "Ejek tradisinya karena berbeda dari kita." → Kurang tepat. Setiap orang bebas beribadah menurut keyakinannya.
- [0] "Menjauh agar tidak canggung." → Belum tepat. Sapaan yang tulus mempererat pertemanan.

## Misi 2 — Sila 2 Kemanusiaan yang Adil dan Beradab — SUMATERA: "Posko Kemanusiaan"
Tokoh: Bu Dokter Laras, Abi.
**Situasi 1.** Bu Dokter Laras: "Posko kita menerima banyak donasi. Ada kantong berisi pakaian yang sobek dan kotor. Apa yang sebaiknya kita lakukan?"
- [+20] "Pilah barang layak pakai dan sampaikan kepada penerima dengan hormat." → Tepat! Memberi dengan hormat menjaga martabat penerima.
- [−10] "Berikan semuanya, yang penting menyumbang." → Kurang tepat. Barang rusak dapat merendahkan penerima.
- [0] "Buang diam-diam tanpa memberi tahu siapa pun." → Belum tepat. Koordinasikan dengan tim agar donasi tertata.

**Situasi 2.** Abi: "Temanku dirundung di grup chat kelas. Banyak yang ikut menertawakan."
- [+20] "Dukung temanmu, jangan ikut menertawakan, dan laporkan ke guru." → Tepat! Membela yang lemah adalah wujud kemanusiaan yang beradab.
- [−10] "Ikut menertawakan agar tidak dimusuhi." → Kurang tepat. Perundungan melukai martabat orang lain.
- [0] "Diam saja dan keluar dari grup." → Belum tepat. Diam bisa membuat perundungan berlanjut.

## Misi 3 — Sila 3 Persatuan Indonesia — MALUKU: "Festival Pela Gandong"
Tokoh: Kak Salma, Ode.
**Situasi 1.** Kak Salma: "Lomba festival butuh tim lima orang. Beberapa teman ingin satu tim hanya dengan yang sedaerah. Bagaimana?"
- [+20] "Bentuk tim campuran dan bagi tugas sesuai kelebihan masing-masing." → Tepat! Persatuan tumbuh dari kerja sama lintas perbedaan.
- [−10] "Pilih hanya teman sedaerah." → Kurang tepat. Itu mempersempit kebersamaan.
- [0] "Tidak ikut lomba." → Belum tepat. Ikut berkontribusi membuat kita lebih bersatu.

**Situasi 2.** Ode: "Ada pesan berantai yang menjelek-jelekkan suatu suku. Banyak yang sudah membagikannya."
- [+20] "Tidak menyebarkan, cek kebenarannya, dan laporkan pesan itu." → Tepat! Menolak hoaks pemecah belah menjaga persatuan.
- [−10] "Teruskan ke semua grup." → Kurang tepat. Hoaks dapat memecah belah persaudaraan.
- [0] "Baca saja lalu abaikan." → Belum tepat. Mengingatkan teman membantu menghentikan hoaks.

## Misi 4 — Sila 4 Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan — KALIMANTAN: "Rumah Betang"
Tokoh: Pak Tetua Jalung, Dewi.
**Situasi 1.** Pak Tetua Jalung: "Warga bermusyawarah memilih kegiatan desa. Usulanmu tidak dipilih. Apa sikapmu?"
- [+20] "Menerima keputusan bersama dan tetap membantu pelaksanaannya." → Tepat! Keputusan musyawarah dihormati bersama.
- [−10] "Memaksa agar usulanku yang dipakai." → Kurang tepat. Memaksakan kehendak bertentangan dengan musyawarah.
- [0] "Pergi dan tidak mau terlibat." → Belum tepat. Kebersamaan butuh peran semua warga.

**Situasi 2.** Dewi: "Dalam rapat, satu orang terus bicara dan tidak memberi kesempatan orang lain."
- [+20] "Usulkan agar semua berbicara bergiliran dan saling mendengarkan." → Tepat! Musyawarah menghargai suara setiap orang.
- [−10] "Memotong dan berteriak agar didengar." → Kurang tepat. Cara itu tidak menghargai orang lain.
- [0] "Diam dan menunggu rapat selesai." → Belum tepat. Pendapatmu penting untuk keputusan bersama.

## Misi 5 — Sila 5 Keadilan Sosial bagi Seluruh Rakyat Indonesia — NUSA TENGGARA: "Pasar dan Koperasi Desa"
Tokoh: Ibu Koperasi Wati, Nuel.
**Situasi 1.** Ibu Wati: "Hasil panen dikumpulkan di koperasi. Ada keluarga yang sedang kesulitan. Bagaimana membaginya?"
- [+20] "Bagi adil sesuai sumbangan dan kebutuhan, serta bantu keluarga yang kesulitan." → Tepat! Keadilan sosial berarti peduli pada yang membutuhkan.
- [−10] "Ambil bagian lebih banyak karena aku yang paling cepat." → Kurang tepat. Itu merugikan warga lain.
- [0] "Bagi sama rata tanpa melihat kebutuhan." → Belum tepat. Adil tidak selalu berarti sama; perhatikan kebutuhan.

**Situasi 2.** Nuel: "Sumur umum desa rusak. Semua warga memakainya."
- [+20] "Ajak warga bergotong royong memperbaikinya." → Tepat! Merawat fasilitas umum adalah tanggung jawab bersama.
- [−10] "Biarkan, nanti ada yang memperbaiki." → Kurang tepat. Fasilitas umum perlu dijaga bersama.
- [0] "Perbaiki sendiri tanpa memberi tahu warga." → Belum tepat. Gotong royong lebih kuat bila dilakukan bersama.

## Misi Pamungkas — GERBANG GARUDA (Jakarta, Monas)
Tokoh: Penjaga Gerbang. Tiga dilema gabungan (meter mulai 50; berhasil bila ≥ 60):
1. (Sila 1 dan 2) "Temanmu berbeda keyakinan dan dilarang ikut kelompok belajar." → [+20] "Ajak ia bergabung dan hormati keyakinannya." / [−10] "Biarkan ia sendirian." / [0] "Tidak ikut campur."
2. (Sila 3 dan 4) "Kelas berbeda pendapat soal acara perpisahan dan mulai terpecah." → [+20] "Ajak musyawarah dan cari titik temu." / [−10] "Bentuk kubu yang saling menyalahkan." / [0] "Pasrah mengikuti yang paling keras."
3. (Sila 5 dan semua) "Ada dana kelas berlebih dan ada teman yang kesulitan membeli perlengkapan." → [+20] "Gunakan sesuai kesepakatan untuk membantu yang membutuhkan." / [−10] "Dipakai untuk jajan pengurus." / [0] "Disimpan saja tanpa kejelasan."
Umpan balik tiap pilihan: 1–2 kalimat yang menyebut sila terkait.

# DATA SOAL
Setiap soal pilihan ganda 4 opsi dengan penjelasan singkat. Soal bertanda **(T)** dipakai pada pra-tes dan pasca-tes (10 soal), semuanya dipakai pada kuis wilayah (3 soal per sila).

**Sila 1**
1. (T) Contoh pengamalan Sila 1 adalah… → A. Menghormati teman yang sedang beribadah ✔; B. Memaksakan keyakinan kepada orang lain; C. Menertawakan tradisi daerah lain; D. Tidak peduli pada tetangga.
2. (T) Makna Sila 1 yang tepat adalah… → A. Semua orang harus beragama sama; B. Bebas memeluk dan menjalankan agama dengan saling menghormati ✔; C. Agama tidak penting; D. Hanya agama mayoritas yang dihormati.
3. Sikap tepat saat tetangga merayakan hari raya yang berbeda dengan kita adalah… → A. Mengganggu; B. Menjauhi; C. Memberi ucapan dan menjaga ketenangan ✔; D. Mengejek.

**Sila 2**
4. (T) Contoh pengamalan Sila 2 adalah… → A. Membela teman yang dirundung ✔; B. Ikut menertawakan teman; C. Memilih-milih teman; D. Menyebar aib teman.
5. (T) Makna "adil dan beradab" adalah… → A. Memperlakukan sesama manusia dengan hormat dan tidak semena-mena ✔; B. Mementingkan diri sendiri; C. Membeda-bedakan kaya dan miskin; D. Menang dengan cara apa pun.
6. Saat ada bencana, sikap yang sesuai Sila 2 adalah… → A. Memotret korban untuk viral tanpa izin; B. Membantu dengan tulus dan menjaga martabat korban ✔; C. Menghindar; D. Menyalahkan korban.

**Sila 3**
7. (T) Contoh pengamalan Sila 3 adalah… → A. Bekerja sama dengan teman dari berbagai suku ✔; B. Hanya berteman dengan sedaerah; C. Menyebar hoaks tentang daerah lain; D. Mengejek logat teman.
8. (T) Sikap yang sesuai Sila 3 saat menerima pesan yang memecah belah adalah… → A. Langsung membagikan; B. Memeriksa kebenaran dan tidak menyebarkannya ✔; C. Menambah komentar kasar; D. Membalas dengan hinaan.
9. Bhinneka Tunggal Ika bermakna… → A. Berbeda-beda tetapi tetap satu ✔; B. Semua harus sama; C. Yang kuat menang; D. Bebas memecah belah.

**Sila 4**
10. (T) Contoh pengamalan Sila 4 adalah… → A. Memaksakan kehendak; B. Bermusyawarah dan menerima keputusan bersama ✔; C. Pergi saat usul tidak dipilih; D. Menyela pendapat orang lain.
11. (T) Dalam musyawarah sebaiknya… → A. Hanya satu orang berbicara; B. Semua diberi kesempatan berpendapat ✔; C. Memutuskan lewat paksaan; D. Mengabaikan yang berbeda pendapat.
12. Sikap saat keputusan musyawarah berbeda dari usulmu adalah… → A. Menolak dan marah; B. Menghormati dan melaksanakannya ✔; C. Mengancam; D. Menyebarkan keluhan.

**Sila 5**
13. (T) Contoh pengamalan Sila 5 adalah… → A. Berbagi dengan adil dan membantu yang membutuhkan ✔; B. Mengambil lebih banyak; C. Mengabaikan tetangga yang kesulitan; D. Merusak fasilitas umum.
14. (T) Makna keadilan sosial adalah… → A. Semua orang mendapat hak dan kesempatan yang layak ✔; B. Hanya yang kuat mendapat bagian; C. Semua selalu sama tanpa melihat kebutuhan; D. Yang kaya didahulukan.
15. Contoh gotong royong yang tepat adalah… → A. Membiarkan sumur rusak; B. Bersama warga memperbaiki fasilitas umum ✔; C. Mengerjakan sendiri tanpa memberi tahu; D. Menunggu orang lain.

(Acak urutan opsi pada tiap tampil; tampilkan penjelasan singkat setelah menjawab pada kuis wilayah, bukan pada pra-tes/pasca-tes.)

# DATA MINI-GAME (seret-lepas)
Kartu perilaku dan sila yang benar: "Mempersilakan tetangga beribadah dengan tenang" (1); "Menghargai teman yang berbeda keyakinan" (1); "Membela teman yang dirundung" (2); "Membantu korban bencana dengan hormat" (2); "Bekerja sama dalam tim lintas suku" (3); "Menolak menyebarkan hoaks pemecah belah" (3); "Bermusyawarah memilih ketua kelas" (4); "Menerima hasil keputusan bersama" (4); "Berbagi bekal kepada teman yang membutuhkan" (5); "Bergotong royong merawat fasilitas umum" (5).
Mekanik: 5 kartu acak per wilayah dari 10 kartu; seret ke salah satu dari 5 kolom sila (atau ketuk kartu lalu ketuk kolom); tombol **Periksa Jawaban** menampilkan skor dan umpan balik.

# BUKU HARIAN DAN AKSI NYATA
Pertanyaan refleksi tiap misi (isian singkat, dapat dilewati): (1) "Apa yang kamu pilih dan mengapa?" (2) "Bagaimana perasaan tokoh dalam ceritamu?" (3) "Apa yang akan kamu lakukan di dunia nyata minggu ini?"
Kartu Aksi Nyata Pancasila (pilih satu per misi): "Menyapa teman baru", "Ikut kerja bakti di lingkungan", "Berbagi bekal", "Mengajak teman berdiskusi saat berbeda pendapat", "Menolak menyebarkan pesan yang belum jelas kebenarannya", "Membantu teman yang kesulitan belajar".

# REKAP GURU
Halaman **Rekap** (di balik tombol "Rekap Guru", dilindungi PIN sederhana `1945` yang mudah diubah di berkas konfigurasi) menampilkan tabel: nama panggilan, skor pra-tes, skor pasca-tes, kenaikan, misi selesai, jumlah percobaan tiap misi, lencana, poin, dan jawaban refleksi. Sediakan tombol **Unduh CSV** dan **Salin sebagai teks**. Karena data tersimpan di perangkat murid, sediakan juga tombol **Kirim ke Google Form** yang membuka URL form yang diisi di berkas konfigurasi (`CONFIG.GOOGLE_FORM_URL`, dibiarkan kosong secara bawaan; bila kosong, tombol disembunyikan).

# KEAMANAN DAN ETIKA KONTEN
- Netral dan hormat terhadap semua suku, agama, ras, dan golongan; tanpa stereotip, tanpa menjelek-jelekkan, tanpa membandingkan agama.
- Tidak ada konten kekerasan eksplisit; perundungan dan bencana disampaikan dengan bahasa ramah anak.
- Jangan menampilkan Lambang Garuda Pancasila resmi yang diubah-ubah; gunakan lambang buatan sendiri yang disederhanakan seperti dijelaskan di atas.
- Halaman Kredit memuat catatan: "Gim ini adalah draf media pembelajaran; seluruh isi telah dikurasi guru."

# KRITERIA SELESAI (periksa sebelum menjawab)
1. Aplikasi berjalan tanpa error di pratinjau dan tanpa kunci API.
2. Alur Beranda → Pra-tes → Peta → Misi → Mini-game/Kuis → Buku Harian → Pamungkas → Pasca-tes → Penutup berfungsi lengkap.
3. Lima wilayah terbuka bertahap, Meter Harmoni dan Coba Lagi bekerja, kepingan dan lencana tersimpan.
4. Tampilan nyaman di layar 360 px dan di laptop; teks isi ≥ 16 px.
5. Rekap Guru dan Unduh CSV berfungsi.
6. Semua teks berbahasa Indonesia yang santun.

# KELUARAN YANG DIMINTA
Hasilkan seluruh kode aplikasi yang siap jalan, lalu akhiri dengan ringkasan singkat: struktur berkas, cara mengubah teks misi/soal, dan cara mengatur `CONFIG`.
````

---

## PROMPT LANJUTAN (jalankan satu per satu setelah aplikasi pertama jadi)

**1. Perbaikan tampilan**
```
Perbaiki tampilan agar lebih menarik dan konsisten tanpa mengubah alur: rapikan peta Nusantara (posisi lima wilayah lebih mendekati letak sebenarnya), seragamkan ikon dan warna tema tiap wilayah, tambahkan animasi ringan saat kepingan terbuka, dan pastikan semua halaman nyaman di layar 360 px. Jangan mengubah data misi dan soal.
```

**2. Perbaikan kesalahan (bug)**
```
Uji alur lengkap dari Beranda sampai Penutup dan perbaiki semua error, tombol yang tidak berfungsi, dan layar yang terpotong di HP. Setelah itu jelaskan singkat apa saja yang kamu perbaiki.
```

**3. Menambah konten**
```
Tambahkan satu situasi lagi pada setiap misi (total 3 situasi per misi) dengan format yang sama, bahasa santun, netral SARA, dan satu pilihan terbaik di tiap situasi. Tambahkan juga 2 soal kuis baru per sila beserta penjelasannya.
```

**4. Versi sangat ringan untuk dibagikan**
```
Ubah proyek agar dapat diekspor menjadi satu berkas HTML mandiri (tanpa dependensi eksternal selain Google Fonts dengan font cadangan), sehingga dapat diunduh dan dimainkan tanpa internet. Berikan petunjuk singkat cara mengekspor dan membagikannya.
```

**5. Mode kelompok untuk kelas**
```
Tambahkan mode kerja berpasangan: dua murid bergantian memilih tindakan pada satu perangkat dan wajib menuliskan alasan bersama sebelum memilih. Tampilkan juga "Pertanyaan Diskusi Kelas" (3 pertanyaan) di akhir setiap misi untuk guru.
```

---

## Catatan untuk guru

- Validasi seluruh dialog, soal, dan umpan balik bersama rekan guru Pendidikan Pancasila sebelum dipakai (terutama konten suku, agama, dan budaya).
- Pada LK-3, catat penggunaan AI Studio sebagai bantuan AI, dan tunjukkan bagian yang Anda sunting.
- PIN Rekap Guru dan URL Google Form diatur di berkas konfigurasi hasil kode.
- Uji di beberapa HP dan laptop sebelum uji coba ke murid (sesuai rencana LK-4).
