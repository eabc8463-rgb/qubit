
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getIndianStats } from '../../services/geminiService';
import { StatData, Language } from '../../types';

const COLORS = ['#FF9933', '#138808', '#000080', '#66B2FF', '#FF6666', '#99FF99', '#B19CD9'];

interface DataStatsProps {
  language: Language;
}

const DataStats: React.FC<DataStatsProps> = ({ language }) => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<StatData[]>([]);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setTopic(topic);
    setLoading(true);
    try {
      // Pass current language to service for localized labels in the JSON response
      const stats = await getIndianStats(topic, language);
      setData(stats);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Stats</h2>
      </header>

      <form onSubmit={handleFetch} className="flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-full shadow-sm border border-slate-100 dark:border-slate-800 focus-within:ring-2 ring-orange-500/20 transition-all">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 'Smartphone penetration in India by state' or 'Rice production trends'"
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

      {data.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-800 h-[450px] md:h-[550px] animate-in fade-in duration-700">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">{topic}</h3>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Live Analysis</div>
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(100, 116, 139, 0.1)" />
              <XAxis 
                dataKey="name" 
                angle={-40} 
                textAnchor="end" 
                height={80} 
                stroke="#64748b" 
                fontSize={11} 
                tick={{fill: '#64748b', fontWeight: 500}}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={11} 
                tick={{fill: '#64748b', fontWeight: 500}} 
              />
              <Tooltip 
                cursor={{fill: 'rgba(255, 255, 255, 0.05)'}}
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: 'none', 
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  color: '#fff',
                  backdropFilter: 'blur(4px)'
                }}
                itemStyle={{ color: '#fff', fontSize: '12px' }}
                labelStyle={{ fontWeight: 'bold', marginBottom: '4px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {data.length === 0 && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "State-wise EV adoption rates 2024",
            "Top 5 Indian agricultural exports",
            "Broadband speed comparison in Tier 1 vs Tier 2 cities",
            "Historical growth of Indian tech unicorns"
          ].map((s) => (
            <button
              key={s}
              onClick={() => { setTopic(s); }}
              className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-left hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-md transition-all text-slate-600 dark:text-slate-400 text-sm group"
            >
              <div className="flex items-center justify-between">
                <span className="group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{s}</span>
                <span className="text-orange-400 dark:text-orange-600 font-bold">→</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default DataStats;
