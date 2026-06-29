import { useLanguage } from '../../i18n/useLanguage';
import { countryCodeToFlag } from '../../utils/data';
import type { LeagueStats } from '../../types';
import './LeagueCard.css';

interface LeagueCardProps {
  league: LeagueStats;
}

export function LeagueCard({ league }: LeagueCardProps) {
  const { t } = useLanguage();

  return (
    <div className="league-card" id={`league-${league.name.replace(/\s+/g, '-').toLowerCase()}`}>
      <div
        className="league-card-header"
        style={{
          '--header-gradient': league.gradient,
        } as React.CSSProperties}
      >
        <style>{`
          #league-${league.name.replace(/\s+/g, '-').toLowerCase()} .league-card-header::before {
            background: ${league.gradient};
          }
        `}</style>

        <div className="league-card-name">
          <span
            className="league-card-color-bar"
            style={{ background: league.color }}
          />
          {league.name}
        </div>

        <div className="league-card-stats">
          <div className="league-card-stat">
            <div className="league-card-stat-value goals">
              {league.totalGoals}
            </div>
            <div className="league-card-stat-label">
              ⚽ {t('league.goals')}
            </div>
          </div>
          <div className="league-card-stat">
            <div className="league-card-stat-value yellow">
              {league.totalYellowCards}
            </div>
            <div className="league-card-stat-label">
              🟨 {t('discipline.yellowCards')}
            </div>
          </div>
          <div className="league-card-stat">
            <div className="league-card-stat-value red">
              {league.totalRedCards}
            </div>
            <div className="league-card-stat-label">
              🟥 {t('discipline.redCards')}
            </div>
          </div>
        </div>
      </div>

      {league.topScorer && (
        <div className="league-card-top-scorer">
          <span className="league-card-scorer-label">
            {t('league.topScorer')}
          </span>
          <div className="league-card-scorer-avatar">
            {league.topScorer.photo ? (
              <img
                src={league.topScorer.photo}
                alt={league.topScorer.name}
                loading="lazy"
              />
            ) : (
              countryCodeToFlag(league.topScorer.countryCode)
            )}
          </div>
          <div className="league-card-scorer-info">
            <div className="league-card-scorer-name">
              {countryCodeToFlag(league.topScorer.countryCode)}{' '}
              {league.topScorer.name}
            </div>
            <div className="league-card-scorer-goals">
              {league.topScorer.goals} {t('scorers.goals')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
