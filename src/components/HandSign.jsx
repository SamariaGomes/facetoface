import { useState, useEffect } from 'react';

const LETTER_HINTS = {
  A: 'Punho fechado, polegar apoiado ao lado',
  B: '4 dedos estendidos juntos, polegar na palma',
  C: 'Mão aberta e curvada formando um "C"',
  D: 'Indicador para cima, demais formando círculo',
  E: 'Dedos dobrados sobre o polegar curvado',
  F: 'Indicador e polegar unidos, 3 dedos levantados',
  G: 'Indicador e polegar apontando para o lado',
  H: 'Indicador e médio estendidos juntos para o lado',
  I: 'Apenas o dedo mínimo levantado',
  J: 'Mínimo levantado desenhando um "J"',
  K: 'Indicador e médio abertos com polegar no meio',
  L: 'Polegar e indicador formando um "L"',
  M: '3 dedos dobrados sobre o polegar',
  N: '2 dedos dobrados sobre o polegar',
  O: 'Todos os dedos curvados unindo as pontas em "O"',
  P: 'Indicador e médio para baixo com polegar no meio',
  Q: 'Indicador e polegar apontando para baixo',
  R: 'Indicador e médio cruzados',
  S: 'Punho fechado com o polegar na frente',
  T: 'Polegar encaixado entre o indicador e o médio',
  U: 'Indicador e médio estendidos e unidos',
  V: 'Indicador e médio estendidos e abertos em "V"',
  W: 'Indicador, médio e anelar abertos em "W"',
  X: 'Indicador dobrado em formato de gancho',
  Y: 'Polegar e mínimo estendidos',
  Z: 'Indicador desenhando um "Z" no ar',
};

const LINE = '#4a2e1b';

function OrganicFinger({ x, baseY, len, w = 16, rot = 0, delay = '0s' }) {
  const half = w / 2;
  const tipW = half * 0.78;
  const cx = x + half;
  const topY = baseY - len;

  // Contorno afinado na ponta e suave nas laterais (sem aspecto de bloco)
  const d = `
    M ${cx - half} ${baseY + 8}
    C ${cx - half - 0.5} ${baseY - len * 0.35}, ${cx - tipW - 0.5} ${topY + len * 0.25}, ${cx - tipW} ${topY + tipW}
    A ${tipW} ${tipW} 0 0 1 ${cx + tipW} ${topY + tipW}
    C ${cx + tipW + 0.5} ${topY + len * 0.25}, ${cx + half + 0.5} ${baseY - len * 0.35}, ${cx + half} ${baseY + 8}
    Z
  `;

  return (
    <g
      style={{
        transformOrigin: `${cx}px ${baseY}px`,
        transform: `rotate(${rot}deg)`,
        animation: `fingerFlex 2.4s ease-in-out ${delay} infinite`,
      }}
    >
      <path d={d} fill="url(#skinFinger)" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Unha suave */}
      <path
        d={`M ${cx - tipW * 0.58} ${topY + tipW * 0.65} Q ${cx} ${topY + tipW * 0.25} ${cx + tipW * 0.58} ${topY + tipW * 0.65} Q ${cx} ${topY + tipW * 1.35} ${cx - tipW * 0.58} ${topY + tipW * 0.65} Z`}
        fill="url(#nailGrad)"
        opacity="0.7"
      />
      {/* Dobras naturais das articulações */}
      <path
        d={`M ${cx - tipW * 0.65} ${topY + len * 0.36} Q ${cx} ${topY + len * 0.33} ${cx + tipW * 0.65} ${topY + len * 0.36}`}
        fill="none"
        stroke="#b87a4b"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d={`M ${cx - half * 0.65} ${topY + len * 0.68} Q ${cx} ${topY + len * 0.64} ${cx + half * 0.65} ${topY + len * 0.68}`}
        fill="none"
        stroke="#b87a4b"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
}

function FoldedFinger({ x, y, w = 17, h = 29 }) {
  const r = w / 2;
  return (
    <g filter="url(#softShadow)">
      <path
        d={`M ${x} ${y + r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} L ${x + w - 1} ${y + h - r} A ${r - 1} ${r - 1} 0 0 1 ${x + 1} ${y + h - r} Z`}
        fill="url(#skinFold)"
        stroke={LINE}
        strokeWidth="1.5"
      />
      {/* Brilho suave no nó do dedo */}
      <ellipse cx={x + r} cy={y + h * 0.28} rx={r * 0.55} ry={h * 0.16} fill="#ffe4c4" opacity="0.4" />
      <path
        d={`M ${x + 4} ${y + h * 0.62} Q ${x + r} ${y + h * 0.56} ${x + w - 4} ${y + h * 0.62}`}
        fill="none"
        stroke="#8d552e"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}

function SoftThumb({ d, nail = null }) {
  return (
    <g filter="url(#softShadow)">
      <path d={d} fill="url(#skinPalm)" stroke={LINE} strokeWidth="1.6" strokeLinejoin="round" />
      {nail}
    </g>
  );
}

function BasePalm() {
  return (
    <g>
      {/* Manga / pulso suave */}
      <path
        d="M72 152 C72 152, 100 156, 128 152 L134 190 L66 190 Z"
        fill="url(#sleeveGrad)"
        stroke="#064e3b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Pulso de pele com transição */}
      <path
        d="M75 139 L125 139 L127 154 C112 157, 88 157, 73 154 Z"
        fill="url(#skinWrist)"
        stroke={LINE}
        strokeWidth="1.5"
      />
      {/* Palma orgânica com volume */}
      <path
        d="M61 114
           C59 98, 70 90, 96 90
           C122 90, 134 97, 135 113
           C136 130, 129 148, 114 152
           C102 155, 88 155, 78 151
           C63 146, 62 131, 61 114 Z"
        fill="url(#skinPalm)"
        stroke={LINE}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Volume da base do polegar (região tenar) */}
      <ellipse cx="78" cy="133" rx="14" ry="15" fill="#f7cea2" opacity="0.4" />
      {/* Linhas suaves da palma */}
      <path
        d="M72 126 Q98 117 124 127"
        fill="none"
        stroke="#b87a4b"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M84 143 C76 136, 75 125, 81 115"
        fill="none"
        stroke="#b87a4b"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}

function HandSVG({ char }) {
  if (char === 'C') {
    return (
      <g filter="url(#softShadow)">
        <path d="M58 148 L96 164 L84 192 L44 176 Z" fill="url(#sleeveGrad)" stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
        <path
          d="M62 146
             C40 120, 44 66, 86 46
             C116 32, 148 44, 157 66
             C161 76, 145 84, 136 73
             C128 60, 108 56, 93 67
             C69 83, 68 118, 92 132
             C110 142, 130 138, 140 125
             C148 115, 162 126, 154 138
             C138 160, 90 166, 62 146 Z"
          fill="url(#skinPalm)"
          stroke={LINE}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M98 48 L106 66 M118 44 L124 62 M136 48 L138 66" stroke="#b87a4b" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  }

  if (char === 'O') {
    return (
      <g filter="url(#softShadow)">
        <path d="M68 148 L120 148 L124 190 L64 190 Z" fill="url(#sleeveGrad)" stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
        <path
          d="M66 138 C46 112, 54 62, 92 46 C125 32, 156 58, 149 97 C144 129, 118 152, 86 150 Z"
          fill="url(#skinPalm)"
          stroke={LINE}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <ellipse cx="105" cy="96" rx="21" ry="25" fill="#0f172a" stroke={LINE} strokeWidth="1.8" />
        <path d="M104 46 L104 71 M124 52 L116 74 M138 68 L124 84" stroke="#b87a4b" strokeWidth="1.4" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  }

  if (char === 'G' || char === 'H') {
    return (
      <g filter="url(#softShadow)">
        <path d="M14 96 L48 92 L48 140 L14 144 Z" fill="url(#sleeveGrad)" stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
        <path
          d="M44 92 C44 80, 62 76, 98 76 C112 76, 118 88, 118 106 C118 128, 108 138, 86 140 L44 138 Z"
          fill="url(#skinPalm)"
          stroke={LINE}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect x="76" y="114" width="38" height="22" rx="11" fill="url(#skinFold)" stroke={LINE} strokeWidth="1.5" />
        <g transform="rotate(90 138 85)">
          <OrganicFinger x={130} baseY={118} len={66} w={16} />
        </g>
        {char === 'H' && (
          <g transform="rotate(90 136 103)">
            <OrganicFinger x={128} baseY={136} len={62} w={15} delay="0.15s" />
          </g>
        )}
        {char === 'G' && (
          <rect x="98" y="109" width="48" height="15" rx="7.5" fill="url(#skinFinger)" stroke={LINE} strokeWidth="1.5" />
        )}
      </g>
    );
  }

  if (char === 'P' || char === 'Q') {
    return (
      <g filter="url(#softShadow)">
        <path d="M22 44 L56 26 L74 62 L40 80 Z" fill="url(#sleeveGrad)" stroke="#064e3b" strokeWidth="1.8" strokeLinejoin="round" />
        <g transform="rotate(142 98 92)">
          <path
            d="M64 102 C64 88, 76 82, 102 82 C126 82, 134 90, 134 108 L130 144 L66 144 Z"
            fill="url(#skinPalm)"
            stroke={LINE}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <OrganicFinger x={66} baseY={90} len={60} w={16} />
          {char === 'P' && <OrganicFinger x={86} baseY={88} len={52} w={16} rot={6} delay="0.1s" />}
          <rect x="48" y="72" width="18" height="46" rx="9" transform="rotate(-26 57 98)" fill="url(#skinFinger)" stroke={LINE} strokeWidth="1.5" />
        </g>
      </g>
    );
  }

  if (char === 'X') {
    return (
      <g>
        <BasePalm />
        <FoldedFinger x={80} y={96} w={18} h={34} />
        <FoldedFinger x={99} y={98} w={17} h={32} />
        <FoldedFinger x={117} y={104} w={15} h={28} />
        <path
          d="M62 104 L62 66 C62 49, 86 48, 86 66 L86 78 C86 85, 73 85, 73 76 L73 66 C73 60, 72 60, 72 66 L72 104 Z"
          fill="url(#skinFinger)"
          stroke={LINE}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <SoftThumb
          d="M68 118 C68 109, 76 105, 110 100 C118 99, 122 109, 114 114 C96 122, 74 128, 68 118 Z"
        />
      </g>
    );
  }

  const cfg = {
    A: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'side' },
    B: { ext: ['i', 'm', 'r', 'p'], fold: [], thumb: 'across' },
    D: { ext: ['i'], fold: ['m', 'r', 'p'], thumb: 'circle' },
    E: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'underE' },
    F: { ext: ['m', 'r', 'p'], fold: [], thumb: 'ok' },
    I: { ext: ['p'], fold: ['i', 'm', 'r'], thumb: 'front' },
    J: { ext: ['p'], fold: ['i', 'm', 'r'], thumb: 'front', arc: 'J' },
    K: { ext: ['i', 'm'], fold: ['r', 'p'], thumb: 'between', spread: true },
    L: { ext: ['i'], fold: ['m', 'r', 'p'], thumb: 'out' },
    M: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'underM' },
    N: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'underN' },
    R: { ext: ['i', 'm'], fold: ['r', 'p'], thumb: 'front', crossed: true },
    S: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'front' },
    T: { ext: [], fold: ['i', 'm', 'r', 'p'], thumb: 'betweenT' },
    U: { ext: ['i', 'm'], fold: ['r', 'p'], thumb: 'front' },
    V: { ext: ['i', 'm'], fold: ['r', 'p'], thumb: 'front', spread: true },
    W: { ext: ['i', 'm', 'r'], fold: ['p'], thumb: 'front', spread: true },
    Y: { ext: ['p'], fold: ['i', 'm', 'r'], thumb: 'out' },
    Z: { ext: ['i'], fold: ['m', 'r', 'p'], thumb: 'front', arc: 'Z' },
  }[char] || { ext: ['i', 'm', 'r', 'p'], fold: [], thumb: 'across' };

  const renderThumb = () => {
    switch (cfg.thumb) {
      case 'side':
        return (
          <SoftThumb
            d="M46 132 C44 106, 48 86, 56 84 C64 82, 68 96, 65 130 Z"
            nail={<ellipse cx="55" cy="91" rx="4.5" ry="3.5" fill="url(#nailGrad)" opacity="0.7" />}
          />
        );
      case 'out':
        return (
          <SoftThumb
            d="M66 134 C46 122, 24 114, 22 104 C20 96, 32 94, 46 102 C56 108, 66 116, 72 124 Z"
            nail={<ellipse cx="29" cy="103" rx="4.5" ry="3.5" transform="rotate(-24 29 103)" fill="url(#nailGrad)" opacity="0.7" />}
          />
        );
      case 'across':
        return (
          <SoftThumb d="M64 126 C64 116, 82 110, 112 104 C120 102, 123 114, 114 118 C92 126, 70 134, 64 126 Z" />
        );
      case 'underE':
        return (
          <SoftThumb d="M64 128 C64 118, 92 114, 116 116 C122 117, 122 128, 114 130 C92 132, 68 134, 64 128 Z" />
        );
      case 'underM':
        return (
          <g>
            <rect x="62" y="116" width="56" height="16" rx="8" fill="url(#skinFold)" stroke={LINE} strokeWidth="1.5" />
            <circle cx="110" cy="124" r="5.5" fill="url(#skinFinger)" stroke={LINE} strokeWidth="1.3" />
          </g>
        );
      case 'underN':
        return (
          <g>
            <rect x="64" y="116" width="44" height="16" rx="8" fill="url(#skinFold)" stroke={LINE} strokeWidth="1.5" />
            <circle cx="98" cy="124" r="5.5" fill="url(#skinFinger)" stroke={LINE} strokeWidth="1.3" />
          </g>
        );
      case 'betweenT':
        return (
          <SoftThumb
            d="M73 120 C72 102, 74 88, 82 88 C90 88, 91 102, 90 120 Z"
            nail={<ellipse cx="82" cy="95" rx="4.2" ry="3.2" fill="url(#nailGrad)" opacity="0.7" />}
          />
        );
      case 'between':
        return (
          <SoftThumb
            d="M74 122 C73 98, 76 76, 84 76 C91 76, 92 98, 90 122 Z"
            nail={<ellipse cx="84" cy="83" rx="4.2" ry="3.2" fill="url(#nailGrad)" opacity="0.7" />}
          />
        );
      case 'circle':
        return (
          <SoftThumb d="M74 114 C74 104, 92 100, 114 101 C122 102, 122 114, 114 116 C96 118, 76 122, 74 114 Z" />
        );
      case 'ok':
        return (
          <g filter="url(#softShadow)">
            <circle cx="72" cy="96" r="14" fill="none" stroke="url(#skinPalm)" strokeWidth="11" />
            <circle cx="72" cy="96" r="19" fill="none" stroke={LINE} strokeWidth="1.6" />
            <circle cx="72" cy="96" r="8.5" fill="#0f172a" stroke={LINE} strokeWidth="1.6" />
          </g>
        );
      default:
        return (
          <SoftThumb d="M68 122 C66 112, 84 104, 116 98 C124 97, 126 109, 118 113 C94 120, 74 128, 68 122 Z" />
        );
    }
  };

  return (
    <g>
      {cfg.ext.includes('i') && (
        <OrganicFinger x={61} baseY={98} len={56} rot={cfg.spread ? -13 : cfg.crossed ? 11 : 0} delay="0s" />
      )}
      {cfg.ext.includes('m') && (
        <OrganicFinger x={80} baseY={95} len={63} rot={cfg.spread ? 4 : cfg.crossed ? -13 : 0} delay="0.1s" />
      )}
      {cfg.ext.includes('r') && (
        <OrganicFinger x={99} baseY={98} len={56} rot={cfg.spread ? 13 : 0} delay="0.2s" />
      )}
      {cfg.ext.includes('p') && (
        <OrganicFinger x={117} baseY={106} len={44} w={15} rot={cfg.spread ? 16 : 0} delay="0.3s" />
      )}

      <BasePalm />

      {(cfg.thumb === 'underM' || cfg.thumb === 'underN') && renderThumb()}

      {cfg.fold.includes('i') && (
        <FoldedFinger x={61} y={cfg.thumb === 'underE' ? 88 : 94} w={18} h={cfg.thumb === 'underE' ? 28 : 34} />
      )}
      {cfg.fold.includes('m') && (
        <FoldedFinger x={80} y={cfg.thumb === 'underE' ? 86 : 92} w={18} h={cfg.thumb === 'underE' ? 28 : 36} />
      )}
      {cfg.fold.includes('r') && (
        <FoldedFinger x={99} y={cfg.thumb === 'underE' ? 88 : 94} w={17} h={cfg.thumb === 'underE' ? 28 : 34} />
      )}
      {cfg.fold.includes('p') && (
        <FoldedFinger x={116} y={98} w={15} h={28} />
      )}

      {cfg.thumb !== 'underM' && cfg.thumb !== 'underN' && renderThumb()}

      {cfg.arc === 'J' && (
        <path
          d="M148 74 Q152 114 128 118"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeDasharray="5 4"
          strokeLinecap="round"
        />
      )}
      {cfg.arc === 'Z' && (
        <path
          d="M44 36 L88 36 L48 68 L92 68"
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export default function HandSign({ letter = 'A', size = 'lg' }) {
  const char = (letter || 'A').toUpperCase().replace(/[^A-Z]/g, '') || 'A';
  const hint = LETTER_HINTS[char] || 'Configuração manual';
  const dimension = size === 'lg' ? 'h-56 w-56' : 'h-32 w-32';
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [char]);

  return (
    <div
      key={char}
      className="hand-stage flex flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-slate-950 p-3"
    >
      <div className={`relative flex items-center justify-center ${dimension}`}>
        <div className="absolute top-1 left-1 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-lg font-extrabold text-slate-950 shadow">
          {char}
        </div>

        {!imgFailed ? (
          <img
            src={`/alphabet/${char}.png`}
            alt={`Sinal da letra ${char}`}
            className="h-full w-full rounded-xl object-contain"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <svg
            viewBox="0 0 200 195"
            className="h-full w-full select-none"
            role="img"
            aria-label={`Mão fazendo a letra ${char}: ${hint}`}
          >
            <defs>
              <style>{`
                @keyframes fingerFlex {
                  0%, 100% { filter: brightness(1); }
                  50% { filter: brightness(1.04); transform: scaleY(0.98); }
                }
              `}</style>
              <radialGradient id="skinPalm" cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fde1c3" />
                <stop offset="58%" stopColor="#f0bd88" />
                <stop offset="100%" stopColor="#d4935b" />
              </radialGradient>
              <linearGradient id="skinFinger" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d89a64" />
                <stop offset="38%" stopColor="#f8d2a8" />
                <stop offset="72%" stopColor="#efb982" />
                <stop offset="100%" stopColor="#c98850" />
              </linearGradient>
              <linearGradient id="skinFold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f4c797" />
                <stop offset="55%" stopColor="#df9f66" />
                <stop offset="100%" stopColor="#b8763e" />
              </linearGradient>
              <linearGradient id="skinWrist" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#d4935b" />
                <stop offset="50%" stopColor="#f3c693" />
                <stop offset="100%" stopColor="#c98850" />
              </linearGradient>
              <linearGradient id="nailGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff7ef" />
                <stop offset="100%" stopColor="#f3cbb0" />
              </linearGradient>
              <linearGradient id="sleeveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
              <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#020617" floodOpacity="0.45" />
              </filter>
            </defs>

            <circle cx="100" cy="96" r="80" fill="#0f172a" />
            <circle
              cx="100"
              cy="96"
              r="76"
              fill="none"
              stroke="#10b981"
              strokeOpacity="0.3"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <HandSVG char={char} />
          </svg>
        )}
      </div>

      <span className="mt-1 rounded-full bg-emerald-500/15 px-3 py-1 text-center text-[11px] font-semibold text-emerald-300">
        Letra {char} • {hint}
      </span>
    </div>
  );
}