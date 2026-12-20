import HandSign from './HandSign';

const POSES = {
  idle: { leftClass: 'sign-idle-l', rightClass: 'sign-idle-r', headClass: '', brow: 'neutral', badge: 'Pronto para sinalizar' },
  hello: { leftClass: 'sign-hello-l', rightClass: 'sign-hello-r', headClass: 'avatar-head-nod', brow: 'neutral', badge: 'Acenar cumprimentando' },
  howareyou: { leftClass: 'sign-howareyou-l', rightClass: 'sign-howareyou-r', headClass: 'avatar-head-question', brow: 'question', badge: 'Como você está? (expressão interrogativa)' },
  good: { leftClass: 'sign-good-l', rightClass: 'sign-good-r', headClass: 'avatar-head-nod', brow: 'neutral', badge: 'Tudo bem / Bom' },
  yes: { leftClass: 'sign-yes-l', rightClass: 'sign-yes-r', headClass: 'avatar-head-nod', brow: 'neutral', badge: 'Afirmar (aceno + mão)' },
  no: { leftClass: 'sign-no-l', rightClass: 'sign-no-r', headClass: 'avatar-head-shake', brow: 'neutral', badge: 'Negar com a mão' },
  please: { leftClass: 'sign-please-l', rightClass: 'sign-please-r', headClass: '', brow: 'neutral', badge: 'Mão no peito (por favor)' },
  help: { leftClass: 'sign-help-l', rightClass: 'sign-help-r', headClass: '', brow: 'question', badge: 'Apoiar uma mão na outra e subir' },
  doctor: { leftClass: 'sign-doctor-l', rightClass: 'sign-doctor-r', headClass: '', brow: 'neutral', badge: 'Tocar no pulso (médico)' },
  allergy: { leftClass: 'sign-allergy-l', rightClass: 'sign-allergy-r', headClass: 'avatar-head-shake', brow: 'question', badge: 'Coçar o antebraço (alergia)' },
  pain: { leftClass: 'sign-pain-l', rightClass: 'sign-pain-r', headClass: 'avatar-head-shake', brow: 'question', badge: 'Indicar região de dor' },
  water: { leftClass: 'sign-water-l', rightClass: 'sign-water-r', headClass: '', brow: 'neutral', badge: 'Levar a mão ao queixo (água)' },
  bathroom: { leftClass: 'sign-bathroom-l', rightClass: 'sign-bathroom-r', headClass: 'avatar-head-question', brow: 'question', badge: 'Abanar a mão lateralmente (banheiro)' },
  repeat: { leftClass: 'sign-repeat-l', rightClass: 'sign-repeat-r', headClass: '', brow: 'neutral', badge: 'Movimento circular (repetir)' },
  thankyou: { leftClass: 'sign-thankyou-l', rightClass: 'sign-thankyou-r', headClass: 'avatar-head-nod', brow: 'neutral', badge: 'Mão dos lábios p/ frente (obrigado)' },
  howmuch: { leftClass: 'sign-howmuch-l', rightClass: 'sign-howmuch-r', headClass: 'avatar-head-question', brow: 'question', badge: 'Pergunta de valor / preço' },
  lost: { leftClass: 'sign-lost-l', rightClass: 'sign-lost-r', headClass: 'avatar-head-question', brow: 'question', badge: 'Mãos abertas / dúvida' },
};

export default function SignAvatar({ signId = 'idle', letter = null, size = 'md' }) {
  if (letter) {
    return <HandSign letter={letter} size={size} />;
  }

  const pose = POSES[signId] || POSES.idle;
  const dimension = size === 'lg' ? 'h-56 w-56' : 'h-32 w-32';
  const isQuestion = pose.brow === 'question';

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-white via-cyan-50/60 to-pink-50/60 p-3 transition-colors dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
      <svg
        viewBox="0 0 200 190"
        className={`${dimension} select-none`}
        role="img"
        aria-label={`Bonequinho sinalizando: ${pose.badge}`}
      >
        <defs>
          <linearGradient id="avatarShirt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>

        <circle
          cx="100"
          cy="96"
          r="78"
          fill="#0f172a"
          fillOpacity="0.08"
          className="dark:fill-slate-800 dark:fill-opacity-90"
        />
        <circle
          cx="100"
          cy="96"
          r="74"
          fill="none"
          stroke="#06b6d4"
          strokeOpacity="0.45"
          strokeWidth="2"
        />

        <g className="avatar-body">
          {/* Braço esquerdo */}
          <g className={`arm-left ${pose.leftClass}`}>
            <rect
              x="54"
              y="98"
              width="16"
              height="48"
              rx="8"
              fill="#0891b2"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <circle cx="62" cy="148" r="9.5" fill="#f1c27d" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="55" cy="144" rx="4" ry="6" fill="#f1c27d" stroke="#0f172a" strokeWidth="1.5" />
          </g>

          {/* Braço direito */}
          <g className={`arm-right ${pose.rightClass}`}>
            <rect
              x="130"
              y="98"
              width="16"
              height="48"
              rx="8"
              fill="#db2777"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <circle cx="138" cy="148" r="9.5" fill="#f1c27d" stroke="#0f172a" strokeWidth="2" />
            <ellipse cx="145" cy="144" rx="4" ry="6" fill="#f1c27d" stroke="#0f172a" strokeWidth="1.5" />
          </g>

          {/* Tronco com degradê ciano → rosa */}
          <path
            d="M66 106 C66 94, 78 88, 100 88 C122 88, 134 94, 134 106 L130 154 C130 162, 122 166, 100 166 C78 166, 70 162, 70 154 Z"
            fill="url(#avatarShirt)"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
          <path d="M84 88 Q100 102 116 88" fill="#0f172a" fillOpacity="0.22" />

          {/* Pescoço */}
          <rect
            x="90"
            y="72"
            width="20"
            height="20"
            rx="7"
            fill="#e0ae68"
            stroke="#0f172a"
            strokeWidth="2"
          />

          {/* Cabeça */}
          <g className={pose.headClass}>
            <circle cx="71" cy="52" r="6" fill="#e0ae68" stroke="#0f172a" strokeWidth="2" />
            <circle cx="129" cy="52" r="6" fill="#e0ae68" stroke="#0f172a" strokeWidth="2" />
            <circle cx="100" cy="50" r="28" fill="#f1c27d" stroke="#0f172a" strokeWidth="2.5" />
            <path
              d="M72 46 C72 20, 128 20, 128 46 C122 36, 110 32, 100 32 C88 32, 78 36, 72 46 Z"
              fill="#1e293b"
            />
            {/* Sobrancelhas (franzidas em sinais interrogativos) */}
            {isQuestion ? (
              <>
                <line x1="84" y1="42" x2="95" y2="45" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="116" y1="42" x2="105" y2="45" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="85" y1="43" x2="95" y2="42" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
                <line x1="105" y1="42" x2="115" y2="43" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
            <circle className="avatar-eye" cx="90" cy="51" r="3.2" fill="#0f172a" />
            <circle className="avatar-eye" cx="110" cy="51" r="3.2" fill="#0f172a" />
            <circle cx="82" cy="59" r="3.5" fill="#fb7185" opacity="0.35" />
            <circle cx="118" cy="59" r="3.5" fill="#fb7185" opacity="0.35" />
            <path
              d={isQuestion ? 'M92 63 Q100 61 108 63' : 'M90 61 Q100 69 110 61'}
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>

      <span className="mt-1 rounded-full bg-cyan-500/15 px-3 py-1 text-center text-[11px] font-bold text-cyan-700 dark:bg-pink-500/15 dark:text-pink-300">
        {pose.badge}
      </span>
    </div>
  );
}