
import React, { useState, useEffect } from 'react';
import { fetchSportContext } from '../../services/geminiService';
import { SearchResult, Language, SavedItem, AppView } from '../../types';

interface SportModuleProps {
  language: Language;
  savedItems: SavedItem[];
  toggleSave: (item: SavedItem) => void;
}

const SportModule: React.FC<SportModuleProps> = ({ language, savedItems, toggleSave }) => {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchSportContext(language);
        setResult(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [language]);

  const saveId = `sport-insight-${new Date().toDateString()}`;
  const isSaved = savedItems.some(i => i.id === saveId);

  return (
    <div className="space-y-6">
      <header className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'hi' ? 'खेल' : language === 'mr' ? 'खेळ' : 'Khel (Sport)'}
        </h2>
        {result && (
          <button 
            onClick={() => toggleSave({
              id: saveId,
              type: AppView.SPORT,
              title: language === 'hi' ? 'खेल समाचार' : 'Sports Updates',
              content: result.text,
              links: result.links,
              timestamp: Date.now()
            })}
            className={`p-3 rounded-full transition-all border ${
              isSaved 
                ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/40' 
                : 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/40'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" className={isSaved ? "text-red-500" : "text-green-500"}>
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
        )}
      </header>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-64 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800">
             <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-black rounded-full animate-pulse">LIVE UPDATE</span>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">{language === 'hi' ? 'स्कोरकार्ड और समाचार' : 'Scorecard & News'}</h3>
             </div>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed text-lg font-normal">
                {result?.text}
              </div>
            </div>

            {result?.links && result.links.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Live Coverage</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {result.links.map((link, i) => (
                    <a key={i} href={link.uri} target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-all border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/30 truncate text-sm font-semibold">
                      🏏 {link.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SportModule;
