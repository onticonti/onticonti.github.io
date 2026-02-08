
import React, { useState } from 'react';
import { Submission } from '../types';
import { INITIAL_SUBMISSIONS } from '../constants';

interface BoardProps {
  onBack: () => void;
}

const AnonymousBoard: React.FC<BoardProps> = ({ onBack }) => {
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [newText, setNewText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newText.length < 5) return;

    setIsSubmitting(true);
    setError(null);

    // Simple manual moderation replacement
    if (newText.length > 140) {
      setError("Cümleyi kısa tut, roman yazma.");
      setIsSubmitting(false);
      return;
    }

    // Simulate small delay for "processing" feel
    setTimeout(() => {
      const newSub: Submission = {
        id: Math.random().toString(36).substr(2, 9),
        text: newText,
        votes: 1,
        createdAt: Date.now(),
        location: 'Anonim'
      };

      setSubmissions([newSub, ...submissions]);
      setNewText('');
      setIsSubmitting(false);
    }, 600);
  };

  const vote = (id: string, delta: number) => {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, votes: s.votes + delta } : s));
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center border-b-4 border-black pb-4">
        <h2 className="text-3xl font-black uppercase tracking-tighter">Bunu da Ben Yaşadım</h2>
        <button 
          onClick={onBack}
          className="text-xs font-black border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all uppercase"
        >
          ← GERİ DÖN
        </button>
      </div>

      <section className="space-y-4">
        <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">REZİLLİĞİNİ PAYLAŞ</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <textarea
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              maxLength={140}
              placeholder="Ex storysine yanlışlıkla bakmam mı dersin, çiçeklerin yanlış eve gitmesi mi..."
              className="w-full h-32 border-4 border-black p-4 text-lg font-bold placeholder:text-gray-300 focus:outline-none focus:ring-4 focus:ring-yellow-100 transition-all neo-brutalism"
            />
            {newText.length > 0 && (
              <div className="absolute top-2 right-2 text-xs font-black bg-black text-white px-2 py-1">
                {newText.length}/140
              </div>
            )}
          </div>
          <button 
            disabled={isSubmitting || newText.length < 5}
            className="w-full bg-black text-white px-8 py-4 font-black uppercase hover:bg-gray-800 disabled:opacity-30 transition-all active:scale-95 text-lg"
          >
            {isSubmitting ? 'DENETLENİYOR...' : 'REZZİLİĞİ GÖNDER'}
          </button>
          {error && <p className="text-red-500 text-xs font-black animate-shake uppercase italic">{error}</p>}
        </form>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-black uppercase border-b-2 border-black pb-2 flex items-center gap-2">
          <span>En Büyük Hüsranlar</span>
          <span className="text-xs font-normal text-gray-400">({submissions.length})</span>
        </h3>
        <div className="space-y-6">
          {submissions.sort((a,b) => b.votes - a.votes).map((sub, idx) => (
            <div 
              key={sub.id} 
              className="border-4 border-black p-6 hover:translate-x-1 hover:-translate-y-1 transition-transform bg-white neo-brutalism animate-in slide-in-from-left duration-500"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="mb-4 text-4xl opacity-10 absolute top-2 right-2 select-none">🤡</div>
              <p className="text-xl font-bold mb-4 relative z-10">"{sub.text}"</p>
              <div className="flex flex-wrap justify-between items-center gap-4">
                <span className="text-[10px] font-black uppercase text-gray-400 bg-gray-100 px-2 py-1">
                  {sub.location || 'Bilinmiyor'} • {new Date(sub.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => vote(sub.id, 1)}
                    className="flex items-center gap-1 border-2 border-black px-3 py-1 hover:bg-green-100 transition-colors font-black text-xs"
                  >
                    <span>KOMİK 👍</span>
                    <span className="border-l-2 border-black pl-2">{sub.votes}</span>
                  </button>
                  <button 
                     onClick={() => vote(sub.id, -1)}
                     className="text-xs font-black border-2 border-black px-3 py-1 hover:bg-red-100 transition-colors uppercase"
                  >
                    BOŞ 👎
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AnonymousBoard;
