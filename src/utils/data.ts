import type { Scorer, CardPlayer, PlayerWithLeague, LeagueStats } from '../types';

// Hardcoded fallback: player name → { club, league }
// Covers all world leagues — not just European
const PLAYER_FALLBACK: Record<string, { club: string; league: string; clubLogo?: string }> = {
  // Premier League
  'Erling HAALAND': { club: 'Manchester City', league: 'Premier League' },
  'Cody GAKPO': { club: 'Liverpool FC', league: 'Premier League' },
  'Alexander ISAK': { club: 'Newcastle United', league: 'Premier League' },
  'Kai HAVERTZ': { club: 'Arsenal FC', league: 'Premier League' },
  'MATHEUS CUNHA': { club: 'Wolverhampton Wanderers', league: 'Premier League' },
  'Amad DIALLO': { club: 'Manchester United', league: 'Premier League' },
  'Anthony ELANGA': { club: 'Nottingham Forest', league: 'Premier League' },
  'Folarin BALOGUN': { club: 'Arsenal FC', league: 'Premier League' },
  'Daniel MUNOZ': { club: 'Crystal Palace', league: 'Premier League' },
  'Ismaila SARR': { club: 'Crystal Palace', league: 'Premier League' },
  'Crysencio SUMMERVILLE': { club: 'West Ham United', league: 'Premier League' },
  'Aaron HICKEY': { club: 'Brentford FC', league: 'Premier League' },
  'Nathan NGOY': { club: 'Southampton FC', league: 'Premier League' },
  'Harry KANE': { club: 'Bayern Munich', league: 'Bundesliga' },
  'Alessandro CIRCATI': { club: 'Parma Calcio 1913', league: 'Serie A' },
  'Yasin AYARI': { club: 'Brighton & Hove Albion', league: 'Premier League' },

  // LaLiga
  'Kylian MBAPPE': { club: 'Real Madrid', league: 'LaLiga' },
  'VINICIUS JUNIOR': { club: 'Real Madrid', league: 'LaLiga' },
  'Mikel OYARZABAL': { club: 'Real Sociedad', league: 'LaLiga' },
  'Ante BUDIMIR': { club: 'CA Osasuna', league: 'LaLiga' },
  'Amine GOUIRI': { club: 'Rayo Vallecano', league: 'LaLiga' },

  // Serie A
  'Bradley BARCOLA': { club: 'Paris Saint-Germain', league: 'Ligue 1' },

  // Bundesliga
  'Deniz UNDAV': { club: 'VfB Stuttgart', league: 'Bundesliga' },

  // Ligue 1
  'Breel EMBOLO': { club: 'AS Monaco', league: 'Ligue 1' },

  // MLS
  'Lionel MESSI': { club: 'Inter Miami CF', league: 'Major League Soccer' },
  'Cyle LARIN': { club: 'Real Valladolid', league: 'LaLiga' },

  // Saudi Pro League
  'CRISTIANO RONALDO': { club: 'Al-Nassr FC', league: 'Saudi Pro League' },

  // Eredivisie
  'Ayase UEDA': { club: 'Feyenoord Rotterdam', league: 'Eredivisie' },
  'Brian BROBBEY': { club: 'Ajax Amsterdam', league: 'Eredivisie' },

  // Liga Portugal
  'Ismael SAIBARI': { club: 'PSV Eindhoven', league: 'Eredivisie' },

  // Belgian Pro League
  'Tarik MUHAREMOVIC': { club: 'Juventus FC', league: 'Serie A' },

  // Süper Lig
  'Daichi KAMADA': { club: 'Crystal Palace', league: 'Premier League' },

  // J1 League
  'Connor METCALFE': { club: 'St. Pauli', league: 'Bundesliga' },

  // Ligue 1
  'Johan MANZAMBI': { club: 'Lausanne-Sport', league: 'Super League' },

  // Other leagues
  'Jonathan DAVID': { club: 'Lille OSC', league: 'Ligue 1' },
  'Maxi ARAUJO': { club: 'Sporting CP', league: 'Liga Portugal' },
  'Elijah JUST': { club: 'Rapid Wien', league: 'Bundesliga (AT)' },
  'Miguel ALMIRON': { club: 'Atlanta United', league: 'Major League Soccer' },
  'Abdukodir KHUSANOV': { club: 'Manchester City', league: 'Premier League' },
  'Cesar MONTES': { club: 'FK Krasnodar', league: 'Russian Premier Liga' },
  'Sphephelo SITHOLE': { club: 'Belenenses SAD', league: 'Liga Portugal' },
  'Teboho MOKOENA': { club: 'Mamelodi Sundowns', league: 'South African Premier Division' },
  'Themba ZWANE': { club: 'Mamelodi Sundowns', league: 'South African Premier Division' },
  'Agustin CANOBBIO': { club: 'Athletico Paranaense', league: 'Brasileirão' },
  'Alistair JOHNSTON': { club: 'Celtic FC', league: 'Scottish Premiership' },
  'Amar DEDIC': { club: 'Red Bull Salzburg', league: 'Bundesliga (AT)' },
  'Alex ARCE': { club: 'Club Olimpia', league: 'División de Honor' },
  'Abbosbek FAYZULLAEV': { club: 'CSKA Moscow', league: 'Russian Premier Liga' },
  'ABDULELAH ALAMRI': { club: 'Al-Nassr FC', league: 'Saudi Pro League' },
  'Alex FREEMAN': { club: 'Eintracht Frankfurt', league: 'Bundesliga' },
  'ALI OLWAN': { club: 'Al-Faisaly SC', league: 'Jordanian Pro League' },
  'Caleb YIRENKYI': { club: 'FC Nordsjaelland', league: 'Danish Superliga' },
  'AYMEN HUSSEIN': { club: 'Al-Quwa Al-Jawiya', league: 'Iraqi Premier League' },
};

// League colors — branded for top leagues, generated for others
const LEAGUE_COLORS: Record<string, { color: string; gradient: string }> = {
  'Premier League': { color: '#00ff87', gradient: 'linear-gradient(135deg, #3d195b, #00ff87)' },
  'LaLiga': { color: '#ff4b44', gradient: 'linear-gradient(135deg, #1a1a2e, #ff4b44)' },
  'Serie A': { color: '#00d4ff', gradient: 'linear-gradient(135deg, #024494, #00d4ff)' },
  'Bundesliga': { color: '#ff6b6b', gradient: 'linear-gradient(135deg, #d20515, #ff6b6b)' },
  'Ligue 1': { color: '#daf157', gradient: 'linear-gradient(135deg, #091c3e, #daf157)' },
  'Eredivisie': { color: '#ff8c00', gradient: 'linear-gradient(135deg, #1a0533, #ff8c00)' },
  'Liga Portugal': { color: '#00b341', gradient: 'linear-gradient(135deg, #1a2332, #00b341)' },
  'Major League Soccer': { color: '#c1a04e', gradient: 'linear-gradient(135deg, #0a1628, #c1a04e)' },
  'Saudi Pro League': { color: '#00c853', gradient: 'linear-gradient(135deg, #004d1a, #00c853)' },
  'Brasileirão': { color: '#ffd700', gradient: 'linear-gradient(135deg, #009739, #ffd700)' },
  'Scottish Premiership': { color: '#6c63ff', gradient: 'linear-gradient(135deg, #1a1a3e, #6c63ff)' },
  'Super League': { color: '#e74c3c', gradient: 'linear-gradient(135deg, #2c0e0e, #e74c3c)' },
  'Bundesliga (AT)': { color: '#e63946', gradient: 'linear-gradient(135deg, #2b1016, #e63946)' },
  'South African Premier Division': { color: '#f1c40f', gradient: 'linear-gradient(135deg, #1a3300, #f1c40f)' },
  'Russian Premier Liga': { color: '#dc3545', gradient: 'linear-gradient(135deg, #1a0a0a, #dc3545)' },
  'Danish Superliga': { color: '#c8102e', gradient: 'linear-gradient(135deg, #1a0a10, #c8102e)' },
};

const DYNAMIC_PALETTE = [
  { color: '#e056fd', gradient: 'linear-gradient(135deg, #2d1b3d, #e056fd)' },
  { color: '#7bed9f', gradient: 'linear-gradient(135deg, #1a3a2a, #7bed9f)' },
  { color: '#f9ca24', gradient: 'linear-gradient(135deg, #3d3510, #f9ca24)' },
  { color: '#00cec9', gradient: 'linear-gradient(135deg, #0a2e2e, #00cec9)' },
  { color: '#fd79a8', gradient: 'linear-gradient(135deg, #3d1a2a, #fd79a8)' },
  { color: '#a29bfe', gradient: 'linear-gradient(135deg, #1a1a3e, #a29bfe)' },
  { color: '#ffeaa7', gradient: 'linear-gradient(135deg, #3d3a1a, #ffeaa7)' },
  { color: '#55a3f0', gradient: 'linear-gradient(135deg, #0a1e3d, #55a3f0)' },
];

let dynamicColorIndex = 0;

export function getLeagueColor(league: string): { color: string; gradient: string } {
  if (LEAGUE_COLORS[league]) return LEAGUE_COLORS[league];
  const entry = DYNAMIC_PALETTE[dynamicColorIndex % DYNAMIC_PALETTE.length];
  dynamicColorIndex++;
  LEAGUE_COLORS[league] = entry;
  return entry;
}

export function getPlayerFallback(name: string): { club: string; league: string } | null {
  return PLAYER_FALLBACK[name] || null;
}

export function normalizePlayerName(name: string): string {
  // "Lionel MESSI" → "Lionel Messi"
  return name
    .split(' ')
    .map((part) => {
      if (part === part.toUpperCase() && part.length > 1) {
        return part.charAt(0) + part.slice(1).toLowerCase();
      }
      return part;
    })
    .join(' ');
}

export function buildLeagueStats(players: PlayerWithLeague[]): LeagueStats[] {
  const leagueMap = new Map<string, PlayerWithLeague[]>();

  for (const player of players) {
    const league = player.league || 'Unknown';
    if (!leagueMap.has(league)) {
      leagueMap.set(league, []);
    }
    leagueMap.get(league)!.push(player);
  }

  const stats: LeagueStats[] = [];

  for (const [name, leaguePlayers] of leagueMap) {
    const colors = getLeagueColor(name);
    const totalGoals = leaguePlayers.reduce((sum, p) => sum + p.goals, 0);
    const totalYellowCards = leaguePlayers.reduce((sum, p) => sum + p.yellowCards, 0);
    const totalRedCards = leaguePlayers.reduce((sum, p) => sum + p.redCards, 0);

    const topScorer = leaguePlayers
      .filter((p) => p.goals > 0)
      .sort((a, b) => b.goals - a.goals)[0] || null;

    stats.push({
      name,
      color: colors.color,
      gradient: colors.gradient,
      totalGoals,
      totalYellowCards,
      totalRedCards,
      playerCount: leaguePlayers.length,
      players: leaguePlayers.sort((a, b) => b.goals - a.goals),
      topScorer,
    });
  }

  return stats.sort((a, b) => b.totalGoals - a.totalGoals);
}

export function mergeScorersAndCards(
  scorers: Scorer[],
  cardPlayers: CardPlayer[]
): Map<string, { goals: number; ownGoals: number; yellowCards: number; redCards: number; code: string }> {
  const merged = new Map<
    string,
    { goals: number; ownGoals: number; yellowCards: number; redCards: number; code: string }
  >();

  for (const s of scorers) {
    merged.set(s.name, {
      goals: s.goals,
      ownGoals: s.ownGoals,
      yellowCards: 0,
      redCards: 0,
      code: s.code,
    });
  }

  for (const c of cardPlayers) {
    if (!c.id || c.name === '#null') continue;
    if (merged.has(c.name)) {
      const existing = merged.get(c.name)!;
      existing.yellowCards = c.y;
      existing.redCards = c.r;
    } else {
      merged.set(c.name, {
        goals: 0,
        ownGoals: 0,
        yellowCards: c.y,
        redCards: c.r,
        code: c.code,
      });
    }
  }

  return merged;
}

// Country code → flag emoji
export function countryCodeToFlag(code: string): string {
  const FLAG_MAP: Record<string, string> = {
    ARG: '🇦🇷', NOR: '🇳🇴', FRA: '🇫🇷', GER: '🇩🇪', CAN: '🇨🇦',
    JPN: '🇯🇵', NED: '🇳🇱', POR: '🇵🇹', USA: '🇺🇸', ENG: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    BRA: '🇧🇷', URU: '🇺🇾', ESP: '🇪🇸', MAR: '🇲🇦', SEN: '🇸🇳',
    SUI: '🇨🇭', COL: '🇨🇴', NZL: '🇳🇿', SWE: '🇸🇪', CIV: '🇨🇮',
    ALG: '🇩🇿', CRO: '🇭🇷', GHA: '🇬🇭', AUS: '🇦🇺', UZB: '🇺🇿',
    KSA: '🇸🇦', JOR: '🇯🇴', IRQ: '🇮🇶', PAR: '🇵🇾', QAT: '🇶🇦',
    MEX: '🇲🇽', RSA: '🇿🇦', KOR: '🇰🇷', CZE: '🇨🇿', BIH: '🇧🇦',
    HAI: '🇭🇹', SCO: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', TUR: '🇹🇷', ECU: '🇪🇨', CUW: '🇨🇼',
    TUN: '🇹🇳', CPV: '🇨🇻', IRN: '🇮🇷', BEL: '🇧🇪', EGY: '🇪🇬',
    AUT: '🇦🇹', PAN: '🇵🇦', COD: '🇨🇩',
  };
  return FLAG_MAP[code] || '🏳️';
}
