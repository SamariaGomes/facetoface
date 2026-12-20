import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Hand } from 'lucide-react';
import SignAvatar from './SignAvatar';

const PHRASE_MAP = [
  {
    match: ['como voce esta', 'como vc esta', 'como vai', 'tudo bem', 'how are you'],
    signId: 'howareyou',
    label: 'Como você está?',
  },
  { match: ['por favor', 'please'], signId: 'please', label: 'Por favor' },
  { match: ['quanto custa', 'how much'], signId: 'howmuch', label: 'Quanto custa?' },
  { match: ['casa de banho'], signId: 'bathroom', label: 'Banheiro' },
  {
    match: ['bom dia', 'boa tarde', 'boa noite', 'good morning'],
    signId: 'hello',
    label: 'Cumprimento',
  },
  { match: ['thank you'], signId: 'thankyou', label: 'Obrigado(a)' },
];

const KEYWORD_MAP = [
  { signId: 'hello', label: 'Olá / Hello', keywords: ['oi', 'ola', 'hello', 'hi'] },
  { signId: 'good', label: 'Bem / Bom', keywords: ['bem', 'bom', 'boa', 'otimo', 'good', 'fine'] },
  { signId: 'yes', label: 'Sim / Yes', keywords: ['sim', 'yes', 'claro'] },
  { signId: 'no', label: 'Não / No', keywords: ['nao', 'no'] },
  { signId: 'help', label: 'Ajuda / Help', keywords: ['ajuda', 'ajudar', 'socorro', 'help'] },
  { signId: 'doctor', label: 'Médico / Doctor', keywords: ['medico', 'doutor', 'hospital', 'doctor'] },
  { signId: 'allergy', label: 'Alergia / Allergy', keywords: ['alergia', 'alergico', 'allergy', 'allergic'] },
  { signId: 'pain', label: 'Dor / Pain', keywords: ['dor', 'doendo', 'doi', 'pain', 'hurt'] },
  { signId: 'water', label: 'Água / Water', keywords: ['agua', 'sede', 'beber', 'water', 'drink'] },
  { signId: 'bathroom', label: 'Banheiro / Bathroom', keywords: ['banheiro', 'wc', 'bathroom', 'toilet', 'restroom'] },
  { signId: 'repeat', label: 'Repetir / Repeat', keywords: ['repetir', 'repita', 'devagar', 'repeat', 'slowly'] },
  { signId: 'thankyou', label: 'Obrigado / Thank you', keywords: ['obrigado', 'obrigada', 'valeu', 'grato', 'thank', 'thanks'] },
  { signId: 'howmuch', label: 'Quanto custa', keywords: ['quanto', 'custa', 'preco', 'valor', 'cost', 'price'] },
  { signId: 'lost', label: 'Perdido / Lost', keywords: ['perdido', 'perdida', 'lost'] },
];

const QUICK_EXAMPLES = [
  'Oi, como vc esta?',
  'Preciso de ajuda e água',
  'Sim, obrigado!',
  'Estou com dor, chame um médico',
];

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSignSequence(phrase) {
  const normalized = normalizeText(phrase);
  if (!normalized) return [];

  const steps = [];
  const words = normalized.split(' ').filter(Boolean);
  let i = 0;

  while (i < words.length) {
    let matchedPhrase = null;
    for (const entry of PHRASE_MAP) {
      for (const candidate of entry.match) {
        const candidateWords = candidate.split(' ');
        const slice = words.slice(i, i + candidateWords.length).join(' ');
        if (slice === candidate) {
          matchedPhrase = { ...entry, token: candidate, length: candidateWords.length };
          break;
        }
      }
      if (matchedPhrase) break;
    }

    if (matchedPhrase) {
      steps.push({
        type: 'sign',
        signId: matchedPhrase.signId,
        token: matchedPhrase.token,
        label: matchedPhrase.label,
      });
      i += matchedPhrase.length;
      continue;
    }

    const word = words[i];
    const match = KEYWORD_MAP.find((item) => item.keywords.includes(word));
    if (match) {
      steps.push({
        type: 'sign',
        signId: match.signId,
        token: word,
        label: match.label,
      });
    } else {
      for (const letter of word) {
        if (/[a-z]/.test(letter)) {
          steps.push({
            type: 'spell',
            token: word,
            letter: letter.toUpperCase(),
            label: `Mão: Letra ${letter.toUpperCase()}`,
          });
        }
      }
    }
    i += 1;
  }

  return steps;
}

export default function SignPhraseTranslator() {
  const [phrase, setPhrase] = useState('Oi, como vc esta?');
  const [sequence, setSequence] = useState(() => buildSignSequence('Oi, como vc esta?'));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const debounceRef = useRef(null);

  const currentStep = sequence[currentIndex] || null;

  const handlePhraseChange = (value) => {
    setPhrase(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const steps = buildSignSequence(value);
      setSequence(steps);
      setCurrentIndex(0);
      setIsPlaying(steps.length > 0);
    }, 350);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying || sequence.length === 0) return;

    const delay = currentStep?.type === 'spell' ? 900 : 1900;
    const timer = setTimeout(() => {
      if (currentIndex < sequence.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, sequence.length, currentStep?.type]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold tracking-tight">Frase para Sinais</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Palavras viram gestos e letras viram a mão em tempo real
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto flex max-w-md flex-col items-center">
          <div className="w-full overflow-hidden rounded-3xl border border-cyan-100 shadow-sm dark:border-cyan-500/20">
            <SignAvatar
              signId={currentStep?.type === 'sign' ? currentStep.signId : 'idle'}
              letter={currentStep?.type === 'spell' ? currentStep.letter : null}
              size="lg"
            />
          </div>

          <div className="mt-3 w-full rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-900">
            {currentStep ? (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {currentStep.type === 'sign' ? 'Modo bonequinho' : 'Modo mão'} •{' '}
                  {currentIndex + 1}/{sequence.length}
                </p>
                <p className="mt-1 text-lg font-extrabold text-cyan-600 dark:text-cyan-300">
                  {currentStep.label}
                </p>
              </>
            ) : (
              <p className="text-sm text-slate-400">
                Comece a digitar uma letra ou frase abaixo.
              </p>
            )}
          </div>

          <div className="mt-3 flex w-full gap-2">
            <button
              type="button"
              onClick={() => {
                if (sequence.length === 0) return;
                if (currentIndex >= sequence.length - 1 && !isPlaying) {
                  setCurrentIndex(0);
                }
                setIsPlaying((prev) => !prev);
              }}
              disabled={sequence.length === 0}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-pink-500 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-40"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isPlaying ? 'Pausar' : 'Reproduzir'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={sequence.length === 0}
              aria-label="Reiniciar"
              className="flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:border-cyan-300 hover:text-cyan-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RotateCcw className="h-4 w-4" />
              Reiniciar
            </button>
          </div>

          <div className="mt-4 w-full">
            <textarea
              value={phrase}
              onChange={(e) => handlePhraseChange(e.target.value)}
              placeholder="Digite uma letra (ex.: A) ou frase (ex.: como vc esta?)..."
              rows={2}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-3.5 text-base font-medium text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          <div className="mt-3 w-full">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Hand className="h-3.5 w-3.5 text-pink-500" />
              Testar rápido:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => handlePhraseChange(ex)}
                  className="rounded-full border border-cyan-200 bg-white px-3 py-1.5 text-xs font-semibold text-cyan-700 transition hover:border-pink-300 hover:text-pink-600 dark:border-slate-700 dark:bg-slate-900 dark:text-cyan-300 dark:hover:border-pink-400"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {sequence.length > 0 && (
            <div className="mt-4 flex w-full flex-wrap gap-1.5 pb-4">
              {sequence.map((step, idx) => (
                <button
                  key={`${step.token}-${idx}`}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                    idx === currentIndex
                      ? 'bg-pink-500 text-white shadow-sm'
                      : step.type === 'sign'
                      ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-500/20 dark:text-cyan-300'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {step.type === 'sign' ? step.label.split(' / ')[0] : step.letter}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}