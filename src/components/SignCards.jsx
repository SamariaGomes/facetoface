import { useState } from 'react';
import { Volume2, Maximize2, X } from 'lucide-react';
import { SIGN_CATEGORIES, SIGN_CARDS } from '../data/signs';
import SignAvatar from './SignAvatar';

export default function SignCards() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCard, setActiveCard] = useState(null);

  const filteredCards =
    selectedCategory === 'all'
      ? SIGN_CARDS
      : SIGN_CARDS.filter((card) => card.category === selectedCategory);

  const speak = (text, lang) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="border-b border-slate-200 bg-white px-5 pt-3 pb-3 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-base font-bold tracking-tight">Sinais Rápidos</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Toque num cartão para ampliar o guia visual ou ouvir em voz alta
        </p>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {SIGN_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-cyan-500 to-pink-500 text-white shadow-sm'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {card.text_en}
                    </p>
                    <p className="text-sm font-semibold text-pink-600 dark:text-pink-400">
                      {card.text_pt}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveCard(card)}
                    aria-label="Ampliar cartão"
                    className="rounded-xl bg-slate-100 p-2 text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 overflow-hidden rounded-2xl">
                  {card.media_url ? (
                    <img
                      src={card.media_url}
                      alt={card.text_en}
                      className="h-36 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <SignAvatar signId={card.id} size="md" />
                  )}
                </div>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {card.sign_hint}
                </p>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => speak(card.text_en, 'en-US')}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-500 py-2 text-xs font-bold text-white hover:bg-cyan-600"
                >
                  <Volume2 className="h-4 w-4" /> EN
                </button>
                <button
                  type="button"
                  onClick={() => speak(card.text_pt, 'pt-BR')}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-pink-500 py-2 text-xs font-bold text-white hover:bg-pink-600"
                >
                  <Volume2 className="h-4 w-4" /> PT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal em tela cheia */}
      {activeCard && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-br from-white via-cyan-50 to-pink-50 p-6 dark:from-slate-950 dark:via-cyan-950/40 dark:to-pink-950/30">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveCard(null)}
              aria-label="Fechar"
              className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="my-auto flex flex-col items-center text-center">
            <div className="overflow-hidden rounded-3xl shadow-md">
              <SignAvatar signId={activeCard.id} size="lg" />
            </div>

            <p className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl dark:text-white">
              {activeCard.text_en}
            </p>
            <p className="mt-2 text-xl font-bold text-pink-600 dark:text-pink-400">
              {activeCard.text_pt}
            </p>
            <p className="mx-auto mt-4 max-w-md rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {activeCard.sign_hint}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => speak(activeCard.text_en, 'en-US')}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-4 text-base font-bold text-white shadow-sm"
            >
              <Volume2 className="h-5 w-5" /> Falar em Inglês
            </button>
            <button
              type="button"
              onClick={() => speak(activeCard.text_pt, 'pt-BR')}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-pink-500 py-4 text-base font-bold text-white shadow-sm"
            >
              <Volume2 className="h-5 w-5" /> Falar em Português
            </button>
          </div>
        </div>
      )}
    </div>
  );
}