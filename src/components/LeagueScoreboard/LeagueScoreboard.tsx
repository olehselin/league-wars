import { useLanguage } from '../../i18n/useLanguage';
import { countryCodeToFlag } from '../../utils/data';
import type { LeagueStats } from '../../types';
import './LeagueScoreboard.css';

interface LeagueScoreboardProps {
  leagueStats: LeagueStats[];
}

export function LeagueScoreboard({ leagueStats }: LeagueScoreboardProps) {
  const { t } = useLanguage();

  if (leagueStats.length === 0) return null;

  const maxGoals = Math.max(...leagueStats.map((l) => l.totalGoals), 1);

  return (
    <section className="league-scoreboard section" id="league-scoreboard">
      <div className="section-header">
        <h2 className="section-title">
          🏆 {t('scoreboard.title')}
        </h2>
      </div>

      <div className="scoreboard-list stagger-children">
        {leagueStats.map((league, index) => {
          const percent = (league.totalGoals / maxGoals) * 100;
          const posClass = index === 0 ? 'pos-1' : index === 1 ? 'pos-2' : index === 2 ? 'pos-3' : '';

          return (
            <div
              className="scoreboard-item"
              key={league.name}
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div className={`scoreboard-position ${posClass}`}>
                {index + 1}
              </div>

              <div className="scoreboard-league-info">
                <div className="scoreboard-league-name">
                  <span
                    className="scoreboard-league-dot"
                    style={{ background: league.color }}
                  />
                  {league.name}
                </div>
                <div className="scoreboard-league-meta">
                  {league.playerCount} {t('league.players')}
                </div>
              </div>

              <div className="scoreboard-bar-wrapper">
                <div className="scoreboard-bar-track">
                  <div
                    className="scoreboard-bar-fill"
                    style={{
                      width: `${percent}%`,
                      background: league.gradient,
                      animationDelay: `${index * 0.08 + 0.2}s`,
                    }}
                  >
                    <span className="scoreboard-bar-value">
                      {league.totalGoals}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="scoreboard-goals-count"
                style={{ color: league.color }}
              >
                {league.totalGoals}
              </div>

              {league.topScorer && (
                <div className="scoreboard-top-scorer">
                  <div className="scoreboard-top-scorer-avatar">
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
                  <div className="scoreboard-top-scorer-info">
                    <span className="scoreboard-top-scorer-name">
                      {league.topScorer.name}
                    </span>
                    <span className="scoreboard-top-scorer-goals">
                      {league.topScorer.goals} {t('scoreboard.goals')}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
