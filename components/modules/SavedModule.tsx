
import React from 'react';
import { SavedItem, AppView } from '../../types';

interface SavedModuleProps {
  savedItems: SavedItem[];
  toggleSave: (item: SavedItem) => void;
  setActiveView: (view: AppView) => void;
}

const SavedModule: React.FC<SavedModuleProps> = ({ savedItems, toggleSave, setActiveView }) => {
  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Saved Gems ❤️</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Your curated collection of Indian context.</p>
      </header>

      {savedItems.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
          <div className="text-6xl mb-6 grayscale opacity-20">💎</div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Nothing saved yet</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto mb-8">Tap the heart icon on any search or update to save it here for later.</p>
          <button 
            onClick={() => setActiveView(AppView.KNOWLEDGE)}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold shadow-lg shadow-orange-600/20 transition-all"
          >
            Start Exploring
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {savedItems.map(item => (
            <div key={item.id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-lg">
                    {item.type === AppView.MAPS ? '🧭' : item.type === AppView.VISUALS ? '🎨' : item.type === AppView.FARM ? '🚜' : item.type === AppView.SPORT ? '🏏' : '🗞️'}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => toggleSave(item)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                  </svg>
                </button>
              </div>
              <div className="prose prose-slate dark:prose-invert max-w-none mb-4">
                <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3">{item.content}</p>
              </div>
              {item.links && item.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.links.slice(0, 2).map((l, i) => (
                    <a key={i} href={l.uri} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/20 px-2.5 py-1 rounded-full truncate max-w-[150px]">
                      🔗 {l.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedModule;
