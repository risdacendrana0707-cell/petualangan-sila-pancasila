/**
 * Berkas konfigurasi utama gim.
 * Guru dapat mengubah PIN Rekap Guru dan URL Google Form di sini
 * tanpa menyentuh logika aplikasi.
 */
export const CONFIG = {
  // PIN sederhana untuk membuka halaman Rekap Guru (bawaan: 1945)
  TEACHER_PIN: '1945',

  // Isi dengan URL Google Form bila ingin menampilkan tombol "Kirim ke Google Form".
  // Biarkan kosong ('') jika tidak digunakan (tombol akan disembunyikan otomatis).
  GOOGLE_FORM_URL: '',

  // Kunci penyimpanan progres di localStorage peramban
  STORAGE_KEY: 'petualangan_lima_sila_progres_v1',

  // Pengaturan poin karakter dan Meter Harmoni
  INITIAL_HARMONY: 50,
  PASS_HARMONY: 60,
  POINTS_BEST_FIRST_TRY: 10,
  POINTS_QUIZ_CORRECT: 5,
  POINTS_MISSION_COMPLETE: 20,
} as const;
