import React from 'react';
import { AvatarId, RegionMission, SilaNumber } from '../types/game';

/**
 * Logo & Indikator Lima Kepingan Lambang Sederhana (bukan Lambang Garuda resmi).
 * Terdiri atas 5 kepingan melingkar: ⭐ (1), ⛓️ (2), 🌳 (3), 🐂 (4), 🌾 (5).
 */
export const GarudaCircleEmblem: React.FC<{
  collectedPieces: SilaNumber[];
  size?: number;
  highlightPiece?: SilaNumber | null;
}> = ({ collectedPieces, size = 148, highlightPiece = null }) => {
  const pieces: {
    sila: SilaNumber;
    symbol: string;
    label: string;
    color: string;
    startDeg: number;
  }[] = [
    { sila: 1, symbol: '⭐', label: 'Sila 1', color: '#E0A526', startDeg: -90 },
    { sila: 2, symbol: '⛓️', label: 'Sila 2', color: '#B5382C', startDeg: -18 },
    { sila: 3, symbol: '🌳', label: 'Sila 3', color: '#2F7D4F', startDeg: 54 },
    { sila: 4, symbol: '🐂', label: 'Sila 4', color: '#1D5B79', startDeg: 126 },
    { sila: 5, symbol: '🌾', label: 'Sila 5', color: '#7C4D2B', startDeg: 198 },
  ];

  const cx = 100;
  const cy = 100;
  const rOuter = 86;
  const rInner = 34;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const describeArcSegment = (startAngle: number, endAngle: number) => {
    const gap = 3.5;
    const a1 = toRad(startAngle + gap);
    const a2 = toRad(endAngle - gap);
    const x1 = cx + rOuter * Math.cos(a1);
    const y1 = cy + rOuter * Math.sin(a1);
    const x2 = cx + rOuter * Math.cos(a2);
    const y2 = cy + rOuter * Math.sin(a2);
    const x3 = cx + rInner * Math.cos(a2);
    const y3 = cy + rInner * Math.sin(a2);
    const x4 = cx + rInner * Math.cos(a1);
    const y4 = cy + rInner * Math.sin(a1);
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Lima Kepingan Lambang: ${collectedPieces.length} dari 5 kepingan terkumpul`}
      className="select-none shrink-0"
    >
      {/* Lingkaran dasar lembut */}
      <circle cx="100" cy="100" r="94" fill="#FFFDF8" stroke="#E7D8BF" strokeWidth="2" />

      {pieces.map((p) => {
        const endDeg = p.startDeg + 72;
        const midAngle = toRad(p.startDeg + 36);
        const iconR = (rOuter + rInner) / 2;
        const ix = cx + iconR * Math.cos(midAngle);
        const iy = cy + iconR * Math.sin(midAngle);
        const isCollected = collectedPieces.includes(p.sila);
        const isHighlighted = highlightPiece === p.sila;

        return (
          <g
            key={p.sila}
            className={isHighlighted ? 'animate-kepingan' : undefined}
          >
            <path
              d={describeArcSegment(p.startDeg, endDeg)}
              fill={isCollected ? p.color : '#EFE6D5'}
              fillOpacity={isCollected ? 0.92 : 0.7}
              stroke={isCollected ? '#FFFDF8' : '#D5C6AE'}
              strokeWidth={isHighlighted ? 3 : 1.5}
            />
            <text
              x={ix}
              y={iy + 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="20"
              opacity={isCollected ? 1 : 0.38}
            >
              {p.symbol}
            </text>
          </g>
        );
      })}

      {/* Pusat Lingkaran: Kompas Nusantara */}
      <circle cx="100" cy="100" r="28" fill="#B5382C" stroke="#E0A526" strokeWidth="3" />
      <text
        x="100"
        y="97"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#FFF4E0"
        fontSize="14"
        fontWeight="700"
      >
        {collectedPieces.length}/5
      </text>
      <text
        x="100"
        y="113"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#FFE6B3"
        fontSize="8.5"
        fontWeight="700"
      >
        KEPING
      </text>
    </svg>
  );
};

/**
 * 4 pilihan avatar pelajar Nusantara (kartun datar hormat, tanpa stereotip).
 */
export const AVATAR_LIST: {
  id: AvatarId;
  name: string;
  tagline: string;
  bg: string;
  shirt: string;
  skin: string;
  hair: string;
  accessory: 'headband' | 'glasses' | 'scarf' | 'cap';
}[] = [
  {
    id: 'elok',
    name: 'Elok',
    tagline: 'Gemar berdiskusi',
    bg: '#FDE8D7',
    shirt: '#B5382C',
    skin: '#D69E74',
    hair: '#2E211B',
    accessory: 'headband',
  },
  {
    id: 'bagas',
    name: 'Bagas',
    tagline: 'Suka menolong',
    bg: '#E3F1E8',
    shirt: '#2F7D4F',
    skin: '#C48B62',
    hair: '#241B17',
    accessory: 'cap',
  },
  {
    id: 'naira',
    name: 'Naira',
    tagline: 'Teliti & ramah',
    bg: '#FDF2D6',
    shirt: '#1D5B79',
    skin: '#DFAC85',
    hair: '#32251E',
    accessory: 'glasses',
  },
  {
    id: 'tama',
    name: 'Tama',
    tagline: 'Penggerak tim',
    bg: '#E6EFF6',
    shirt: '#7C4D2B',
    skin: '#B57A54',
    hair: '#1F1815',
    accessory: 'scarf',
  },
];

export const AvatarIcon: React.FC<{
  avatarId: AvatarId;
  size?: number;
}> = ({ avatarId, size = 56 }) => {
  const cfg = AVATAR_LIST.find((a) => a.id === avatarId) ?? AVATAR_LIST[0];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      role="img"
      aria-label={`Avatar ${cfg.name}`}
      className="rounded-full shrink-0"
    >
      <circle cx="40" cy="40" r="39" fill={cfg.bg} stroke="#D9C8B0" strokeWidth="2" />
      {/* Bahu / baju seragam petualang */}
      <path d="M16 74 C18 55, 62 55, 64 74 Z" fill={cfg.shirt} />
      {/* Leher */}
      <rect x="34" y="45" width="12" height="11" rx="4" fill={cfg.skin} />
      {/* Rambut belakang */}
      {cfg.id === 'elok' && (
        <path d="M22 36 C22 18, 58 18, 58 36 L60 52 L20 52 Z" fill={cfg.hair} />
      )}
      {cfg.id === 'naira' && (
        <path d="M21 36 C21 15, 59 15, 59 36 L61 54 L19 54 Z" fill="#FFFDF8" />
      )}
      {/* Kepala */}
      <circle cx="40" cy="34" r="16" fill={cfg.skin} />
      {/* Rambut depan */}
      {cfg.id !== 'naira' && (
        <path
          d="M24 31 C24 19, 56 19, 56 31 C52 24, 28 24, 24 31 Z"
          fill={cfg.hair}
        />
      )}
      {cfg.id === 'naira' && (
        <path
          d="M23 33 C23 18, 57 18, 57 33 C52 22, 28 22, 23 33 Z"
          fill="#E0A526"
          opacity="0.28"
        />
      )}
      {/* Aksesori ramah */}
      {cfg.accessory === 'headband' && (
        <path d="M24 26 Q40 20 56 26" stroke="#E0A526" strokeWidth="3.5" fill="none" />
      )}
      {cfg.accessory === 'cap' && (
        <g>
          <path d="M23 25 C24 14, 56 14, 57 25 Z" fill="#E0A526" />
          <path d="M23 25 L62 26" stroke="#B5382C" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {cfg.accessory === 'scarf' && (
        <path d="M27 56 Q40 64 53 56" stroke="#E0A526" strokeWidth="5" fill="none" strokeLinecap="round" />
      )}
      {/* Mata & senyum */}
      <circle cx="34" cy="35" r="2" fill="#2A1C15" />
      <circle cx="46" cy="35" r="2" fill="#2A1C15" />
      {cfg.accessory === 'glasses' && (
        <g stroke="#3B2A20" strokeWidth="1.6" fill="none">
          <circle cx="34" cy="35" r="4.8" />
          <circle cx="46" cy="35" r="4.8" />
          <line x1="38.8" y1="35" x2="41.2" y2="35" />
        </g>
      )}
      <path
        d="M35 42 Q40 46 45 42"
        stroke="#3B2A20"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
};

/**
 * Ilustrasi potret NPC untuk layar misi (kartun datar santun).
 */
export const NpcPortrait: React.FC<{ npcName: string; size?: number }> = ({
  npcName,
  size = 64,
}) => {
  const key = npcName.toLowerCase();
  let shirt = '#2F7D4F';
  let bg = '#EEF8F2';
  let accent = '#E0A526';
  let isWoman = false;
  let hasGlasses = false;
  let hasPeciOrHat = false;

  if (key.includes('bima')) {
    shirt = '#7C4D2B';
    bg = '#FEF9E7';
    hasPeciOrHat = true;
  } else if (key.includes('laras')) {
    shirt = '#FFFDF8';
    bg = '#FDF2F0';
    accent = '#B5382C';
    isWoman = true;
    hasGlasses = true;
  } else if (key.includes('salma') || key.includes('dewi') || key.includes('wati')) {
    shirt = '#1D5B79';
    bg = '#EFF6FA';
    isWoman = true;
  } else if (key.includes('jalung')) {
    shirt = '#3B2A20';
    bg = '#EFF6FA';
    accent = '#E0A526';
  } else if (key.includes('penjaga')) {
    shirt = '#B5382C';
    bg = '#FEF9E7';
    accent = '#E0A526';
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      role="img"
      aria-label={`Tokoh ${npcName}`}
      className="rounded-2xl shrink-0"
    >
      <rect x="1" y="1" width="78" height="78" rx="16" fill={bg} stroke="#E2D3BC" strokeWidth="2" />
      <path d="M16 78 C18 57, 62 57, 64 78 Z" fill={shirt} />
      <rect x="34" y="45" width="12" height="12" rx="4" fill="#CE946B" />
      {isWoman && (
        <path d="M21 37 C21 17, 59 17, 59 37 L61 54 L19 54 Z" fill="#2A1F1A" />
      )}
      <circle cx="40" cy="35" r="15.5" fill="#CE946B" />
      {!isWoman && (
        <path d="M24 31 C25 19, 55 19, 56 31 C50 24, 30 24, 24 31 Z" fill="#2A1F1A" />
      )}
      {hasPeciOrHat && (
        <path d="M25 26 C26 16, 54 16, 55 26 Z" fill="#3B2A20" />
      )}
      {key.includes('laras') && (
        <path d="M30 57 L40 67 L50 57" stroke={accent} strokeWidth="2.5" fill="none" />
      )}
      {key.includes('penjaga') && (
        <polygon points="40,56 44,63 36,63" fill={accent} />
      )}
      <circle cx="34" cy="35" r="2" fill="#2A1C15" />
      <circle cx="46" cy="35" r="2" fill="#2A1C15" />
      {hasGlasses && (
        <g stroke="#3B2A20" strokeWidth="1.5" fill="none">
          <rect x="29" y="31" width="9" height="7" rx="2" />
          <rect x="42" y="31" width="9" height="7" rx="2" />
          <line x1="38" y1="34.5" x2="42" y2="34.5" />
        </g>
      )}
      <path d="M35 42 Q40 46 45 42" stroke="#3B2A20" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
};

/**
 * Latar belakang ilustrasi SVG datar sesuai wilayah misi.
 */
export const RegionBackdrop: React.FC<{ missionId: string }> = ({ missionId }) => {
  const palette: Record<string, { sky: string; hill1: string; hill2: string; accent: string }> = {
    'sila-1': { sky: '#FEF3C7', hill1: '#C58940', hill2: '#8B5E34', accent: '#E0A526' },
    'sila-2': { sky: '#FDE8E4', hill1: '#709775', hill2: '#415D43', accent: '#B5382C' },
    'sila-3': { sky: '#E0F2FE', hill1: '#2F7D4F', hill2: '#1D5B79', accent: '#E0A526' },
    'sila-4': { sky: '#E8F3F8', hill1: '#3B7A57', hill2: '#235347', accent: '#1D5B79' },
    'sila-5': { sky: '#F9ECE2', hill1: '#A47148', hill2: '#6F4E37', accent: '#2F7D4F' },
    'gerbang-garuda': { sky: '#FEF3C7', hill1: '#B5382C', hill2: '#7F231B', accent: '#E0A526' },
  };
  const p = palette[missionId] ?? palette['sila-1'];

  return (
    <svg
      viewBox="0 0 600 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="w-full h-24 sm:h-28 rounded-xl border border-[#E7D8BF]"
    >
      <rect width="600" height="130" fill={p.sky} />
      <circle cx="515" cy="34" r="18" fill={p.accent} opacity="0.7" />
      <path d="M0 95 Q120 45 260 88 T600 78 L600 130 L0 130 Z" fill={p.hill1} opacity="0.45" />
      <path d="M0 105 Q180 65 360 102 T600 94 L600 130 L0 130 Z" fill={p.hill2} opacity="0.65" />

      {/* Siluet ikon bangunan khas ramah anak */}
      {missionId === 'gerbang-garuda' ? (
        <g transform="translate(275, 22)" fill="#FFFDF8" stroke="#3B2A20" strokeWidth="1.5">
          <rect x="18" y="68" width="14" height="22" />
          <polygon points="21,68 29,68 26,20 24,20" />
          <circle cx="25" cy="14" r="5" fill="#E0A526" />
        </g>
      ) : (
        <g transform="translate(46, 56)" fill="#FFFDF8" stroke="#3B2A20" strokeWidth="1.4">
          <rect x="10" y="24" width="44" height="28" rx="3" />
          <polygon points="4,26 32,8 60,26" fill={p.accent} />
          <rect x="27" y="34" width="10" height="18" rx="1" fill="#7C4D2B" />
        </g>
      )}
    </svg>
  );
};

/**
 * Peta Nusantara stilisasi (SVG sederhana, bukan peta presisi) dengan posisi
 * Sumatera (barat laut), Jawa (selatan-tengah), Kalimantan (tengah),
 * Maluku (timur), Nusa Tenggara (tenggara), dan titik Jakarta (Monas).
 */
export const NusantaraMapSvg: React.FC<{
  missions: RegionMission[];
  completedMissions: string[];
  unlockedSilaLimit: number;
  finalUnlocked: boolean;
  finalDone: boolean;
  onSelectMission: (mission: RegionMission) => void;
  onSelectLocked: (mission: RegionMission) => void;
  onSelectFinal: () => void;
}> = ({
  missions,
  completedMissions,
  unlockedSilaLimit,
  finalUnlocked,
  finalDone,
  onSelectMission,
  onSelectLocked,
  onSelectFinal,
}) => {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#DFCEB2] bg-[#DCEEF5] shadow-sm">
      <svg
        viewBox="0 0 720 330"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Peta Petualangan Nusantara dengan lima wilayah sila dan titik Monas Jakarta"
      >
        {/* Latar laut Nusantara yang lembut */}
        <rect width="720" height="330" fill="#D5ECF4" />
        <g stroke="#B8DCE8" strokeWidth="1.5" opacity="0.7" fill="none">
          <path d="M30 65 Q65 57 100 65" />
          <path d="M560 55 Q595 47 630 55" />
          <path d="M90 295 Q130 287 170 295" />
          <path d="M460 305 Q505 297 550 305" />
        </g>

        {/* Siluet pulau-pulau utama Nusantara (stilisasi kartun datar) */}
        {/* Sumatera (barat laut) */}
        <path
          d="M45 62 C68 55, 108 82, 145 125 C172 156, 185 190, 174 208 C160 218, 128 192, 96 154 C68 122, 36 86, 45 62 Z"
          fill="#A7C98F"
          stroke="#5A7D49"
          strokeWidth="2"
        />
        {/* Jawa (selatan-tengah) */}
        <path
          d="M188 232 C222 224, 278 228, 326 240 C342 246, 344 260, 322 263 C275 262, 224 256, 186 247 C178 242, 180 235, 188 232 Z"
          fill="#B6D49A"
          stroke="#5A7D49"
          strokeWidth="2"
        />
        {/* Kalimantan (tengah) */}
        <path
          d="M254 88 C292 70, 348 76, 374 106 C388 125, 378 164, 346 184 C312 195, 268 186, 250 156 C242 132, 240 104, 254 88 Z"
          fill="#9EC486"
          stroke="#5A7D49"
          strokeWidth="2"
        />
        {/* Sulawesi (timur tengah) */}
        <path
          d="M412 104 C434 96, 466 106, 472 122 C454 130, 448 148, 462 168 C450 184, 428 186, 418 170 C412 152, 404 126, 412 104 Z"
          fill="#B0CF94"
          stroke="#5A7D49"
          strokeWidth="2"
        />
        {/* Maluku (kepulauan timur) */}
        <g fill="#9EC486" stroke="#5A7D49" strokeWidth="1.8">
          <ellipse cx="526" cy="148" rx="16" ry="22" />
          <ellipse cx="556" cy="176" rx="22" ry="14" />
          <ellipse cx="534" cy="204" rx="14" ry="10" />
        </g>
        {/* Nusa Tenggara (tenggara) */}
        <g fill="#B6D49A" stroke="#5A7D49" strokeWidth="1.8">
          <ellipse cx="364" cy="260" rx="18" ry="8" />
          <ellipse cx="408" cy="264" rx="20" ry="8" />
          <ellipse cx="454" cy="266" rx="22" ry="9" />
          <ellipse cx="496" cy="260" rx="16" ry="9" />
        </g>
        {/* Papua (ujung timur - konteks kepulauan) */}
        <path
          d="M598 146 C628 134, 676 146, 696 178 C700 206, 678 228, 646 218 C624 206, 604 184, 598 146 Z"
          fill="#A7C98F"
          stroke="#5A7D49"
          strokeWidth="2"
        />

        {/* Garis rute petualangan halus */}
        <path
          d="M215 230 L265 245 L118 128 L545 175 L315 132 L425 268"
          fill="none"
          stroke="#B5382C"
          strokeWidth="2"
          strokeDasharray="6 5"
          opacity="0.55"
        />

        {/* Titik Awal & Misi Pamungkas: Jakarta (Monas) */}
        <g
          transform="translate(206, 224)"
          onClick={finalUnlocked ? onSelectFinal : undefined}
          style={{ cursor: finalUnlocked ? 'pointer' : 'default' }}
          role="button"
          tabIndex={finalUnlocked ? 0 : -1}
          aria-label={
            finalUnlocked
              ? 'Buka Misi Pamungkas Gerbang Garuda di Jakarta'
              : 'Titik awal Jakarta (Monas)'
          }
          onKeyDown={(e) => {
            if (finalUnlocked && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onSelectFinal();
            }
          }}
        >
          <circle
            cx="0"
            cy="0"
            r={finalUnlocked ? 19 : 14}
            fill={finalDone ? '#2F7D4F' : finalUnlocked ? '#E0A526' : '#FFFDF8'}
            stroke="#B5382C"
            strokeWidth="2.5"
          />
          <text x="0" y="2" textAnchor="middle" dominantBaseline="middle" fontSize="13">
            {finalDone ? '🏅' : finalUnlocked ? '🏛️' : '📍'}
          </text>
          <rect x="-34" y="18" width="68" height="17" rx="5" fill="#3B2A20" opacity="0.88" />
          <text
            x="0"
            y="29"
            textAnchor="middle"
            fill="#FFFDF8"
            fontSize="9.5"
            fontWeight="700"
          >
            {finalUnlocked ? 'Gerbang Garuda' : 'Jakarta'}
          </text>
        </g>

        {/* Lima Wilayah Misi Sila 1 - 5 */}
        {missions.map((m) => {
          const isCompleted = completedMissions.includes(m.id);
          const isUnlocked = m.sila <= unlockedSilaLimit;

          return (
            <g
              key={m.id}
              transform={`translate(${m.mapPos.x}, ${m.mapPos.y})`}
              onClick={() => (isUnlocked ? onSelectMission(m) : onSelectLocked(m))}
              role="button"
              tabIndex={0}
              aria-label={`Wilayah ${m.regionName}, Sila ${m.sila}: ${m.title}. ${
                isCompleted ? 'Selesai' : isUnlocked ? 'Terbuka' : 'Terkunci'
              }`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isUnlocked) onSelectMission(m);
                  else onSelectLocked(m);
                }
              }}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx="0"
                cy="0"
                r="22"
                fill={
                  isCompleted
                    ? '#2F7D4F'
                    : isUnlocked
                    ? m.themeColor
                    : '#9CA3AF'
                }
                stroke="#FFFDF8"
                strokeWidth="3"
              />
              <text
                x="0"
                y="-1"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="16"
                opacity={isUnlocked ? 1 : 0.75}
              >
                {isUnlocked ? m.silaSymbol : '🔒'}
              </text>
              {/* Label wilayah & nomor sila */}
              <rect
                x="-46"
                y="23"
                width="92"
                height="20"
                rx="6"
                fill={isUnlocked ? '#FFFDF8' : '#E5E7EB'}
                stroke={isUnlocked ? m.themeColor : '#9CA3AF'}
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="36"
                textAnchor="middle"
                fill={isUnlocked ? '#3B2A20' : '#4B5563'}
                fontSize="10.5"
                fontWeight="700"
              >
                {isCompleted ? `✓ ${m.regionName}` : `Sila ${m.sila} · ${m.regionName}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
