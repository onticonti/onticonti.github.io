
import React, { useEffect, useState, useRef } from 'react';
import { GameResult } from '../types';
import { STATIC_SNARKS } from '../constants';

interface ResultCardProps {
  result: GameResult;
  onRestart: () => void;
  onGoHome: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onRestart, onGoHome }) => {
  const [snark, setSnark] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [mood, setMood] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Audio selection logic based on metrics
  const getAudioConfig = () => {
    // 1. Extreme Toxic / Red Flag King
    if (result.metrics.toxicityScore > 85 || result.metrics.clownLevel === 'SİRK SAHİBİ') {
      return {
        url: "https://actions.google.com/sounds/v1/cartoon/clown_horn_accent.ogg",
        label: "MOD: TAM BİR PALYAÇO 🤡"
      };
    }
    // 2. Ghosting Risk (The Spooky End)
    if (parseInt(result.metrics.ghostingRisk.replace('%', '')) > 90) {
      return {
        url: "https://actions.google.com/sounds/v1/horror/ghostly_whispers.ogg",
        label: "MOD: GHOSTLANMA KORKUSU 👻"
      };
    }
    // 3. Stalker Vibes
    if (result.metrics.stalkerProwess > 80) {
      return {
        url: "https://actions.google.com/sounds/v1/foley/footsteps_on_grass.ogg",
        label: "MOD: STALKER KOŞUSU 🕵️"
      };
    }
    // 4. Chaos / High Stress
    if (result.metrics.dramaIntensity === 'KAOS' || result.stressLevel > 90) {
      return {
        url: "https://actions.google.com/sounds/v1/horror/ticking_clock_loop.ogg",
        label: "MOD: KAOS VE GERİLİM 💣"
      };
    }
    // 5. Unexpectedly Chill / Success
    if (result.metrics.vibeCheck === 'GEÇTİ' || result.durationMinutes > 10000) {
      return {
        url: "https://actions.google.com/sounds/v1/ambiences/morning_birds_and_gentle_wind.ogg",
        label: "MOD: HUZURLU AYRILIK 🕊️"
      };
    }
    // 6. Red Flag Alert
    if (result.metrics.redFlags > 5) {
      return {
        url: "https://actions.google.com/sounds/v1/emergency/emergency_siren_short_burst.ogg",
        label: "MOD: RED FLAG ALARMI 🚩"
      };
    }
    
    // Default: Sad/Pathetic
    return {
      url: "https://actions.google.com/sounds/v1/human_voices/human_sad_sigh.ogg",
      label: "MOD: HAYAT BİTTİ 🥀"
    };
  };

  useEffect(() => {
    const randomSnark = STATIC_SNARKS[Math.floor(Math.random() * STATIC_SNARKS.length)];
    setSnark(randomSnark);

    const config = getAudioConfig();
    setMood(config.label);

    const audio = new Audio(config.url);
    audio.loop = true;
    audio.volume = 0.3;
    audioRef.current = audio;
    
    const playAudio = async () => {
      try {
        await audio.play();
      } catch (e) {
        console.log("Autoplay blocked - awaiting interaction");
      }
    };
    playAudio();

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const days = Math.floor(result.durationMinutes / (24 * 60));
  const hours = Math.floor((result.durationMinutes % (24 * 60)) / 60);

  const copyToClipboard = () => {
    const el = document.createElement('textarea');
    el.value = result.shareMessage;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    alert("Metin panoya kopyalandı! Kaos başlasın.");
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Sevgili Simülatörü™',
      text: result.shareMessage,
      url: window.location.origin.startsWith('http') ? window.location.href : 'https://sevgilisimulatoru.com',
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (err) { copyToClipboard(); }
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-8 animate-in slide-in-from-top-12 duration-500 pb-12">
      
      {/* Mood Indicator Overlay */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] pointer-events-none">
        <div className="bg-black text-white text-[8px] font-black px-3 py-1 neo-brutalism animate-pulse uppercase tracking-widest whitespace-nowrap">
          {mood}
        </div>
      </div>

      {/* Audio Toggle */}
      <button 
        onClick={() => setIsMuted(!isMuted)}
        className="fixed bottom-24 right-4 z-[100] bg-white border-2 border-black p-2 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 active:scale-95 transition-all"
        title={isMuted ? 'Sesi Aç' : 'Sesi Kapat'}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>

      {/* Visual background flair */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-10">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={`absolute animate-bounce-slow text-8xl`} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}>
            {['💔', '🥀', '🤡', '🚩', '💣', '👻'][Math.floor(Math.random() * 6)]}
          </div>
        ))}
      </div>

      <div id="capture-area" className="w-full max-w-sm border-4 border-black p-6 bg-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden z-10 neo-brutalism">
        <div className="absolute top-0 right-0 p-2 bg-black text-white text-[10px] font-black transform rotate-45 translate-x-4 -translate-y-1">
          REZZİLİK™
        </div>
        
        <h2 className="text-center text-[10px] font-black uppercase mb-4 tracking-[0.2em] border-b-4 border-black pb-2">Resmi İlişki Transkripti</h2>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 border-4 border-black rotate-2 overflow-hidden bg-gray-100 shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            {result.profile.photoUrl ? (
              <img src={result.profile.photoUrl} alt="Us" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-2xl">💔</div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-black text-sm uppercase leading-none truncate">{result.profile.userName}</p>
            <p className="text-[10px] text-gray-400 font-bold uppercase mb-1 truncate">& {result.profile.partnerName}</p>
            <div className="bg-red-600 text-white text-[8px] font-black px-1 inline-block uppercase italic">{result.profile.relationshipType}</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-center border-4 border-black py-4 bg-yellow-50 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
            <span className="block text-[8px] uppercase font-black text-gray-500 tracking-widest mb-1">Dayanma Süresi</span>
            <span className="text-5xl font-black tracking-tighter block leading-none">
              {days > 0 ? `${days}G ` : ''}{hours}S
            </span>
          </div>

          <div className="border-4 border-black p-3 space-y-1 bg-white max-h-[220px] overflow-y-auto scrollbar-hide text-[9px] font-black uppercase">
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">TOKSİKLİK</span>
              <span className={result.metrics.toxicityScore > 70 ? 'text-red-600' : 'text-black'}>%{result.metrics.toxicityScore}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">RED FLAGS</span>
              <span className="text-red-600">{'🚩'.repeat(result.metrics.redFlags) || '0'}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">AURA RENGİ</span>
              <span className="italic">{result.metrics.toxicAuraColor}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">MAIN CHAR ENERGY</span>
              <span>%{result.metrics.mainCharacterEnergy}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">CLOWN LEVEL</span>
              <span className="bg-black text-white px-1">{result.metrics.clownLevel}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">GELECEK TAHMİNİ</span>
              <span>{result.metrics.futurePrediction}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">İYİLEŞME SÜRESİ</span>
              <span>{result.metrics.exRecoveryTime}</span>
            </div>
            <div className="flex justify-between items-center border-b border-black border-dotted pb-1">
              <span className="text-gray-400">STALKER YETENEĞİ</span>
              <span>%{result.metrics.stalkerProwess}</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-gray-400">VIBE CHECK</span>
              <span className={`px-1 ${result.metrics.vibeCheck === 'GEÇTİ' ? 'bg-green-500 text-white' : 'bg-red-600 text-white'}`}>
                {result.metrics.vibeCheck}
              </span>
            </div>
          </div>

          <div className="relative pt-6 pb-2 px-4 group">
             <div className="mx-auto w-3/4 h-32 bg-gray-200 border-4 border-black rounded-t-full flex flex-col items-center justify-center p-4 relative shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:bg-gray-300 transition-colors duration-500 animate-in slide-in-from-bottom-8">
                <div className="absolute -top-4 text-2xl animate-bounce">🥀</div>
                <div className="absolute -left-6 top-1/2 text-xl opacity-0 group-hover:opacity-100 group-hover:-translate-y-12 transition-all duration-1000">👻</div>
                <div className="absolute -right-6 top-1/3 text-xl opacity-0 group-hover:opacity-100 group-hover:-translate-y-16 transition-all duration-700 delay-100">👻</div>
                
                <p className="text-[8px] font-black text-gray-500 mb-1 tracking-widest uppercase">Rahmetli Neden Gitti?</p>
                <p className="font-black italic text-center text-xs leading-tight uppercase animate-pulse">
                  "{result.reason}"
                </p>
                <div className="mt-2 text-[10px] font-black border-t border-black w-full text-center pt-1 opacity-40">R.I.P. İlişki</div>
             </div>
             <div className="h-4 w-full bg-black mt-[-4px] rounded-full opacity-10 blur-sm"></div>
          </div>

          <div className="text-center py-1 border-t-2 border-black border-dashed">
            <p className="text-sm font-black leading-tight uppercase tracking-tighter">
              {snark}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-2 border-t-2 border-black text-[9px] font-black uppercase flex justify-between items-end">
          <div className="text-left">
            <p className="text-[7px] opacity-40">Tarih</p>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
          <div className="text-right">
            <p className="text-[7px] opacity-40">DOSYA NO</p>
            <p>#{Math.floor(Math.random() * 99999)}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full gap-3 max-w-sm z-10 px-4">
        <button 
          onClick={handleShare}
          className="w-full bg-black text-white py-4 font-black text-lg hover:bg-gray-900 active:scale-95 transition-all neo-brutalism uppercase"
        >
          📸 KARNEYİ PAYLAŞ
        </button>
        <div className="flex gap-4">
          <button 
            onClick={onRestart}
            className="flex-1 border-4 border-black py-3 font-black hover:bg-gray-100 bg-white neo-brutalism uppercase text-[10px]"
          >
            TEKRAR OYNA
          </button>
          <button 
            onClick={onGoHome}
            className="flex-1 border-4 border-black py-3 font-black hover:bg-gray-100 bg-white neo-brutalism uppercase text-[10px]"
          >
            ANA MENÜ
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
};

export default ResultCard;
