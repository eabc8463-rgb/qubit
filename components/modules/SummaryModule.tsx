
import React, { useState, useEffect } from 'react';
import { fetchSummaryContext } from '../../services/geminiService';
import { SearchResult, Language } from '../../types';

interface SummaryModuleProps {
  language: Language;
}

const SummaryModule: React.FC<SummaryModuleProps> = ({ language }) => {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<SearchResult | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        // Fetch summary in the active user language
        const data = await fetchSummaryContext(language);
        setResult(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [language]);

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Saar (Summary)</h2>
      </header>

      {loading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="h-20 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center text-2xl">⚡</div>
                <div>
                   <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Today's Pulse</h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Real-time synthesized</p>
                </div>
             </div>
             <div className="text-[10px] font-black bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full text-slate-500">
               {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
             </div>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed text-xl font-normal border-l-4 border-orange-600 pl-6 py-2">
              {result?.text}
            </div>
          </div>

          {result?.links && result.links.length > 0 && (
            <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 text-center">In-depth reading</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {result.links.slice(0, 3).map((link, i) => (
                  <a key={i} href={link.uri} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-orange-600 hover:text-white rounded-full transition-all text-xs font-bold border border-slate-100 dark:border-slate-700 shadow-sm">
                    {link.title}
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

export default SummaryModule;
