import { useState, useEffect, useCallback } from 'react';
import type { PlayerWithLeague, LeagueStats, LoadingState } from '../types';
import { fetchStats, searchPlayer, getClubProfile, delay } from '../api/api';
import {
  getPlayerFallback,
  normalizePlayerName,
  buildLeagueStats,
  mergeScorersAndCards,
} from '../utils/data';

interface UseLeagueDataReturn {
  leagueStats: LeagueStats[];
  allPlayers: PlayerWithLeague[];
  loadingState: LoadingState;
  totalGoals: number;
  totalCards: number;
  reload: () => void;
}

export function useLeagueData(): UseLeagueDataReturn {
  const [leagueStats, setLeagueStats] = useState<LeagueStats[]>([]);
  const [allPlayers, setAllPlayers] = useState<PlayerWithLeague[]>([]);
  const [totalGoals, setTotalGoals] = useState(0);
  const [totalCards, setTotalCards] = useState(0);
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    progress: 0,
    total: 0,
    currentPlayer: '',
    phase: 'stats',
  });

  const loadData = useCallback(async () => {
    setLoadingState({
      isLoading: true,
      progress: 0,
      total: 0,
      currentPlayer: '',
      phase: 'stats',
    });

    // Phase 1: Fetch stats
    const stats = await fetchStats();
    if (!stats) {
      setLoadingState((prev) => ({ ...prev, isLoading: false, phase: 'done' }));
      return;
    }

    setTotalGoals(stats.scorers.reduce((sum, s) => sum + s.goals, 0));
    setTotalCards(stats.cards.yellow + stats.cards.red);

    // Merge scorers and card players
    const merged = mergeScorersAndCards(stats.scorers, stats.cards.players);
    const playerNames = Array.from(merged.keys());
    const total = playerNames.length;

    setLoadingState((prev) => ({
      ...prev,
      phase: 'players',
      total,
    }));

    // Phase 2 & 3: Resolve player → club → league
    const resolvedPlayers: PlayerWithLeague[] = [];

    for (let i = 0; i < playerNames.length; i++) {
      const name = playerNames[i];
      const data = merged.get(name)!;

      setLoadingState((prev) => ({
        ...prev,
        progress: i + 1,
        currentPlayer: normalizePlayerName(name),
        phase: 'players',
      }));

      // Try fallback first
      const fallback = getPlayerFallback(name);
      if (fallback) {
        resolvedPlayers.push({
          id: `fallback_${i}`,
          name: normalizePlayerName(name),
          countryCode: data.code,
          goals: data.goals,
          ownGoals: data.ownGoals,
          yellowCards: data.yellowCards,
          redCards: data.redCards,
          club: fallback.club,
          clubLogo: null,
          league: fallback.league,
          photo: null,
        });
        // Update stats incrementally
        const currentPlayers = [...resolvedPlayers];
        setAllPlayers(currentPlayers);
        setLeagueStats(buildLeagueStats(currentPlayers));
        continue;
      }

      // Try Transfermarkt API
      let club = 'Unknown';
      let clubLogo: string | null = null;
      let league = 'Other';
      let photo: string | null = null;
      let playerId = `api_${i}`;

      try {
        const searchName = normalizePlayerName(name);
        const playerResult = await searchPlayer(searchName);

        if (playerResult?.results && playerResult.results.length > 0) {
          const best = playerResult.results[0];
          playerId = best.id;
          photo = best.image || null;

          if (best.club && best.club.name && best.club.name !== 'Retired') {
            club = best.club.name;
            clubLogo = best.club.image || null;

            if (best.club.id) {
              setLoadingState((prev) => ({ ...prev, phase: 'clubs' }));
              await delay(300);
              const clubProfile = await getClubProfile(best.club.id);
              if (clubProfile?.league?.name) {
                league = clubProfile.league.name;
              }
            }
          }
        }
      } catch {
        // API failed — use defaults
      }

      resolvedPlayers.push({
        id: playerId,
        name: normalizePlayerName(name),
        countryCode: data.code,
        goals: data.goals,
        ownGoals: data.ownGoals,
        yellowCards: data.yellowCards,
        redCards: data.redCards,
        club,
        clubLogo,
        league,
        photo,
      });

      const currentPlayers = [...resolvedPlayers];
      setAllPlayers(currentPlayers);
      setLeagueStats(buildLeagueStats(currentPlayers));

      // Rate limiting
      await delay(300);
    }

    setLoadingState({
      isLoading: false,
      progress: total,
      total,
      currentPlayer: '',
      phase: 'done',
    });
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    leagueStats,
    allPlayers,
    loadingState,
    totalGoals,
    totalCards,
    reload: loadData,
  };
}
