import { useState } from 'react';
import { Volume2, Trash2, Plus, Maximize2, X, Bookmark } from 'lucide-react';

export default function SavedDeck({ phrases, onAddPhrase, onDeletePhrase }) {
  const [source, setSource] = useState('');
  const [translated, setTranslated] = useState('');
  const [pair, setPair] = useState('PT → EN');
  const [showForm, setShowForm] = useState(false);
  const [fullscreenItem, setFullscreenItem] = useState(null);

  const speak = (text, langHint) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langHint;
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!source.trim() || !translated.trim()) return;
    onAddPhrase({
      source: source.trim(),
      translated: translated.trim(),
      pair,
    });
    setSource('');
    setTranslated('');
    setShowForm(false);
  };

  return (
    <div className="flex h-full flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h2 className="text-base font-bold tracking-tight">Meu Baralho</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Frases rápidas salvas para emergências e uso diário
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-pink-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Fechar' : 'Nova'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-4 rounded-3xl border border-cyan-200 bg-white p-4 shadow-sm dark:border-cyan-500/30 dark:bg-slate-900"
          >
            <p className="mb-3 text-sm font-bold text-cyan-700 dark:text-cyan-300">
              Adicionar frase personalizada
            </p>
            <div className="space-y-2.5">
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Frase original (ex.: Sou alérgico a penicilina)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <input
                type="text"
                value={translated}
                onChange={(e) => setTranslated(e.target.value)}
                placeholder="Tradução (ex.: I am allergic to penicillin)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <div className="flex items-center justify-between gap-2">
                <select
                  value={pair}
                  onChange={(e) => setPair(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 outline-none focus:border-cyan-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <option value="PT → EN">PT → EN</option>
                  <option value="EN → PT">EN → PT</option>
                  <option value="PT → ES">PT → ES</option>
                  <option value="EN → ES">EN → ES</option>
                </select>
                <button
                  type="submit"
                  disabled={!source.trim() || !translated.trim()}
                  className="flex-1 rounded-xl bg-cyan-500 py-2 text-sm font-bold text-white shadow-sm hover:bg-cyan-600 disabled:opacity-40"
                >
                  Salvar no Baralho
                </button>
              </div>
            </div>
          </form>
        )}

        {phrases.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
            <Bookmark className="mb-3 h-8 w-8 text-cyan-400" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Nenhuma frase salva ainda
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Toque em &ldquo;Salvar&rdquo; no Tradutor ou clique em &ldquo;Nova&rdquo; acima.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {phrases.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-pink-50 px-2.5 py-0.5 text-[10px] font-bold text-pink-600 dark:bg-pink-500/15 dark:text-pink-300">
                      {item.pair || 'SALVA'}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setFullscreenItem(item)}
                        aria-label="Ampliar frase"
                        className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-cyan-50 hover:text-cyan-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePhrase(item.id)}
                        aria-label="Excluir frase"
                        className="rounded-lg bg-slate-100 p-1.5 text-slate-500 hover:bg-pink-50 hover:text-pink-600 dark:bg-slate-800 dark:text-slate-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                    {item.translated}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.source}
                  </p>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      speak(
                        item.translated,
                        item.pair?.endsWith('PT') ? 'pt-BR' : 'en-US'
                      )
                    }
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-cyan-500 py-2 text-xs font-bold text-white shadow-sm hover:bg-cyan-600"
                  >
                    <Volume2 className="h-4 w-4" /> Ouvir tradução
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal em tela cheia */}
      {fullscreenItem && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-gradient-to-br from-white via-cyan-50 to-pink-50 p-6 dark:from-slate-950 dark:via-cyan-950/40 dark:to-pink-950/30">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setFullscreenItem(null)}
              aria-label="Fechar"
              className="rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="my-auto text-center">
            <p className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl dark:text-white">
              {fullscreenItem.translated}
            </p>
            <p className="mt-4 text-xl font-semibold text-pink-600 dark:text-pink-400">
              {fullscreenItem.source}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              speak(
                fullscreenItem.translated,
                fullscreenItem.pair?.endsWith('PT') ? 'pt-BR' : 'en-US'
              )
            }
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-pink-500 py-4 text-base font-bold text-white shadow-md"
          >
            <Volume2 className="h-5 w-5" /> Falar em voz alta
          </button>
        </div>
      )}
    </div>
  );
}