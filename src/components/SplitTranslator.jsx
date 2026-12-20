import { useState, useRef } from 'react';
import {
  Mic,
  MicOff,
  ArrowLeftRight,
  RotateCcw,
  Volume2,
  Send,
  Trash2,
  BookmarkPlus,
} from 'lucide-react';

const LANGUAGES = [
  { code: 'pt', speech: 'pt-BR', label: 'Português' },
  { code: 'en', speech: 'en-US', label: 'English' },
  { code: 'es', speech: 'es-ES', label: 'Español' },
  { code: 'fr', speech: 'fr-FR', label: 'Français' },
];

export default function SplitTranslator({ onSavePhrase }) {
  const [sourceLang, setSourceLang] = useState('pt');
  const [targetLang, setTargetLang] = useState('en');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  const getLang = (code) => LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];

  const translateText = async (text, from = sourceLang, to = targetLang) => {
    const clean = text.trim();
    if (!clean) {
      setTranslatedText('');
      return;
    }

    if (from === to) {
      setError('Selecione dois idiomas diferentes para traduzir.');
      return;
    }

    setIsTranslating(true);
    setError('');
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        clean
      )}&langpair=${from}|${to}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Falha na conexão com o tradutor.');
      const data = await res.json();
      const result = data?.responseData?.translatedText || '';
      setTranslatedText(result);
    } catch {
      setError('Não foi possível traduzir agora. Verifique a internet.');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSourceChange = (nextSource) => {
    if (nextSource === targetLang) {
      const prevSource = sourceLang;
      setSourceLang(nextSource);
      setTargetLang(prevSource);
      if (inputText.trim()) translateText(inputText, nextSource, prevSource);
      return;
    }
    setSourceLang(nextSource);
    if (inputText.trim()) translateText(inputText, nextSource, targetLang);
  };

  const handleTargetChange = (nextTarget) => {
    if (nextTarget === sourceLang) {
      const prevTarget = targetLang;
      setTargetLang(nextTarget);
      setSourceLang(prevTarget);
      if (inputText.trim()) translateText(inputText, prevTarget, nextTarget);
      return;
    }
    setTargetLang(nextTarget);
    if (inputText.trim()) translateText(inputText, sourceLang, nextTarget);
  };

  const handleSwapLanguages = () => {
    const nextSource = targetLang;
    const nextTarget = sourceLang;
    setSourceLang(nextSource);
    setTargetLang(nextTarget);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleSpeak = (text, langCode) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = getLang(langCode).speech;
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Seu navegador não suporta voz. Use o campo de texto abaixo.');
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    setError('');
    const recognition = new SpeechRecognition();
    recognition.lang = getLang(sourceLang).speech;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      translateText(transcript, sourceLang, targetLang);
    };

    recognition.onerror = () => {
      setError('Não consegui ouvir o microfone. Tente novamente ou digite.');
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const handleClear = () => {
    setInputText('');
    setTranslatedText('');
    setError('');
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  const handleSave = () => {
    if (!inputText.trim() || !translatedText.trim() || !onSavePhrase) return;
    onSavePhrase({
      source: inputText.trim(),
      translated: translatedText.trim(),
      pair: `${sourceLang.toUpperCase()} → ${targetLang.toUpperCase()}`,
    });
  };

  return (
    <div className="flex h-full flex-col gap-3 overflow-y-auto bg-slate-50 p-4 transition-colors dark:bg-slate-950">
      {/* Card de tradução (destino) */}
      <section
        className={`flex flex-1 flex-col justify-between rounded-3xl border border-cyan-100 bg-gradient-to-br from-white via-cyan-50/40 to-pink-50/40 p-5 shadow-sm transition-all duration-300 dark:border-cyan-500/20 dark:from-slate-900 dark:via-cyan-950/30 dark:to-pink-950/20 ${
          isFlipped ? 'rotate-180' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <select
            aria-label="Idioma de destino"
            value={targetLang}
            onChange={(e) => handleTargetChange(e.target.value)}
            className="rounded-xl border border-cyan-200 bg-white px-3.5 py-2 text-sm font-semibold text-cyan-800 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 dark:border-cyan-500/30 dark:bg-slate-800 dark:text-cyan-200"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => handleSpeak(translatedText, targetLang)}
            disabled={!translatedText}
            aria-label="Ouvir tradução"
            className="flex items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-cyan-600 disabled:opacity-40"
          >
            <Volume2 className="h-4 w-4" />
            Ouvir
          </button>
        </div>

        <div className="my-4 flex flex-1 items-center justify-center overflow-y-auto text-center">
          {isTranslating ? (
            <div className="flex items-center gap-2 text-base font-semibold text-cyan-600 dark:text-cyan-300">
              <span className="h-2.5 w-2.5 animate-ping rounded-full bg-pink-500" />
              Traduzindo...
            </div>
          ) : translatedText ? (
            <p className="text-3xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {translatedText}
            </p>
          ) : (
            <p className="text-base font-medium text-slate-400 dark:text-slate-500">
              A tradução aparecerá aqui em destaque
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              isFlipped
                ? 'border-pink-300 bg-pink-50 text-pink-600 dark:border-pink-500/40 dark:bg-pink-500/15 dark:text-pink-300'
                : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {isFlipped ? '180° Ativo' : 'Virar 180°'}
          </button>

          {onSavePhrase && (
            <button
              type="button"
              onClick={handleSave}
              disabled={!translatedText}
              className="flex items-center gap-1.5 rounded-xl border border-pink-200 bg-white px-3 py-1.5 text-xs font-semibold text-pink-600 transition hover:bg-pink-50 disabled:opacity-40 dark:border-pink-500/30 dark:bg-slate-800 dark:text-pink-300 dark:hover:bg-pink-500/15"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              Salvar
            </button>
          )}
        </div>
      </section>

      {/* Barra central */}
      <div className="flex items-center justify-between px-1">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <div className="mx-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwapLanguages}
            aria-label="Trocar idiomas"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-md transition hover:scale-105 active:scale-95"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleClear}
            aria-label="Limpar conversa"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-pink-300 hover:text-pink-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Card de entrada (origem) */}
      <section className="flex flex-1 flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <select
            aria-label="Seu idioma"
            value={sourceLang}
            onChange={(e) => handleSourceChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-800 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => handleSpeak(inputText, sourceLang)}
            disabled={!inputText}
            aria-label="Ouvir texto original"
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-cyan-300 hover:text-cyan-600 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <Volume2 className="h-4 w-4" />
            Ouvir
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            translateText(inputText);
          }}
          className="mt-3 flex flex-1 flex-col gap-3"
        >
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Digite ou toque no microfone para falar..."
            rows={3}
            className="w-full flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-950"
          />

          {error && (
            <p className="text-center text-xs font-semibold text-pink-600 dark:text-pink-400">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleListening}
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-sm transition ${
                isListening
                  ? 'animate-pulse bg-pink-500 hover:bg-pink-600'
                  : 'bg-cyan-500 hover:bg-cyan-600'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="h-5 w-5" /> Parar
                </>
              ) : (
                <>
                  <Mic className="h-5 w-5" /> Falar
                </>
              )}
            </button>

            <button
              type="submit"
              disabled={!inputText.trim() || isTranslating}
              className="flex items-center justify-center gap-2 rounded-2xl bg-pink-500 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-pink-600 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              Traduzir
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}