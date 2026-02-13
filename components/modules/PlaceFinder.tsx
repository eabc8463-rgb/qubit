
import React, { useState, useEffect } from 'react';
import { findIndianPlaces } from '../../services/geminiService';
import { MapResult, Language } from '../../types';

// Define props to include language which is required by the service
interface PlaceFinderProps {
  language: Language;
}

const PlaceFinder: React.FC<PlaceFinderProps> = ({ language }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MapResult | null>(null);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isGPSEnabled, setIsGPSEnabled] = useState(true);

  useEffect(() => {
    if (isGPSEnabled) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => {
          console.log("Location access denied", err);
          setIsGPSEnabled(false);
        }
      );
    } else {
      setLocation(null);
    }
  }, [isGPSEnabled]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      // Fix: Added language as the second argument to match findIndianPlaces(query, lang, lat, lng)
      const data = await findIndianPlaces(
        query, 
        language, 
        isGPSEnabled ? location?.lat : undefined, 
        isGPSEnabled ? location?.lng : undefined
      );
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const ExplorerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600 dark:text-orange-400">
      <circle cx="12" cy="12" r="10"/>
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
    </svg>
  );

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Place</h2>
          </div>
          <button 
            onClick={() => setIsGPSEnabled(!isGPSEnabled)}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 border transition-all active:scale-95 shadow-sm ${
              isGPSEnabled 
                ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-100 dark:border-orange-900/30' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isGPSEnabled ? 'bg-orange-500 animate-pulse' : 'bg-slate-400'}`}></span>
            {isGPSEnabled ? 'GPS Active (Tap to Disable)' : 'GPS Disabled (Tap to Enable)'}
          </button>
        </div>
      </header>

      <form onSubmit={handleSearch} className="flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 focus-within:ring-2 ring-orange-500/20 transition-all">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., 'Historical forts near me' or 'Top rated dhabas in Murthal'"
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

      {result && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="prose prose-slate dark:prose-invert max-w-none mb-8">
            <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 text-lg leading-relaxed font-normal">
              {result.text}
            </div>
          </div>
          
          {result.links.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.links.map((link, i) => (
                <a
                  key={i}
                  href={link.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 hover:bg-orange-50 dark:hover:bg-orange-900/10 rounded-2xl transition-all border border-transparent hover:border-orange-100 dark:hover:border-orange-900/30 group"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="shrink-0 w-10 h-10 flex items-center justify-center bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                      <ExplorerIcon />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-200 truncate">{link.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Explore Location</p>
                    </div>
                  </div>
                  <span className="text-orange-600 dark:text-orange-400 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 font-bold">→</span>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PlaceFinder;
