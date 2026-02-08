
import React, { useState, useRef } from 'react';
import { UserProfile } from '../types';
import { RELATIONSHIP_TYPES } from '../constants';

interface LandingProps {
  onStart: (profile: UserProfile) => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  const [userName, setUserName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [relType, setRelType] = useState(RELATIONSHIP_TYPES[0]);
  const [photo, setPhoto] = useState<string | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleStart = () => {
    onStart({
      userName: userName || 'Anonim',
      partnerName: partnerName || 'Sevgili',
      relationshipType: relType,
      photoUrl: photo
    });
  };

  if (!showSetup) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center space-y-12 animate-in fade-in zoom-in-95 duration-700">
        <div className="space-y-2 relative">
          <div className="absolute -top-10 -left-10 text-6xl animate-bounce-slow">💔</div>
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter leading-none uppercase">
            SİMÜ<br/>LATÖR
          </h1>
          <div className="bg-black text-white px-4 py-2 inline-block font-black text-xs tracking-[0.3em] uppercase transform -rotate-3">
            v2.0 REZZİLİK EDITION
          </div>
        </div>

        <div className="w-full space-y-4">
          <button 
            onClick={() => setShowSetup(true)}
            className="w-full bg-black text-white py-6 text-2xl font-black uppercase tracking-tighter neo-brutalism hover:scale-105"
          >
            OYUNA BAŞLA
          </button>
          
          <div className="border-4 border-black p-4 bg-yellow-50 text-[10px] font-black uppercase leading-tight">
            UyarI: Bu simülasyon gerçek ilişki travmaları içerir. Kalbi zayıf olanlar "Rezillikler" sayfasına gitsin.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full text-[10px] font-black uppercase">
          <div className="border-2 border-black p-2">Plays: 1.2M+</div>
          <div className="border-2 border-black p-2">Fails: 99.9%</div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="border-b-4 border-black pb-2">
        <h2 className="text-2xl font-black uppercase tracking-tighter italic">KARAKTER OLUŞTUR</h2>
      </div>
      
      <div className="flex-1 space-y-6">
        {/* Photo Upload */}
        <div className="flex flex-col items-center space-y-2">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-28 h-28 border-4 border-black border-dashed flex items-center justify-center bg-white cursor-pointer overflow-hidden relative group neo-brutalism"
          >
            {photo ? (
              <img src={photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl">📸</span>
            )}
          </div>
          <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handlePhotoChange} />
          <p className="text-[8px] font-black uppercase text-gray-400">Karne Fotoğrafı (Opsiyonel)</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest">Senin Nickname</label>
            <input 
              value={userName} 
              onChange={e => setUserName(e.target.value)}
              className="w-full border-4 border-black p-3 font-black uppercase focus:bg-yellow-50 outline-none transition-colors" 
              placeholder="Örn: EZİK_BOY"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest">Kurban Adı (Partner)</label>
            <input 
              value={partnerName} 
              onChange={e => setPartnerName(e.target.value)}
              className="w-full border-4 border-black p-3 font-black uppercase focus:bg-yellow-50 outline-none transition-colors" 
              placeholder="Örn: PRENSES"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest">Zorluk Seviyesi</label>
            <select 
              value={relType}
              onChange={e => setRelType(e.target.value)}
              className="w-full border-4 border-black p-3 font-black uppercase appearance-none bg-white outline-none"
            >
              {RELATIONSHIP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <button 
          onClick={handleStart}
          className="w-full bg-black text-white py-5 font-black uppercase tracking-widest neo-brutalism hover:bg-gray-800"
        >
          LOAD WORLD...
        </button>
        <button onClick={() => setShowSetup(false)} className="w-full text-[10px] font-black uppercase hover:underline">Geri Dön</button>
      </div>
    </div>
  );
};

export default Landing;
