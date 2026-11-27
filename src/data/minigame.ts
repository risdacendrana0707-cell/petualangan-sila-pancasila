import { MinigameCard, SilaNumber } from '../types/game';

/**
 * Data kartu perilaku untuk mini-game seret-lepas / ketuk-pilih.
 * Guru dapat menambah atau mengubah kartu perilaku di sini.
 */
export const MINIGAME_CARDS: MinigameCard[] = [
  {
    id: 'mg-1',
    text: 'Mempersilakan tetangga beribadah dengan tenang',
    correctSila: 1,
  },
  {
    id: 'mg-2',
    text: 'Menghargai teman yang berbeda keyakinan',
    correctSila: 1,
  },
  {
    id: 'mg-3',
    text: 'Membela teman yang dirundung',
    correctSila: 2,
  },
  {
    id: 'mg-4',
    text: 'Membantu korban bencana dengan hormat',
    correctSila: 2,
  },
  {
    id: 'mg-5',
    text: 'Bekerja sama dalam tim lintas suku',
    correctSila: 3,
  },
  {
    id: 'mg-6',
    text: 'Menolak menyebarkan hoaks pemecah belah',
    correctSila: 3,
  },
  {
    id: 'mg-7',
    text: 'Bermusyawarah memilih ketua kelas',
    correctSila: 4,
  },
  {
    id: 'mg-8',
    text: 'Menerima hasil keputusan bersama',
    correctSila: 4,
  },
  {
    id: 'mg-9',
    text: 'Berbagi bekal kepada teman yang membutuhkan',
    correctSila: 5,
  },
  {
    id: 'mg-10',
    text: 'Bergotong royong merawat fasilitas umum',
    correctSila: 5,
  },
];

export const SILA_COLUMNS: { sila: SilaNumber; label: string; symbol: string }[] = [
  { sila: 1, label: 'Sila 1 · Ketuhanan', symbol: '⭐' },
  { sila: 2, label: 'Sila 2 · Kemanusiaan', symbol: '⛓️' },
  { sila: 3, label: 'Sila 3 · Persatuan', symbol: '🌳' },
  { sila: 4, label: 'Sila 4 · Musyawarah', symbol: '🐂' },
  { sila: 5, label: 'Sila 5 · Keadilan Sosial', symbol: '🌾' },
];
