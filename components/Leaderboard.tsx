
import React, { useState, useEffect } from 'react';
import { GameResult } from '../types';

interface LeaderboardProps {
  onBack: () => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ onBack }) => {
  const [results, setResults] = useState<GameResult[]>([]);
  const [filter, setFilter] = useState<'TOKSİK' | 'SAKİN'>('TOKSİK');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    setResults(saved);
  }, []);

  const sortedResults = [...results].sort((a, b) => {
    if (filter === 'TOKSİK') {
      // Highest stress first, then longest duration
      return b.stressLevel - a.stressLevel || b.durationMinutes - a.durationMinutes;
    } else {
      // Lowest stress first, then longest duration
      return a.stressLevel - b.stressLevel || b.durationMinutes - a.durationMinutes;
    }
  }).slice(0, 10);

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center border-b-4 border-black pb-4">
        <h2 className="text-3xl font-black uppercase tracking-tighter">Hall of Shame</h2>
        <button onClick={onBack} className="text-xs font-black border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all">← GERİ</button>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={() => setFilter('TOKSİK')}
          className={`flex-1 py-3 font-black text-sm border-4 border-black transition-all ${filter === 'TOKSİK' ? 'bg-red-600 text-white translate-x-1 -translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-white'}`}
        >
          EN TOKSİKLER 🚩
        </button>
        <button 
          onClick={() => setFilter('SAKİN')}
          className={`flex-1 py-3 font-black text-sm border-4 border-black transition-all ${filter === 'SAKİN' ? 'bg-green-500 text-white translate-x-1 -translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]' : 'bg-white'}`}
        >
          EN SAKİNLER 🧘
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
        {sortedResults.length === 0 ? (
          <div className="text-center py-20 font-black uppercase text-gray-400 italic">Henüz veri yok. İlk rezziliği sen yap!</div>
        ) : (
          sortedResults.map((res, i) => (
            <div key={res.id} className="border-4 border-black p-4 bg-white flex items-center gap-4 neo-brutalism">
              <div className="text-2xl font-black italic opacity-20">#{i + 1}</div>
              <div className="w-12 h-12 border-2 border-black bg-gray-100 flex-shrink-0 overflow-hidden">
                {res.profile.photoUrl ? <img src={res.profile.photoUrl} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full">💔</div>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-black text-xs uppercase truncate">{res.profile.userName}</p>
                <p className="text-[8px] font-bold text-gray-400 uppercase italic">{res.profile.relationshipType}</p>
                <div className="w-full h-2 border border-black bg-gray-200 mt-1 overflow-hidden">
                  <div className={`h-full ${filter === 'TOKSİK' ? 'bg-red-600' : 'bg-green-500'}`} style={{ width: `${res.stressLevel}%` }} />
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase leading-none">
                  {Math.floor(res.durationMinutes / 1440)}G {Math.floor((res.durationMinutes % 1440) / 60)}S
                </p>
                <p className="text-[8px] font-bold text-red-600 uppercase">STRES: %{res.stressLevel}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-black text-white p-3 text-[10px] font-black uppercase text-center italic animate-pulse">
        * Bu liste her 24 saatte bir utanç dalgalarıyla yenilenir.
      </div>
    </div>
  );
};

export default Leaderboard;
