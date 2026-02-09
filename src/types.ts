export type AppMode = 'landing' | 'academy' | 'arena';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'system';
  timestamp: Date;
}

export interface UserStats {
  influencePoints: number;
  rank: string;
  xp: number;
  bossesDefeated: number;
}
