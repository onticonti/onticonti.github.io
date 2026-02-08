
export interface Choice {
  id: string;
  text: string;
  durationImpact: number; // minutes
  stressImpact: number; // 0-100
  feedback: string;
}

export interface ScenarioStep {
  id: string;
  message: (userName: string, partnerName: string) => string;
  choices: Choice[];
}

export interface Scenario {
  id: string;
  title: string;
  category: string[]; // Relationship types this applies to
  steps: ScenarioStep[];
}

export interface UserProfile {
  userName: string;
  partnerName: string;
  relationshipType: string;
  photoUrl: string | null;
}

export interface GameResult {
  id: string;
  durationMinutes: number;
  stressLevel: number;
  reason: string;
  shareMessage: string;
  profile: UserProfile;
  metrics: {
    toxicityScore: number;
    redFlags: number;
    ghostingRisk: string;
    mentalHealthImpact: string;
    vibeCheck: 'GEÇTİ' | 'KALDI';
    gaslightingScore: number;
    manipulationLevel: 'AMATÖR' | 'UZMAN' | 'MASTER';
    stalkerProwess: number;
    dramaIntensity: 'DÜŞÜK' | 'ORTA' | 'KAOS';
    selfEsteemBalance: number;
    mainCharacterEnergy: number;
    futurePrediction: string;
    exRecoveryTime: string;
    clownLevel: 'PROFESYONEL' | 'STAJYER' | 'SİRK SAHİBİ';
    toxicAuraColor: string;
  };
  timestamp: number;
}

export interface Submission {
  id: string;
  text: string;
  location?: string;
  age?: number;
  votes: number;
  createdAt: number;
}
