
import React, { useState, useCallback, useEffect } from 'react';
import { AppView, HistoryItem, Language, SavedItem } from './types';
import Layout from './components/Layout';
import KnowledgeExplorer from './components/modules/KnowledgeExplorer';
import PlaceFinder from './components/modules/PlaceFinder';
import VisualArts from './components/modules/VisualArts';
import DataStats from './components/modules/DataStats';
import FarmModule from './components/modules/FarmModule';
import SportModule from './components/modules/SportModule';
import SummaryModule from './components/modules/SummaryModule';
import SavedModule from './components/modules/SavedModule';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>(AppView.KNOWLEDGE);
  const [resetKey, setResetKey] = useState(0);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [language, setLanguage] = useState<Language>('en');
  const [voiceQuery, setVoiceQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('qubit_saved');
    if (saved) setSavedItems(JSON.parse(saved));
    const lang = localStorage.getItem('qubit_lang') as Language;
    if (lang) setLanguage(lang);
  }, []);

  useEffect(() => {
    localStorage.setItem('qubit_saved', JSON.stringify(savedItems));
  }, [savedItems]);

  useEffect(() => {
    localStorage.setItem('qubit_lang', language);
  }, [language]);

  const handleClearAll = () => {
    setActiveView(AppView.KNOWLEDGE);
    setResetKey(prev => prev + 1);
    setHistory([]);
    setSavedItems([]);
  };

  const toggleSave = (item: SavedItem) => {
    setSavedItems(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) return prev.filter(i => i.id !== item.id);
      return [item, ...prev];
    });
  };

  const addToHistory = useCallback((query: string, view: AppView) => {
    if (!query.trim()) return;
    setHistory(prev => {
      const filtered = prev.filter(h => h.query !== query);
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        query,
        view,
        timestamp: Date.now()
      };
      return [newItem, ...filtered].slice(0, 10);
    });
  }, []);

  const handleHistorySelect = (item: HistoryItem) => {
    setActiveView(item.view);
    setVoiceQuery(item.query);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    recognition.start();
    setIsListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setVoiceQuery(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
  };

  const renderView = () => {
    const key = `${resetKey}-${activeView}-${language}`;
    const commonProps = { 
        key, 
        language,
        savedItems,
        toggleSave,
        initialQuery: voiceQuery, 
        onSearchPerformed: (q: string) => {
            addToHistory(q, activeView);
            setVoiceQuery('');
        }
    };
    
    switch (activeView) {
      case AppView.KNOWLEDGE: return <KnowledgeExplorer {...commonProps} />;
      case AppView.MAPS: return <PlaceFinder {...commonProps} />;
      case AppView.VISUALS: return <VisualArts {...commonProps} />;
      case AppView.FARM: return <FarmModule {...commonProps} />;
      case AppView.SPORT: return <SportModule {...commonProps} />;
      case AppView.SUMMARY: return <SummaryModule {...commonProps} />;
      case AppView.STATS: return <DataStats {...commonProps} />;
      case AppView.SAVED: return <SavedModule savedItems={savedItems} toggleSave={toggleSave} setActiveView={setActiveView} />;
      default: return <KnowledgeExplorer {...commonProps} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView} 
      onClearAll={handleClearAll}
      onVoiceSearch={handleVoiceSearch}
      history={history}
      onHistorySelect={handleHistorySelect}
      isListening={isListening}
      language={language}
      setLanguage={setLanguage}
      savedCount={savedItems.length}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
