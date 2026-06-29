// === Stats API Response ===
export interface Scorer {
  id: string;
  name: string;
  code: string;
  no: number;
  goals: number;
  ownGoals: number;
}

export interface CardPlayer {
  id: string | null;
  name: string;
  code: string;
  no?: number;
  y: number;
  r: number;
}

export interface StatsResponse {
  scorers: Scorer[];
  cards: {
    yellow: number;
    red: number;
    players: CardPlayer[];
  };
  attAvg: number;
  biggestWin: {
    diff: number;
    id: string;
    h: string;
    a: string;
    hs: number;
    as: number;
  };
  fastestGoal: {
    min: number;
    sec: number;
    minute: string;
    name: string;
    code: string;
    id: string;
  };
}

// === Transfermarkt API ===
export interface TmClub {
  id: string | null;
  name: string;
  image: string | null;
}

export interface TmPlayerResult {
  id: string;
  name: string;
  position: string;
  age: number;
  club: TmClub;
  image: string;
  nationalities: string[];
  marketValue: {
    value: number | null;
    currency: string | null;
  };
}

export interface TmPlayerSearchResponse {
  query: string;
  results: TmPlayerResult[];
}

export interface TmLeague {
  id: string;
  name: string;
}

export interface TmClubProfile {
  id: string;
  name: string;
  league: TmLeague | null;
  image: string;
}

// === App Domain ===
export interface PlayerWithLeague {
  id: string;
  name: string;
  countryCode: string;
  goals: number;
  ownGoals: number;
  yellowCards: number;
  redCards: number;
  club: string;
  clubLogo: string | null;
  league: string;
  photo: string | null;
}

export interface LeagueStats {
  name: string;
  color: string;
  gradient: string;
  totalGoals: number;
  totalYellowCards: number;
  totalRedCards: number;
  playerCount: number;
  players: PlayerWithLeague[];
  topScorer: PlayerWithLeague | null;
}

export type Language = 'uk' | 'en';

export interface Translations {
  [key: string]: string;
}

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

export interface LoadingState {
  isLoading: boolean;
  progress: number;
  total: number;
  currentPlayer: string;
  phase: 'stats' | 'players' | 'clubs' | 'done';
}
