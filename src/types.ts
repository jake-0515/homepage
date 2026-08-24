export type EnergyType = '열' | '빛' | '화학' | '전기' | '역학적' | '핵';

export interface MatchItem {
  id: number;
  name: string;
  emoji: string;
  energyType: EnergyType;
  description: string;
}

export interface EnergyChain {
  id: string;
  name: string;
  icon: string;
  sourceEnergy: EnergyType;
  intermediate: string;
  outputEnergy: EnergyType;
  description: string;
  animationType: 'solar' | 'coal' | 'hydro' | 'wind' | 'fan';
}

export interface RenewableOption {
  id: string;
  name: string;
  emoji: string;
  description: string;
  efficiencyFormula: (inputs: Record<string, number>) => number;
  inputs: {
    key: string;
    label: string;
    min: number;
    max: number;
    unit: string;
    defaultValue: number;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

/* ==========================================
   Transport Technology Types
   ========================================== */
export type TransportType = 'land' | 'sea' | 'air' | 'space';

export interface TransportCardItem {
  id: string;
  emoji: string;
  name: string;
  type: TransportType;
}

export interface TransportSafetyScenario {
  id: number;
  cat: TransportType;
  situation: string;
  question: string;
  answer: 'O' | 'X';
  explain: string;
}

export interface TransportQuizQuestion {
  id: number;
  cat: TransportType | 'gen';
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}
