import { useLanguage } from '../../i18n/useLanguage';
import { countryCodeToFlag, getLeagueColor } from '../../utils/data';
import type { PlayerWithLeague } from '../../types';
import './PlayerCard.css';

interface PlayerCardProps {
  player: PlayerWithLeague;
  rank?: number;
  showGoals?: boolean;
  showCards?: boolean;
}

export function PlayerCard({ player, rank, showGoals = true, showCards = false }: PlayerCardProps) {
  const { t } = useLanguage();
  const leagueColor = getLeagueColor(player.league);
  const flag = countryCodeToFlag(player.countryCode);

  const rankClass = rank === 1 ? 'top-1' : rank === 2 ? 'top-2' : rank === 3 ? 'top-3' : '';

  return (
    <div
      className="player-card"
      style={{ '--player-league-color': leagueColor.color } as React.CSSProperties}
      id={`player-${player.id}`}
    >
      {rank !== undefined && (
        <div className={`player-rank ${rankClass}`}>{rank}</div>
      )}

      <div className="player-avatar">
        {player.photo ? (
          <img src={player.photo} alt={player.name} loading="lazy" />
        ) : (
          flag
        )}
      </div>

      <div className="player-info">
        <div className="player-name">
          <span className="flag">{flag}</span>
          {player.name}
        </div>
        <div className="player-club">
          {player.clubLogo && (
            <img
              src={player.clubLogo}
              alt={player.club}
              className="player-club-logo"
              loading="lazy"
            />
          )}
          {player.club}
        </div>
      </div>

      <span className="player-league-badge">{player.league}</span>

      <div className="player-stats">
        {showGoals && player.goals > 0 && (
          <div className="player-stat-item">
            <span className="player-stat-number goals">{player.goals}</span>
            <span className="player-stat-label">⚽ {t('scorers.goals')}</span>
          </div>
        )}
        {showCards && (player.yellowCards > 0 || player.redCards > 0) && (
          <>
            {player.yellowCards > 0 && (
              <div className="player-stat-item">
                <span className="player-stat-number yellow">{player.yellowCards}</span>
                <span className="player-stat-label">🟨</span>
              </div>
            )}
            {player.redCards > 0 && (
              <div className="player-stat-item">
                <span className="player-stat-number red">{player.redCards}</span>
                <span className="player-stat-label">🟥</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
