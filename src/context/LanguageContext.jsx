import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import translations from '../data/translations';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'portfolio-lang';
const HTML_LANG = { 'pt-br': 'pt-BR', en: 'en' };

function readStoredLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && translations[stored]) return stored;
  } catch {
    // localStorage bloqueado (modo privado / cookies off) — cai no padrão
  }

  const browser = typeof navigator !== 'undefined' ? navigator.language : '';
  return browser.toLowerCase().startsWith('pt') ? 'pt-br' : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang);

  // Mantém o atributo lang do documento em sincronia — leitores de tela
  // trocam de voz e o navegador acerta a hifenização.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] || 'pt-BR';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // sem persistência: a escolha vale só para esta sessão
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      toggleLang: () => setLang((current) => (current === 'pt-br' ? 'en' : 'pt-br')),
      t: translations[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage precisa estar dentro de <LanguageProvider>');
  return context;
}
