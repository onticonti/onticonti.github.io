
import React, { useState, useEffect, useRef } from 'react';
import { DAILY_SCENARIOS } from '../constants';
import { GameResult, Choice, UserProfile, Scenario } from '../types';

interface GameProps {
  profile: UserProfile;
  onFinish: (result: GameResult) => void;
}

const Game: React.FC<GameProps> = ({ profile, onFinish }) => {
  // Seçilen ilişki türüne göre senaryoları filtrele ve hikaye sırasına koy
  const filteredScenarios = DAILY_SCENARIOS.filter(s => 
    s.category.includes(profile.relationshipType)
  );

  // Eğer özel senaryo yoksa genel olanlardan birini al
  const scenarioPool = filteredScenarios.length > 0 ? filteredScenarios : DAILY_SCENARIOS;

  const [activeScenario, setActiveScenario] = useState<Scenario>(() => {
    return scenarioPool[0];
  });
  
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [totalDuration, setTotalDuration] = useState(2880); 
  const [totalStress, setTotalStress] = useState(20);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [choicesMade, setChoicesMade] = useState<Choice[]>([]);
  const [history, setHistory] = useState<{msg: string, reply: string, feedback: string}[]>([]);
  
  const [isShaking, setIsShaking] = useState(false);
  const [floatingIndicator, setFloatingIndicator] = useState<{ text: string, type: 'bad' | 'good' } | null>(null);
  const [clickEffect, setClickEffect] = useState<{ x: number, y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentStep = activeScenario.steps[currentStepIndex];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentStepIndex, lastFeedback, history]);

  const handleChoice = (choice: Choice, e: React.MouseEvent) => {
    setClickEffect({ x: e.clientX, y: e.clientY });

    // Zorluk çarpanı: Toksik ise stres daha hızlı artar
    const stressMultiplier = profile.relationshipType === "Toksik" ? 1.5 : 1.0;
    const newStress = Math.min(100, Math.max(0, totalStress + (choice.stressImpact * stressMultiplier)));
    const newDuration = Math.max(0, totalDuration + choice.durationImpact);

    if (choice.stressImpact > 30 || choice.durationImpact < -1000) {
      setIsShaking(true);
      setFloatingIndicator({ text: `KAYIP: -${Math.abs(choice.durationImpact)} DK`, type: 'bad' });
    } else {
      setFloatingIndicator({ text: choice.durationImpact >= 0 ? 'KURTARILDI!' : 'EYVAH...', type: choice.durationImpact >= 0 ? 'good' : 'bad' });
    }

    setLastFeedback(choice.feedback);
    setTotalDuration(newDuration);
    setTotalStress(newStress);
    setChoicesMade(prev => [...prev, choice]);

    setHistory(prev => [...prev, {
      msg: currentStep.message(profile.userName, profile.partnerName),
      reply: choice.text,
      feedback: choice.feedback
    }]);

    setTimeout(() => {
      setIsShaking(false);
      setFloatingIndicator(null);
      setClickEffect(null);
    }, 800);

    setTimeout(() => {
      if (newStress >= 100) {
        calculateFinalResult(newDuration, 100, choice.feedback);
      } else {
        setLastFeedback(null);
        // Hikaye akışı kontrolü
        if (currentStepIndex < activeScenario.steps.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          // Bir sonraki bölüme geç
          const nextIndex = scenarioPool.findIndex(s => s.id === activeScenario.id) + 1;
          if (nextIndex < scenarioPool.length) {
            setActiveScenario(scenarioPool[nextIndex]);
            setCurrentStepIndex(0);
          } else {
            // Hikaye bitti ama stres dolmadıysa başa veya finale git
            calculateFinalResult(newDuration, newStress, "Hikaye sonuna ulaştınız ama aşk bitti.");
          }
        }
      }
    }, 1200);
  };

  const calculateFinalResult = (finalDur: number, finalStress: number, lastFeed: string) => {
    const hours = Math.floor(finalDur / 60);
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    
    const redFlagsCount = choicesMade.filter(c => c.stressImpact > 25).length;
    const toxicityScore = Math.min(100, Math.round((finalStress * 0.7) + (redFlagsCount * 8)));
    
    const result: GameResult = {
      id: Math.random().toString(36).substring(2, 11),
      durationMinutes: finalDur,
      stressLevel: finalStress,
      reason: lastFeed,
      profile: profile,
      shareMessage: `${profile.partnerName} ile ${profile.relationshipType} ilişkim sadece ${days > 0 ? `${days} gün ` : ''}${remainingHours} saat sürdü. #SevgiliSimulatoru`,
      timestamp: Date.now(),
      metrics: {
        toxicityScore,
        redFlags: redFlagsCount,
        ghostingRisk: finalDur < 1000 ? '%99' : (finalStress > 70 ? '%80' : '%20'),
        mentalHealthImpact: finalStress > 90 ? 'AĞIR HASAR' : (finalStress > 50 ? 'YIPRANMIŞ' : 'NORMAL'),
        vibeCheck: (finalStress < 40 && finalDur > 10000) ? 'GEÇTİ' : 'KALDI',
        gaslightingScore: toxicityScore > 60 ? 95 : 15,
        manipulationLevel: toxicityScore > 80 ? 'MASTER' : 'AMATÖR',
        stalkerProwess: Math.min(100, redFlagsCount * 30),
        dramaIntensity: finalStress > 85 ? 'KAOS' : 'ORTA',
        selfEsteemBalance: Math.max(0, 100 - (finalStress / 2)),
        mainCharacterEnergy: 100,
        futurePrediction: finalStress > 80 ? "Yalnızlık Senfonisi" : "Belirsiz Gelecek",
        exRecoveryTime: finalStress > 70 ? "3-5 İş Yılı" : "Birkaç Hafta",
        clownLevel: redFlagsCount > 4 ? 'SİRK SAHİBİ' : (redFlagsCount > 2 ? 'PROFESYONEL' : 'STAJYER'),
        toxicAuraColor: finalStress > 80 ? 'KOYU MOR' : 'SARI'
      }
    };

    const saved = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    saved.push(result);
    localStorage.setItem('leaderboard', JSON.stringify(saved));
    onFinish(result);
  };

  return (
    <div className={`h-full flex flex-col ${isShaking ? 'animate-shake' : ''}`}>
      {floatingIndicator && (
        <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[100] animate-float-up text-xl font-black px-4 py-2 border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] ${floatingIndicator.type === 'bad' ? 'text-red-600' : 'text-green-600'}`}>
          {floatingIndicator.text}
        </div>
      )}
      {clickEffect && (
        <div className="fixed pointer-events-none animate-heart-pop z-[99] text-5xl" style={{ left: clickEffect.x - 24, top: clickEffect.y - 24 }}>
          {isShaking ? '💣' : '❤️'}
        </div>
      )}
      
      {/* Üst Bilgi Paneli */}
      <div className="grid grid-cols-2 gap-2 mb-4 shrink-0">
        <div className="border-4 border-black p-2 bg-yellow-50">
          <p className="text-[8px] font-black uppercase opacity-50">TOPLAM SÜRE</p>
          <p className="font-black text-xl tracking-tighter">
            {Math.floor(totalDuration / 1440)}G {Math.floor((totalDuration % 1440) / 60)}S
          </p>
        </div>
        <div className="border-4 border-black p-2 bg-red-50">
          <p className="text-[8px] font-black uppercase opacity-50">STRES / PATLAMA</p>
          <div className="w-full h-4 border-2 border-black bg-white mt-1 relative overflow-hidden">
            <div className={`h-full transition-all duration-500 ${totalStress > 80 ? 'bg-red-600 animate-pulse' : 'bg-black'}`} style={{ width: `${totalStress}%` }} />
          </div>
        </div>
      </div>

      {/* Hikaye Başlığı */}
      <div className="bg-black text-white text-[10px] font-black uppercase py-1 px-4 mb-2 tracking-widest text-center italic flex justify-between">
        <span>{activeScenario.title}</span>
        <span>ZORLUK: {profile.relationshipType.toUpperCase()}</span>
      </div>

      {/* Mesajlaşma Alanı */}
      <div ref={scrollRef} className="flex-1 bg-gray-50 border-4 border-black p-4 rounded-3xl overflow-y-auto space-y-4 mb-4 shadow-inner min-h-0 scroll-smooth scrollbar-hide">
        {history.map((h, i) => (
          <React.Fragment key={i}>
            <div className="msg-bubble bg-white border-2 border-black px-4 py-3 rounded-2xl rounded-bl-none max-w-[85%] font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {h.msg}
            </div>
            <div className="msg-bubble bg-black text-white px-4 py-3 rounded-2xl rounded-br-none max-w-[85%] self-end font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {h.reply}
            </div>
            <div className="text-center italic text-[8px] text-red-500 font-black uppercase py-1">{h.feedback}</div>
          </React.Fragment>
        ))}
        
        <div className="msg-bubble bg-white border-4 border-black px-4 py-3 rounded-2xl rounded-bl-none max-w-[85%] font-black text-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] animate-in slide-in-from-left-4">
          {currentStep.message(profile.userName, profile.partnerName)}
        </div>
      </div>

      {/* Seçenekler */}
      <div className="grid grid-cols-1 gap-2 shrink-0">
        {!lastFeedback ? currentStep.choices.map((choice) => (
          <button 
            key={choice.id} 
            onClick={(e) => handleChoice(choice, e)} 
            className="w-full text-left p-3 border-4 border-black bg-white font-black uppercase tracking-tighter text-xs neo-brutalism hover:bg-black hover:text-white transition-all group"
          >
            <span className="opacity-30 mr-2 group-hover:opacity-100">▶</span> {choice.text}
          </button>
        )) : (
          <div className="p-4 border-4 border-black bg-black text-white text-center font-black animate-pulse text-xs tracking-widest uppercase">
            {profile.partnerName.toUpperCase()} CEVAP YAZIYOR...
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;
