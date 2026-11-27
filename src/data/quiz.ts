import { QuizQuestion } from '../types/game';

/**
 * Bank soal Pendidikan Pancasila (15 soal: 3 soal per sila).
 * Soal dengan isPrePost: true (10 soal) digunakan pada Pra-tes dan Pasca-tes.
 * Semua soal per sila digunakan pada Kuis Wilayah.
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Sila 1
  {
    id: 1,
    sila: 1,
    isPrePost: true,
    question: 'Contoh pengamalan Sila 1 adalah…',
    options: [
      { id: '1a', text: 'Menghormati teman yang sedang beribadah', isCorrect: true },
      { id: '1b', text: 'Memaksakan keyakinan kepada orang lain', isCorrect: false },
      { id: '1c', text: 'Menertawakan tradisi daerah lain', isCorrect: false },
      { id: '1d', text: 'Tidak peduli pada tetangga', isCorrect: false },
    ],
    explanation:
      'Menghormati teman yang beribadah menunjukkan sikap saling menghargai antarumat beragama sesuai Sila 1.',
  },
  {
    id: 2,
    sila: 1,
    isPrePost: true,
    question: 'Makna Sila 1 yang tepat adalah…',
    options: [
      { id: '2a', text: 'Semua orang harus beragama sama', isCorrect: false },
      {
        id: '2b',
        text: 'Bebas memeluk dan menjalankan agama dengan saling menghormati',
        isCorrect: true,
      },
      { id: '2c', text: 'Agama tidak penting', isCorrect: false },
      { id: '2d', text: 'Hanya agama mayoritas yang dihormati', isCorrect: false },
    ],
    explanation:
      'Sila 1 menjamin kebebasan beragama sekaligus mengajak setiap warga untuk saling menghormati.',
  },
  {
    id: 3,
    sila: 1,
    isPrePost: false,
    question: 'Sikap tepat saat tetangga merayakan hari raya yang berbeda dengan kita adalah…',
    options: [
      { id: '3a', text: 'Mengganggu', isCorrect: false },
      { id: '3b', text: 'Menjauhi', isCorrect: false },
      { id: '3c', text: 'Memberi ucapan dan menjaga ketenangan', isCorrect: true },
      { id: '3d', text: 'Mengejek', isCorrect: false },
    ],
    explanation:
      'Ucapan yang tulus dan menjaga ketenangan membuat tetangga merasa dihargai saat berhari raya.',
  },

  // Sila 2
  {
    id: 4,
    sila: 2,
    isPrePost: true,
    question: 'Contoh pengamalan Sila 2 adalah…',
    options: [
      { id: '4a', text: 'Membela teman yang dirundung', isCorrect: true },
      { id: '4b', text: 'Ikut menertawakan teman', isCorrect: false },
      { id: '4c', text: 'Memilih-milih teman', isCorrect: false },
      { id: '4d', text: 'Menyebar aib teman', isCorrect: false },
    ],
    explanation:
      'Membela teman yang dirundung adalah bentuk kepedulian dan penghargaan terhadap martabat manusia.',
  },
  {
    id: 5,
    sila: 2,
    isPrePost: true,
    question: 'Makna "adil dan beradab" adalah…',
    options: [
      {
        id: '5a',
        text: 'Memperlakukan sesama manusia dengan hormat dan tidak semena-mena',
        isCorrect: true,
      },
      { id: '5b', text: 'Mementingkan diri sendiri', isCorrect: false },
      { id: '5c', text: 'Membeda-bedakan kaya dan miskin', isCorrect: false },
      { id: '5d', text: 'Menang dengan cara apa pun', isCorrect: false },
    ],
    explanation:
      'Adil dan beradab berarti memanusiakan manusia dengan sopan santun, empati, dan keadilan.',
  },
  {
    id: 6,
    sila: 2,
    isPrePost: false,
    question: 'Saat ada bencana, sikap yang sesuai Sila 2 adalah…',
    options: [
      { id: '6a', text: 'Memotret korban untuk viral tanpa izin', isCorrect: false },
      {
        id: '6b',
        text: 'Membantu dengan tulus dan menjaga martabat korban',
        isCorrect: true,
      },
      { id: '6c', text: 'Menghindar', isCorrect: false },
      { id: '6d', text: 'Menyalahkan korban', isCorrect: false },
    ],
    explanation:
      'Bantuan yang tulus disertai sikap hormat menjaga harga diri saudara kita yang tertimpa musibah.',
  },

  // Sila 3
  {
    id: 7,
    sila: 3,
    isPrePost: true,
    question: 'Contoh pengamalan Sila 3 adalah…',
    options: [
      { id: '7a', text: 'Bekerja sama dengan teman dari berbagai suku', isCorrect: true },
      { id: '7b', text: 'Hanya berteman dengan sedaerah', isCorrect: false },
      { id: '7c', text: 'Menyebar hoaks tentang daerah lain', isCorrect: false },
      { id: '7d', text: 'Mengejek logat teman', isCorrect: false },
    ],
    explanation:
      'Kerja sama lintas suku dan daerah menumbuhkan persatuan serta rasa cinta tanah air.',
  },
  {
    id: 8,
    sila: 3,
    isPrePost: true,
    question: 'Sikap yang sesuai Sila 3 saat menerima pesan yang memecah belah adalah…',
    options: [
      { id: '8a', text: 'Langsung membagikan', isCorrect: false },
      {
        id: '8b',
        text: 'Memeriksa kebenaran dan tidak menyebarkannya',
        isCorrect: true,
      },
      { id: '8c', text: 'Menambah komentar kasar', isCorrect: false },
      { id: '8d', text: 'Membalas dengan hinaan', isCorrect: false },
    ],
    explanation:
      'Menyaring informasi dan menolak menyebarkan berita bohong mencegah perpecahan antarsesama.',
  },
  {
    id: 9,
    sila: 3,
    isPrePost: false,
    question: 'Bhinneka Tunggal Ika bermakna…',
    options: [
      { id: '9a', text: 'Berbeda-beda tetapi tetap satu', isCorrect: true },
      { id: '9b', text: 'Semua harus sama', isCorrect: false },
      { id: '9c', text: 'Yang kuat menang', isCorrect: false },
      { id: '9d', text: 'Bebas memecah belah', isCorrect: false },
    ],
    explanation:
      'Keberagaman suku, bahasa, dan budaya di Indonesia justru menyatukan kita sebagai satu bangsa.',
  },

  // Sila 4
  {
    id: 10,
    sila: 4,
    isPrePost: true,
    question: 'Contoh pengamalan Sila 4 adalah…',
    options: [
      { id: '10a', text: 'Memaksakan kehendak', isCorrect: false },
      {
        id: '10b',
        text: 'Bermusyawarah dan menerima keputusan bersama',
        isCorrect: true,
      },
      { id: '10c', text: 'Pergi saat usul tidak dipilih', isCorrect: false },
      { id: '10d', text: 'Menyela pendapat orang lain', isCorrect: false },
    ],
    explanation:
      'Musyawarah mengajarkan kita mendengarkan pendapat lain dan menghormati hasil mufakat.',
  },
  {
    id: 11,
    sila: 4,
    isPrePost: true,
    question: 'Dalam musyawarah sebaiknya…',
    options: [
      { id: '11a', text: 'Hanya satu orang berbicara', isCorrect: false },
      { id: '11b', text: 'Semua diberi kesempatan berpendapat', isCorrect: true },
      { id: '11c', text: 'Memutuskan lewat paksaan', isCorrect: false },
      { id: '11d', text: 'Mengabaikan yang berbeda pendapat', isCorrect: false },
    ],
    explanation:
      'Keputusan terbaik lahir ketika semua peserta diberi ruang menyampaikan gagasan dengan santun.',
  },
  {
    id: 12,
    sila: 4,
    isPrePost: false,
    question: 'Sikap saat keputusan musyawarah berbeda dari usulmu adalah…',
    options: [
      { id: '12a', text: 'Menolak dan marah', isCorrect: false },
      { id: '12b', text: 'Menghormati dan melaksanakannya', isCorrect: true },
      { id: '12c', text: 'Mengancam', isCorrect: false },
      { id: '12d', text: 'Menyebarkan keluhan', isCorrect: false },
    ],
    explanation:
      'Lapang dada menerima keputusan bersama menjaga kekompakan kelompok atau warga.',
  },

  // Sila 5
  {
    id: 13,
    sila: 5,
    isPrePost: true,
    question: 'Contoh pengamalan Sila 5 adalah…',
    options: [
      {
        id: '13a',
        text: 'Berbagi dengan adil dan membantu yang membutuhkan',
        isCorrect: true,
      },
      { id: '13b', text: 'Mengambil lebih banyak', isCorrect: false },
      { id: '13c', text: 'Mengabaikan tetangga yang kesulitan', isCorrect: false },
      { id: '13d', text: 'Merusak fasilitas umum', isCorrect: false },
    ],
    explanation:
      'Keadilan sosial tampak saat kita berbagi dengan proporsional dan peduli pada sesama yang membutuhkan.',
  },
  {
    id: 14,
    sila: 5,
    isPrePost: true,
    question: 'Makna keadilan sosial adalah…',
    options: [
      {
        id: '14a',
        text: 'Semua orang mendapat hak dan kesempatan yang layak',
        isCorrect: true,
      },
      { id: '14b', text: 'Hanya yang kuat mendapat bagian', isCorrect: false },
      {
        id: '14c',
        text: 'Semua selalu sama tanpa melihat kebutuhan',
        isCorrect: false,
      },
      { id: '14d', text: 'Yang kaya didahulukan', isCorrect: false },
    ],
    explanation:
      'Adil berarti memberikan hak dan dukungan secara layak sesuai kebutuhan dan kontribusi.',
  },
  {
    id: 15,
    sila: 5,
    isPrePost: false,
    question: 'Contoh gotong royong yang tepat adalah…',
    options: [
      { id: '15a', text: 'Membiarkan sumur rusak', isCorrect: false },
      {
        id: '15b',
        text: 'Bersama warga memperbaiki fasilitas umum',
        isCorrect: true,
      },
      { id: '15c', text: 'Mengerjakan sendiri tanpa memberi tahu', isCorrect: false },
      { id: '15d', text: 'Menunggu orang lain', isCorrect: false },
    ],
    explanation:
      'Gotong royong merawat fasilitas umum membuat semua warga merasakan manfaatnya bersama.',
  },
];
