import { BadgeDefinition } from '../types/game';

/**
 * Pertanyaan refleksi Buku Harian Petualang, Kartu Aksi Nyata,
 * butir angket pasca-tes, dan definisi Lencana.
 */
export const REFLECTION_PROMPTS = [
  {
    key: 'q1' as const,
    label: '1. Apa yang kamu pilih dan mengapa?',
    placeholder: 'Ceritakan pilihanmu pada misi tadi...',
  },
  {
    key: 'q2' as const,
    label: '2. Bagaimana perasaan tokoh dalam ceritamu?',
    placeholder: 'Bayangkan perasaan tokoh saat keputusan itu diambil...',
  },
  {
    key: 'q3' as const,
    label: '3. Apa yang akan kamu lakukan di dunia nyata minggu ini?',
    placeholder: 'Tuliskan langkah sederhana yang bisa kamu lakukan...',
  },
];

export const ACTION_CARDS: string[] = [
  'Menyapa teman baru',
  'Ikut kerja bakti di lingkungan',
  'Berbagi bekal',
  'Mengajak teman berdiskusi saat berbeda pendapat',
  'Menolak menyebarkan pesan yang belum jelas kebenarannya',
  'Membantu teman yang kesulitan belajar',
];

export const SURVEY_ITEMS: { id: string; text: string }[] = [
  {
    id: 'angket-1',
    text: 'Cerita dan dialog dalam gim mudah dipahami.',
  },
  {
    id: 'angket-2',
    text: 'Gim ini membantuku memahami pengamalan sila-sila Pancasila sehari-hari.',
  },
  {
    id: 'angket-3',
    text: 'Aku merasa terdorong untuk melakukan aksi nyata Pancasila di sekolah atau rumah.',
  },
  {
    id: 'angket-4',
    text: 'Tampilan dan tombol gim nyaman digunakan di perangkatku.',
  },
];

export const BADGES: BadgeDefinition[] = [
  {
    id: 'badge-sila-1',
    title: 'Penjaga Toleransi',
    description: 'Meraih Kepingan Sila 1 di Jawa: Kampung Toleransi.',
    symbol: '⭐',
    accentColor: '#A16207',
  },
  {
    id: 'badge-sila-2',
    title: 'Sahabat Kemanusiaan',
    description: 'Meraih Kepingan Sila 2 di Sumatera: Posko Kemanusiaan.',
    symbol: '⛓️',
    accentColor: '#B5382C',
  },
  {
    id: 'badge-sila-3',
    title: 'Perajut Persatuan',
    description: 'Meraih Kepingan Sila 3 di Maluku: Festival Pela Gandong.',
    symbol: '🌳',
    accentColor: '#2F7D4F',
  },
  {
    id: 'badge-sila-4',
    title: 'Suara Musyawarah',
    description: 'Meraih Kepingan Sila 4 di Kalimantan: Rumah Betang.',
    symbol: '🐂',
    accentColor: '#1D5B79',
  },
  {
    id: 'badge-sila-5',
    title: 'Penggerak Keadilan',
    description: 'Meraih Kepingan Sila 5 di Nusa Tenggara: Pasar & Koperasi.',
    symbol: '🌾',
    accentColor: '#7C4D2B',
  },
  {
    id: 'badge-penolong-sesama',
    title: 'Penolong Sesama',
    description: 'Menyelesaikan Misi Sila 2 pada percobaan pertama.',
    symbol: '🤝',
    accentColor: '#B5382C',
  },
  {
    id: 'badge-penengah-bijak',
    title: 'Penengah Bijak',
    description: 'Menyelesaikan Misi Sila 4 pada percobaan pertama.',
    symbol: '⚖️',
    accentColor: '#1D5B79',
  },
  {
    id: 'badge-petualang-garuda',
    title: 'Petualang Garuda',
    description: 'Menyelesaikan Misi Pamungkas Gerbang Garuda di Jakarta.',
    symbol: '🏅',
    accentColor: '#E0A526',
  },
];
