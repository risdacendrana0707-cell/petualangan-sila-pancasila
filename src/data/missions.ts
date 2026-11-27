import { FinalDilemma, RegionMission } from '../types/game';

/**
 * Data misi 5 wilayah Nusantara dan Misi Pamungkas "Gerbang Garuda".
 * Guru dapat menyunting dialog, pilihan tindakan, dan umpan balik di berkas ini.
 */
export const MISSIONS: RegionMission[] = [
  {
    id: 'sila-1',
    sila: 1,
    silaName: 'Ketuhanan Yang Maha Esa',
    silaSymbol: '⭐',
    regionName: 'Jawa',
    title: 'Kampung Toleransi',
    themeColor: '#A16207',
    themeSoftBg: '#FEF9E7',
    themeBorder: '#E0A526',
    mapPos: { x: 265, y: 245 },
    situations: [
      {
        id: 'sila-1-sit-1',
        npcName: 'Pak Lurah Bima',
        npcRole: 'Pemimpin Kampung',
        dialogue:
          'Besok pagi ada kerja bakti membersihkan saluran air. Namun, pada jam yang sama ada tetangga kita yang beribadah. Bagaimana menurutmu?',
        choices: [
          {
            id: 's1-1-a',
            delta: 20,
            text: 'Kita atur kerja bakti setelah ibadah selesai.',
            feedback:
              'Tepat! Menghormati waktu ibadah adalah wujud nilai Sila 1.',
          },
          {
            id: 's1-1-b',
            delta: -10,
            text: 'Tetap mulai pagi dan pakai pengeras suara.',
            feedback:
              'Kurang tepat. Suara keras dapat mengganggu ibadah tetangga.',
          },
          {
            id: 's1-1-c',
            delta: 0,
            text: 'Biarkan saja, itu bukan urusanku.',
            feedback:
              'Belum tepat. Sila 1 mengajak kita peduli dan saling menghormati.',
          },
        ],
      },
      {
        id: 'sila-1-sit-2',
        npcName: 'Dito',
        npcRole: 'Teman Sekampung',
        dialogue:
          'Temanku sedang merayakan hari raya keagamaannya. Aku ingin menyapanya, tapi kita berbeda keyakinan.',
        choices: [
          {
            id: 's1-2-a',
            delta: 20,
            text: 'Ucapkan selamat dengan sopan dan tanyakan apakah ia butuh bantuan.',
            feedback:
              'Tepat! Saling menghormati perbedaan keyakinan menjaga kerukunan.',
          },
          {
            id: 's1-2-b',
            delta: -10,
            text: 'Ejek tradisinya karena berbeda dari kita.',
            feedback:
              'Kurang tepat. Setiap orang bebas beribadah menurut keyakinannya.',
          },
          {
            id: 's1-2-c',
            delta: 0,
            text: 'Menjauh agar tidak canggung.',
            feedback:
              'Belum tepat. Sapaan yang tulus mempererat pertemanan.',
          },
        ],
      },
    ],
  },
  {
    id: 'sila-2',
    sila: 2,
    silaName: 'Kemanusiaan yang Adil dan Beradab',
    silaSymbol: '⛓️',
    regionName: 'Sumatera',
    title: 'Posko Kemanusiaan',
    themeColor: '#B5382C',
    themeSoftBg: '#FDF2F0',
    themeBorder: '#D9776C',
    mapPos: { x: 118, y: 128 },
    situations: [
      {
        id: 'sila-2-sit-1',
        npcName: 'Bu Dokter Laras',
        npcRole: 'Relawan Posko',
        dialogue:
          'Posko kita menerima banyak donasi. Ada kantong berisi pakaian yang sobek dan kotor. Apa yang sebaiknya kita lakukan?',
        choices: [
          {
            id: 's2-1-a',
            delta: 20,
            text: 'Pilah barang layak pakai dan sampaikan kepada penerima dengan hormat.',
            feedback:
              'Tepat! Memberi dengan hormat menjaga martabat penerima.',
          },
          {
            id: 's2-1-b',
            delta: -10,
            text: 'Berikan semuanya, yang penting menyumbang.',
            feedback:
              'Kurang tepat. Barang rusak dapat merendahkan penerima.',
          },
          {
            id: 's2-1-c',
            delta: 0,
            text: 'Buang diam-diam tanpa memberi tahu siapa pun.',
            feedback:
              'Belum tepat. Koordinasikan dengan tim agar donasi tertata.',
          },
        ],
      },
      {
        id: 'sila-2-sit-2',
        npcName: 'Abi',
        npcRole: 'Pelajar SMP',
        dialogue:
          'Temanku dirundung di grup chat kelas. Banyak yang ikut menertawakan.',
        choices: [
          {
            id: 's2-2-a',
            delta: 20,
            text: 'Dukung temanmu, jangan ikut menertawakan, dan laporkan ke guru.',
            feedback:
              'Tepat! Membela yang lemah adalah wujud kemanusiaan yang beradab.',
          },
          {
            id: 's2-2-b',
            delta: -10,
            text: 'Ikut menertawakan agar tidak dimusuhi.',
            feedback:
              'Kurang tepat. Perundungan melukai martabat orang lain.',
          },
          {
            id: 's2-2-c',
            delta: 0,
            text: 'Diam saja dan keluar dari grup.',
            feedback:
              'Belum tepat. Diam bisa membuat perundungan berlanjut.',
          },
        ],
      },
    ],
  },
  {
    id: 'sila-3',
    sila: 3,
    silaName: 'Persatuan Indonesia',
    silaSymbol: '🌳',
    regionName: 'Maluku',
    title: 'Festival Pela Gandong',
    themeColor: '#2F7D4F',
    themeSoftBg: '#EEF8F2',
    themeBorder: '#4CA671',
    mapPos: { x: 545, y: 175 },
    situations: [
      {
        id: 'sila-3-sit-1',
        npcName: 'Kak Salma',
        npcRole: 'Panitia Festival',
        dialogue:
          'Lomba festival butuh tim lima orang. Beberapa teman ingin satu tim hanya dengan yang sedaerah. Bagaimana?',
        choices: [
          {
            id: 's3-1-a',
            delta: 20,
            text: 'Bentuk tim campuran dan bagi tugas sesuai kelebihan masing-masing.',
            feedback:
              'Tepat! Persatuan tumbuh dari kerja sama lintas perbedaan.',
          },
          {
            id: 's3-1-b',
            delta: -10,
            text: 'Pilih hanya teman sedaerah.',
            feedback:
              'Kurang tepat. Itu mempersempit kebersamaan.',
          },
          {
            id: 's3-1-c',
            delta: 0,
            text: 'Tidak ikut lomba.',
            feedback:
              'Belum tepat. Ikut berkontribusi membuat kita lebih bersatu.',
          },
        ],
      },
      {
        id: 'sila-3-sit-2',
        npcName: 'Ode',
        npcRole: 'Peserta Festival',
        dialogue:
          'Ada pesan berantai yang menjelek-jelekkan suatu suku. Banyak yang sudah membagikannya.',
        choices: [
          {
            id: 's3-2-a',
            delta: 20,
            text: 'Tidak menyebarkan, cek kebenarannya, dan laporkan pesan itu.',
            feedback:
              'Tepat! Menolak hoaks pemecah belah menjaga persatuan.',
          },
          {
            id: 's3-2-b',
            delta: -10,
            text: 'Teruskan ke semua grup.',
            feedback:
              'Kurang tepat. Hoaks dapat memecah belah persaudaraan.',
          },
          {
            id: 's3-2-c',
            delta: 0,
            text: 'Baca saja lalu abaikan.',
            feedback:
              'Belum tepat. Mengingatkan teman membantu menghentikan hoaks.',
          },
        ],
      },
    ],
  },
  {
    id: 'sila-4',
    sila: 4,
    silaName: 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
    silaSymbol: '🐂',
    regionName: 'Kalimantan',
    title: 'Rumah Betang',
    themeColor: '#1D5B79',
    themeSoftBg: '#EFF6FA',
    themeBorder: '#468BA9',
    mapPos: { x: 315, y: 132 },
    situations: [
      {
        id: 'sila-4-sit-1',
        npcName: 'Pak Tetua Jalung',
        npcRole: 'Tetua Rumah Betang',
        dialogue:
          'Warga bermusyawarah memilih kegiatan desa. Usulanmu tidak dipilih. Apa sikapmu?',
        choices: [
          {
            id: 's4-1-a',
            delta: 20,
            text: 'Menerima keputusan bersama dan tetap membantu pelaksanaannya.',
            feedback:
              'Tepat! Keputusan musyawarah dihormati bersama.',
          },
          {
            id: 's4-1-b',
            delta: -10,
            text: 'Memaksa agar usulanku yang dipakai.',
            feedback:
              'Kurang tepat. Memaksakan kehendak bertentangan dengan musyawarah.',
          },
          {
            id: 's4-1-c',
            delta: 0,
            text: 'Pergi dan tidak mau terlibat.',
            feedback:
              'Belum tepat. Kebersamaan butuh peran semua warga.',
          },
        ],
      },
      {
        id: 'sila-4-sit-2',
        npcName: 'Dewi',
        npcRole: 'Warga Muda',
        dialogue:
          'Dalam rapat, satu orang terus bicara dan tidak memberi kesempatan orang lain.',
        choices: [
          {
            id: 's4-2-a',
            delta: 20,
            text: 'Usulkan agar semua berbicara bergiliran dan saling mendengarkan.',
            feedback:
              'Tepat! Musyawarah menghargai suara setiap orang.',
          },
          {
            id: 's4-2-b',
            delta: -10,
            text: 'Memotong dan berteriak agar didengar.',
            feedback:
              'Kurang tepat. Cara itu tidak menghargai orang lain.',
          },
          {
            id: 's4-2-c',
            delta: 0,
            text: 'Diam dan menunggu rapat selesai.',
            feedback:
              'Belum tepat. Pendapatmu penting untuk keputusan bersama.',
          },
        ],
      },
    ],
  },
  {
    id: 'sila-5',
    sila: 5,
    silaName: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    silaSymbol: '🌾',
    regionName: 'Nusa Tenggara',
    title: 'Pasar dan Koperasi Desa',
    themeColor: '#7C4D2B',
    themeSoftBg: '#F9F2EC',
    themeBorder: '#B9845B',
    mapPos: { x: 425, y: 268 },
    situations: [
      {
        id: 'sila-5-sit-1',
        npcName: 'Ibu Koperasi Wati',
        npcRole: 'Pengurus Koperasi',
        dialogue:
          'Hasil panen dikumpulkan di koperasi. Ada keluarga yang sedang kesulitan. Bagaimana membaginya?',
        choices: [
          {
            id: 's5-1-a',
            delta: 20,
            text: 'Bagi adil sesuai sumbangan dan kebutuhan, serta bantu keluarga yang kesulitan.',
            feedback:
              'Tepat! Keadilan sosial berarti peduli pada yang membutuhkan.',
          },
          {
            id: 's5-1-b',
            delta: -10,
            text: 'Ambil bagian lebih banyak karena aku yang paling cepat.',
            feedback:
              'Kurang tepat. Itu merugikan warga lain.',
          },
          {
            id: 's5-1-c',
            delta: 0,
            text: 'Bagi sama rata tanpa melihat kebutuhan.',
            feedback:
              'Belum tepat. Adil tidak selalu berarti sama; perhatikan kebutuhan.',
          },
        ],
      },
      {
        id: 'sila-5-sit-2',
        npcName: 'Nuel',
        npcRole: 'Pemuda Desa',
        dialogue: 'Sumur umum desa rusak. Semua warga memakainya.',
        choices: [
          {
            id: 's5-2-a',
            delta: 20,
            text: 'Ajak warga bergotong royong memperbaikinya.',
            feedback:
              'Tepat! Merawat fasilitas umum adalah tanggung jawab bersama.',
          },
          {
            id: 's5-2-b',
            delta: -10,
            text: 'Biarkan, nanti ada yang memperbaiki.',
            feedback:
              'Kurang tepat. Fasilitas umum perlu dijaga bersama.',
          },
          {
            id: 's5-2-c',
            delta: 0,
            text: 'Perbaiki sendiri tanpa memberi tahu warga.',
            feedback:
              'Belum tepat. Gotong royong lebih kuat bila dilakukan bersama.',
          },
        ],
      },
    ],
  },
];

export const FINAL_MISSION: {
  id: string;
  title: string;
  location: string;
  npcRole: string;
  mapPos: { x: number; y: number };
  dilemmas: FinalDilemma[];
} = {
  id: 'gerbang-garuda',
  title: 'Gerbang Garuda',
  location: 'Jakarta (Monas)',
  npcRole: 'Penjaga Gerbang',
  mapPos: { x: 215, y: 230 },
  dilemmas: [
    {
      id: 'final-1',
      silaLabel: 'Sila 1 & Sila 2',
      npcName: 'Penjaga Gerbang',
      dialogue:
        'Temanmu berbeda keyakinan dan dilarang ikut kelompok belajar. Bagaimana tindakanmu?',
      choices: [
        {
          id: 'f1-a',
          delta: 20,
          text: 'Ajak ia bergabung dan hormati keyakinannya.',
          feedback:
            'Tepat! Mengajak tanpa memandang keyakinan mencerminkan Sila 1 dan martabat Sila 2.',
        },
        {
          id: 'f1-b',
          delta: -10,
          text: 'Biarkan ia sendirian.',
          feedback:
            'Kurang tepat. Membiarkan teman dikucilkan bertentangan dengan Sila 1 dan Sila 2.',
        },
        {
          id: 'f1-c',
          delta: 0,
          text: 'Tidak ikut campur.',
          feedback:
            'Belum tepat. Sila 2 mengajak kita aktif membela dan merangkul teman.',
        },
      ],
    },
    {
      id: 'final-2',
      silaLabel: 'Sila 3 & Sila 4',
      npcName: 'Penjaga Gerbang',
      dialogue:
        'Kelas berbeda pendapat soal acara perpisahan dan mulai terpecah. Apa langkahmu?',
      choices: [
        {
          id: 'f2-a',
          delta: 20,
          text: 'Ajak musyawarah dan cari titik temu.',
          feedback:
            'Tepat! Musyawarah Sila 4 menjaga persatuan kelas sesuai Sila 3.',
        },
        {
          id: 'f2-b',
          delta: -10,
          text: 'Bentuk kubu yang saling menyalahkan.',
          feedback:
            'Kurang tepat. Membentuk kubu memecah persatuan Sila 3 dan menjauhi hikmat Sila 4.',
        },
        {
          id: 'f2-c',
          delta: 0,
          text: 'Pasrah mengikuti yang paling keras.',
          feedback:
            'Belum tepat. Suara setiap teman perlu didengar lewat musyawarah Sila 4.',
        },
      ],
    },
    {
      id: 'final-3',
      silaLabel: 'Sila 5 & Seluruh Sila',
      npcName: 'Penjaga Gerbang',
      dialogue:
        'Ada dana kelas berlebih dan ada teman yang kesulitan membeli perlengkapan. Apa keputusanmu?',
      choices: [
        {
          id: 'f3-a',
          delta: 20,
          text: 'Gunakan sesuai kesepakatan untuk membantu yang membutuhkan.',
          feedback:
            'Tepat! Kesepakatan bersama untuk membantu teman mewujudkan keadilan sosial Sila 5.',
        },
        {
          id: 'f3-b',
          delta: -10,
          text: 'Dipakai untuk jajan pengurus.',
          feedback:
            'Kurang tepat. Dana bersama bukan untuk kepentingan pribadi dan melanggar Sila 5.',
        },
        {
          id: 'f3-c',
          delta: 0,
          text: 'Disimpan saja tanpa kejelasan.',
          feedback:
            'Belum tepat. Sila 5 mendorong pemanfaatan sumber daya bersama secara adil.',
        },
      ],
    },
  ],
};
