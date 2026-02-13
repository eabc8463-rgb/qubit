
import React, { useState, useEffect } from 'react';
import { fetchIndianContext } from '../../services/geminiService';
import { SearchResult, Language, SavedItem, AppView } from '../../types';

interface KnowledgeExplorerProps {
  initialQuery?: string;
  onSearchPerformed: (query: string) => void;
  language: Language;
  savedItems: SavedItem[];
  toggleSave: (item: SavedItem) => void;
}

const KnowledgeExplorer: React.FC<KnowledgeExplorerProps> = ({ 
  initialQuery, 
  onSearchPerformed, 
  language, 
  savedItems, 
  toggleSave 
}) => {
  const [query, setQuery] = useState(initialQuery || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      handleSearch(undefined, initialQuery);
    }
  }, [initialQuery]);

  const handleSearch = async (e?: React.FormEvent, searchOverride?: string) => {
    if (e) e.preventDefault();
    const finalQuery = searchOverride || query;
    if (!finalQuery.trim()) return;

    setLoading(true);
    try {
      const data = await fetchIndianContext(finalQuery, language);
      setResult(data);
      onSearchPerformed(finalQuery);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const isSaved = result ? savedItems.some(i => i.title === query) : false;

  return (
    <div className="space-y-6">
      <header className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          {language === 'hi' ? 'ज्ञान' : language === 'mr' ? 'ज्ञान' : 'Gyan'}
        </h2>
        {result && (
          <button 
            onClick={() => toggleSave({
              id: query,
              type: AppView.KNOWLEDGE,
              title: query,
              content: result.text,
              links: result.links,
              timestamp: Date.now()
            })}
            className={`p-3 rounded-full transition-all active:scale-90 border ${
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

      <div className="space-y-3">
        <form onSubmit={(e) => handleSearch(e)} className="flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 focus-within:ring-2 ring-orange-500/20 transition-all">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'hi' ? 'जीआईएफटी सिटी, यूपीआई या भारतीय इतिहास के बारे में पूछें...' : language === 'mr' ? 'गिफ्ट सिटी, यूपीआई किंवा भारतीय इतिहासाबद्दल विचारा...' : "Ask about GIFT City, UPI, or Indian history..."}
            className="flex-1 px-5 py-3 bg-transparent outline-none text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-medium"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-12 h-12 flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white rounded-full transition-all disabled:opacity-50 shadow-lg shadow-orange-600/20 active:scale-90"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            )}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="prose prose-slate dark:prose-invert max-w-none mb-8">
            <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed text-lg font-normal">
              {result.text}
            </div>
          </div>
          
          {result.links.length > 0 && (
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4">Context Citations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-orange-900/10 rounded-xl transition-all group border border-transparent hover:border-orange-100 dark:hover:border-orange-900/30"
                  >
                    <div className="w-8 h-8 flex items-center justify-center bg-white dark:bg-slate-800 rounded-lg shadow-sm group-hover:bg-orange-100 dark:group-hover:bg-orange-900/20 transition-colors">
                      🔗
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-orange-700 dark:group-hover:text-orange-400 truncate">{link.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default KnowledgeExplorer;
