import { useState, useEffect } from 'react';
import {
  Languages,
  MessageSquareText,
  Hand,
  Bookmark,
  Check,
  Sun,
  Moon,
} from 'lucide-react';
import SplitTranslator from './components/SplitTranslator';
import SignPhraseTranslator from './components/SignPhraseTranslator';
import SignCards from './components/SignCards';
import SavedDeck from './components/SavedDeck';

const STORAGE_KEY = 'facetoface_saved_phrases';
const THEME_KEY = 'facetoface_theme';

const DEFAULT_PHRASES = [
  {
    id: 'default-1',
    source: 'Tenho alergia grave, preciso de ajuda.',
    translated: 'I have a severe allergy, I need help.',
    pair: 'PT → EN',
  },
  {
    id: 'default-2',
    source: 'Pode falar mais devagar, por favor?',
    translated: 'Can you speak more slowly, please?',
    pair: 'PT → EN',
  },
];

function loadSavedPhrases() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PHRASES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_PHRASES;
  } catch {
    return DEFAULT_PHRASES;
  }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('translate');
  const [savedPhrases, setSavedPhrases] = useState(loadSavedPhrases);
  const [theme, setTheme] = useState(loadTheme);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPhrases));
    } catch {
      // ignora erro de quota
    }
  }, [savedPhrases]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignora erro de quota
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2000);
  };

  const handleSavePhrase = (phraseObj) => {
    const newItem = {
      id: `${Date.now()}`,
      source: phraseObj.source,
      translated: phraseObj.translated,
      pair: phraseObj.pair || 'PT → EN',
    };
    setSavedPhrases((prev) => [newItem, ...prev]);
    showToast('Frase salva no Meu Baralho!');
  };

  const handleDeletePhrase = (id) => {
    setSavedPhrases((prev) => prev.filter((item) => item.id !== id));
    showToast('Frase removida.');
  };

  const navItems = [
    { id: 'translate', label: 'Tradutor', icon: Languages },
    { id: 'phrase', label: 'Frase', icon: MessageSquareText },
    { id: 'signs', label: 'Sinais', icon: Hand },
    { id: 'saved', label: 'Salvos', icon: Bookmark, badge: savedPhrases.length },
  ];

  const isDark = theme === 'dark';

  return (
    <div className={isDark ? 'dark' : ''}>
      <main className="relative flex h-dvh w-full flex-col overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        {toast && (
          <div className="pointer-events-none fixed top-16 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-pink-500 px-4 py-2 text-xs font-bold text-white shadow-lg">
            <Check className="h-4 w-4" />
            {toast}
          </div>
        )}

        {/* Cabeçalho global com botão Claro / Escuro */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 transition-colors dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-pink-500 text-xs font-black text-white shadow-sm">
              F2F
            </div>
            <div>
              <h1 className="text-sm font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                FaceToFace
              </h1>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Comunicação acessível
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-slate-700 dark:bg-slate-800 dark:text-cyan-300 dark:hover:border-pink-400 dark:hover:text-pink-300"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {isDark ? 'Claro' : 'Escuro'}
          </button>
        </header>

        {/* Conteúdo da aba ativa */}
        <div className="min-h-0 flex-1">
          {activeTab === 'translate' && (
            <SplitTranslator onSavePhrase={handleSavePhrase} />
          )}
          {activeTab === 'phrase' && <SignPhraseTranslator />}
          {activeTab === 'signs' && <SignCards />}
          {activeTab === 'saved' && (
            <SavedDeck
              phrases={savedPhrases}
              onAddPhrase={handleSavePhrase}
              onDeletePhrase={handleDeletePhrase}
            />
          )}
        </div>

        {/* Barra de navegação inferior */}
        <nav className="flex border-t border-slate-200 bg-white px-2 pt-1 pb-2 shadow-[0_-4px_16px_rgba(15,23,42,0.04)] transition-colors dark:border-slate-800 dark:bg-slate-900">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-bold transition ${
                  isActive
                    ? 'bg-cyan-50 text-cyan-600 dark:bg-cyan-500/15 dark:text-cyan-300'
                    : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
                {item.badge > 0 && (
                  <span className="absolute top-1.5 right-[24%] flex h-4 min-w-4 items-center justify-center rounded-full bg-pink-500 px-1 text-[9px] font-extrabold text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </main>
    </div>
  );
}