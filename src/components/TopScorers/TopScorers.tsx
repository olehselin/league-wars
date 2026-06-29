import { useState, useMemo } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { PlayerCard } from '../PlayerCard/PlayerCard';
import type { LeagueStats, PlayerWithLeague } from '../../types';
import './TopScorers.css';

interface TopScorersProps {
  leagueStats: LeagueStats[];
  allPlayers: PlayerWithLeague[];
}

export function TopScorers({ leagueStats, allPlayers }: TopScorersProps) {
  const { t } = useLanguage();
  const [activeLeague, setActiveLeague] = useState<string>('all');

  const filteredPlayers = useMemo(() => {
    const players = activeLeague === 'all'
      ? allPlayers
      : allPlayers.filter((p) => p.league === activeLeague);

    return players
      .filter((p) => p.goals > 0)
      .sort((a, b) => b.goals - a.goals);
  }, [allPlayers, activeLeague]);

  if (allPlayers.length === 0) return null;

  return (
    <section className="top-scorers section" id="top-scorers">
      <div className="section-header">
        <h2 className="section-title">
          👟 {t('scorers.title')}
        </h2>
      </div>

      <div className="scorers-tabs">
        <button
          className={`scorers-tab ${activeLeague === 'all' ? 'active' : ''}`}
          onClick={() => setActiveLeague('all')}
        >
          ⚽ {t('scorers.all')}
          <span className="tab-count">
            {allPlayers.filter((p) => p.goals > 0).length}
          </span>
        </button>
        {leagueStats
          .filter((l) => l.totalGoals > 0)
          .map((league) => (
            <button
              key={league.name}
              className={`scorers-tab ${activeLeague === league.name ? 'active' : ''}`}
              onClick={() => setActiveLeague(league.name)}
            >
              <span
                className="tab-dot"
                style={{ background: league.color }}
              />
              {league.name}
              <span className="tab-count">{league.totalGoals}</span>
            </button>
          ))}
      </div>

      <div className="scorers-list stagger-children">
        {filteredPlayers.length > 0 ? (
          filteredPlayers.map((player, index) => (
            <PlayerCard
              key={player.id}
              player={player}
              rank={index + 1}
              showGoals
            />
          ))
        ) : (
          <div className="scorers-empty">{t('league.noData')}</div>
        )}
      </div>
    </section>
  );
}
