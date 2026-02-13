
import React, { useState } from 'react';
import { generateIndianImage } from '../../services/geminiService';
import { GeneratedImage } from '../../types';

const VisualArts: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const imageUrl = await generateIndianImage(prompt);
      setGallery([{ url: imageUrl, prompt }, ...gallery]);
      setPrompt('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Kala (Art)</h2>
      </header>

      <form onSubmit={handleGenerate} className="flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 focus-within:ring-2 ring-orange-500/20 transition-all">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'Modern India as a solar-punk city' or 'Rajput warrior in neon lighting'"
          className="flex-1 px-5 py-3 bg-transparent outline-none text-slate-700 dark:text-slate-200 font-medium"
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

      {loading && (
        <div className="aspect-video bg-slate-100 dark:bg-slate-900 rounded-3xl flex flex-col items-center justify-center animate-pulse border-2 border-dashed border-slate-200 dark:border-slate-800">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Crafting your artistic vision...</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8">
        {gallery.map((img, i) => (
          <div key={i} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-500">
            <img src={img.url} alt={img.prompt} className="w-full aspect-video object-cover" />
            <div className="p-6">
              <p className="text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-widest font-bold mb-2">ARTISTIC PROMPT</p>
              <p className="text-slate-800 dark:text-slate-200 text-lg font-medium italic">"{img.prompt}"</p>
              <div className="mt-6 flex items-center justify-between">
                <button 
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = img.url;
                    link.download = `qubit-art-${Date.now()}.png`;
                    link.click();
                  }}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors flex items-center gap-2"
                >
                  📥 Save Artwork
                </button>
                <span className="text-xs text-slate-400 dark:text-slate-500">QUBIT Vision V1</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {gallery.length === 0 && !loading && (
        <div className="p-16 text-center bg-slate-50/50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
          <div className="text-6xl mb-6">🎨</div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">No Artwork Yet</h3>
          <p className="text-slate-500 dark:text-slate-400 max-w-xs mx-auto">Enter a prompt to generate high-quality Indian themed visuals using QUBIT's creative engine.</p>
        </div>
      )}
    </div>
  );
};

export default VisualArts;
