
import React, { useEffect, useState, useRef } from 'react';
import { AppView, HistoryItem, Language } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  onClearAll: () => void;
  onVoiceSearch: () => void;
  history: HistoryItem[];
  onHistorySelect: (item: HistoryItem) => void;
  isListening?: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  savedCount: number;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeView, 
  setActiveView, 
  onClearAll, 
  onVoiceSearch, 
  history, 
  onHistorySelect,
  isListening,
  language,
  setLanguage,
  savedCount
}) => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  const [showHistory, setShowHistory] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
        setShowLangMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: AppView.KNOWLEDGE, label: language === 'hi' ? 'ज्ञान' : language === 'mr' ? 'ज्ञान' : 'Gyan', icon: '📚' },
    { id: AppView.MAPS, label: language === 'hi' ? 'स्थान' : language === 'mr' ? 'ठिकाण' : 'Place', icon: '🧭' },
    { id: AppView.VISUALS, label: language === 'hi' ? 'कला' : language === 'mr' ? 'कला' : 'Kala', icon: '🎨' },
    { id: AppView.FARM, label: language === 'hi' ? 'खेती' : language === 'mr' ? 'शेती' : 'Farm', icon: '🚜' },
    { id: AppView.SPORT, label: language === 'hi' ? 'खेल' : language === 'mr' ? 'खेळ' : 'Sport', icon: '🏏' },
    { id: AppView.SUMMARY, label: language === 'hi' ? 'सार' : language === 'mr' ? 'सारांश' : 'Summary', icon: '🗞️' },
    { id: AppView.STATS, label: language === 'hi' ? 'आंकड़े' : language === 'mr' ? 'आकडेवारी' : 'Stats', icon: '📊' },
  ];

  const Logo = () => (
    <div className="relative w-10 h-10 group">
      <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-md animate-pulse"></div>
      <svg viewBox="0 0 100 100" className="relative z-10 w-full h-full drop-shadow-[0_0_8px_rgba(255,165,0,0.8)]">
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#f97316', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#ea580c', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="40" fill="none" stroke="url(#logoGrad)" strokeWidth="8" />
        <path d="M75 75 L90 90" stroke="url(#logoGrad)" strokeWidth="12" strokeLinecap="round" />
        <path d="M40 40 Q50 30 60 40 Q70 50 60 60 Q50 70 40 60 Q30 50 40 40 Z" fill="url(#logoGrad)" opacity="0.8" />
      </svg>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 sticky top-0 md:h-screen z-20 shadow-sm md:shadow-none flex flex-col">
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-none tracking-tight">QUBIT</h1>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-[0.2em] font-black flex items-center gap-1">India ❤️</p>
            </div>
          </div>
          <div className="flex items-center gap-1 relative" ref={menuRef}>
            <button 
              onClick={onVoiceSearch}
              className={`p-2 rounded-xl transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-900/30'}`}
              title="Voice Search"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
            </button>
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-all"
              title="Toggle Theme"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={() => setShowMenu(!showMenu)}
              className={`p-2 rounded-xl transition-all ${showMenu ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-900/30'}`}
              title="Menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                <button 
                  onClick={() => { setShowLangMenu(!showLangMenu); }}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 text-sm text-slate-600 dark:text-slate-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>
                    Language
                  </div>
                  <span className="text-[10px] bg-orange-100 dark:bg-orange-900/40 text-orange-600 px-1.5 py-0.5 rounded font-bold uppercase">{language}</span>
                </button>

                {showLangMenu && (
                  <div className="mt-1 mb-2 px-2 flex flex-col gap-1 border-l-2 border-orange-200 dark:border-orange-900/40 ml-4 animate-in slide-in-from-left-2">
                    {[
                      { id: 'en', label: 'English' },
                      { id: 'hi', label: 'Hindi (हिंदी)' },
                      { id: 'mr', label: 'Marathi (मराठी)' }
                    ].map(l => (
                      <button 
                        key={l.id}
                        onClick={() => { setLanguage(l.id as Language); setShowLangMenu(false); setShowMenu(false); }}
                        className={`text-left px-3 py-1.5 rounded-lg text-xs transition-all ${language === l.id ? 'bg-orange-600 text-white' : 'hover:bg-orange-50 dark:hover:bg-orange-900/10 text-slate-500'}`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}

                <button 
                  onClick={() => { setActiveView(AppView.SAVED); setShowMenu(false); }}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 text-sm text-slate-600 dark:text-slate-300 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500 fill-red-500"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                    Saved
                  </div>
                  <span className="text-xs font-bold text-slate-400">{savedCount}</span>
                </button>

                <button 
                  onClick={() => { setShowHistory(!showHistory); setShowMenu(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 text-sm text-slate-600 dark:text-slate-300 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  History
                </button>
                <div className="my-1 border-t border-slate-100 dark:border-slate-700"></div>
                <button 
                  onClick={() => { onClearAll(); setShowMenu(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-sm text-red-500 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  Clear Data
                </button>
              </div>
            )}
          </div>
        </div>

        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible no-scrollbar pb-2 md:pb-0">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 whitespace-nowrap md:whitespace-normal flex-1 md:flex-none ${
                activeView === item.id
                  ? 'bg-orange-600 text-white font-semibold shadow-md shadow-orange-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        {showHistory && (
          <div className="absolute top-[72px] left-4 right-4 md:static md:mt-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl p-4 z-30 animate-in fade-in slide-in-from-top-4 duration-300 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Activity</h3>
              <button onClick={() => setShowHistory(false)} className="text-slate-400 hover:text-red-500">✕</button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto no-scrollbar mb-4">
              {history.length > 0 ? history.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { onHistorySelect(item); setShowHistory(false); }}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 text-xs text-slate-600 dark:text-slate-300 transition-all truncate border border-transparent hover:border-orange-100 dark:hover:border-orange-900/30 group"
                >
                  <span className="opacity-50 mr-2 group-hover:opacity-100 transition-opacity">{navItems.find(n => n.id === item.view)?.icon}</span>
                  {item.query}
                </button>
              )) : (
                <div className="text-center py-8">
                  <div className="text-2xl mb-1 opacity-20">📜</div>
                  <p className="text-[10px] text-slate-400 italic">No search history</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="hidden md:block p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
            <p className="text-[10px] text-slate-400 text-center font-bold tracking-tight">Built for Bharat ❤️</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
