
import React, { useState, useEffect } from 'react';
import Landing from './components/Landing';
import Game from './components/Game';
import ResultCard from './components/ResultCard';
import AnonymousBoard from './components/AnonymousBoard';
import Leaderboard from './components/Leaderboard';
import { GameResult, UserProfile } from './types';

enum View {
  LANDING,
  GAME,
  RESULT,
  BOARD,
  LEADERBOARD
}

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.LANDING);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const startGame = (userProfile: UserProfile) => {
    setProfile(userProfile);
    setView(View.GAME);
  };
  
  const finishGame = (result: GameResult) => {
    setLastResult(result);
    setView(View.RESULT);
  };

  const goHome = () => {
    setView(View.LANDING);
    setProfile(null);
  };
  
  const goToBoard = () => setView(View.BOARD);
  const goToLeaderboard = () => setView(View.LEADERBOARD);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 md:p-4">
      <div className="game-container scanlines bg-white overflow-hidden shadow-2xl border-x-4 border-black flex flex-col h-screen md:h-[90vh] md:rounded-[40px] md:border-4">
        
        {/* Game Header / HUD */}
        <header className="px-6 py-4 border-b-4 border-black flex justify-between items-center bg-white shrink-0 z-50">
          <button 
            onClick={goHome} 
            className="font-black text-xl tracking-tighter hover:scale-105 transition-transform"
          >
            SİMÜLATÖRÜ<span className="text-[10px] align-top">TM</span>
          </button>
          
          <div className="flex gap-2">
            <button onClick={goToLeaderboard} className="bg-yellow-400 text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 neo-brutalism">LEADERBOARD</button>
            <button onClick={goToBoard} className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 neo-brutalism">REZİLLİKLER</button>
          </div>
        </header>

        {/* Dynamic Viewport */}
        <div className="flex-1 overflow-y-auto relative p-4 pb-12 scrollbar-hide">
          {view === View.LANDING && <Landing onStart={startGame} />}
          {view === View.GAME && profile && (
            <Game profile={profile} onFinish={finishGame} />
          )}
          {view === View.RESULT && lastResult && (
            <ResultCard 
              result={lastResult} 
              onRestart={() => setView(View.GAME)} 
              onGoHome={goHome} 
            />
          )}
          {view === View.BOARD && <AnonymousBoard onBack={goHome} />}
          {view === View.LEADERBOARD && <Leaderboard onBack={goHome} />}
        </div>

        {/* Footer / Status Bar */}
        <footer className="px-6 py-2 border-t-4 border-black bg-white flex justify-between items-center text-[10px] font-black uppercase shrink-0">
          <div className="flex gap-2">
            <span className="animate-pulse">●</span>
            <span>LIVE OPS</span>
          </div>
          <div className="flex gap-4">
            <span>💔 V2.1</span>
            <span>KAOS MODU AKTİF</span>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;
