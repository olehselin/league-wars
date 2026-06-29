import { useMemo } from 'react';
import { useLanguage } from '../../i18n/useLanguage';
import { countryCodeToFlag } from '../../utils/data';
import type { LeagueStats, PlayerWithLeague } from '../../types';
import './DisciplineChart.css';

interface DisciplineChartProps {
  leagueStats: LeagueStats[];
  allPlayers: PlayerWithLeague[];
}

export function DisciplineChart({ leagueStats, allPlayers }: DisciplineChartProps) {
  const { t } = useLanguage();

  const disciplineData = useMemo(() => {
    return leagueStats
      .map((l) => ({
        ...l,
        totalCards: l.totalYellowCards + l.totalRedCards,
      }))
      .filter((l) => l.totalCards > 0)
      .sort((a, b) => b.totalCards - a.totalCards);
  }, [leagueStats]);

  const redCardPlayers = useMemo(() => {
    return allPlayers
      .filter((p) => p.redCards > 0)
      .sort((a, b) => b.redCards - a.redCards);
  }, [allPlayers]);

  if (disciplineData.length === 0) return null;

  const maxCards = Math.max(...disciplineData.map((l) => l.totalCards), 1);

  return (
    <section className="discipline-chart section" id="discipline-chart">
      <div className="section-header">
        <h2 className="section-title">
          🟨 {t('discipline.title')}
        </h2>
        <p className="section-subtitle">{t('discipline.subtitle')}</p>
      </div>

      <div className="discipline-legend">
        <div className="discipline-legend-item">
          <span className="legend-color yellow" />
          {t('discipline.yellow')}
        </div>
        <div className="discipline-legend-item">
          <span className="legend-color red" />
          {t('discipline.red')}
        </div>
      </div>

      <div className="discipline-grid">
        <div className="discipline-bars stagger-children">
          {disciplineData.map((league, index) => {
            const totalWidth = (league.totalCards / maxCards) * 100;
            const yellowPct =
              league.totalCards > 0
                ? (league.totalYellowCards / league.totalCards) * totalWidth
                : 0;
            const redPct =
              league.totalCards > 0
                ? (league.totalRedCards / league.totalCards) * totalWidth
                : 0;

            return (
              <div
                className="discipline-bar-item"
                key={league.name}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="discipline-bar-league">
                  <span
                    className="discipline-bar-dot"
                    style={{ background: league.color }}
                  />
                  <span>{league.name}</span>
                </div>

                <div className="discipline-bar-track">
                  {league.totalYellowCards > 0 && (
                    <div
                      className="discipline-bar-yellow"
                      style={{
                        width: `${yellowPct}%`,
                        animationDelay: `${index * 0.06 + 0.2}s`,
                      }}
                    >
                      {league.totalYellowCards > 1 ? league.totalYellowCards : ''}
                    </div>
                  )}
                  {league.totalRedCards > 0 && (
                    <div
                      className="discipline-bar-red"
                      style={{
                        width: `${redPct}%`,
                        animationDelay: `${index * 0.06 + 0.3}s`,
                      }}
                    >
                      {league.totalRedCards > 0 ? league.totalRedCards : ''}
                    </div>
                  )}
                </div>

                <div className="discipline-bar-count">
                  {league.totalCards}
                </div>
              </div>
            );
          })}
        </div>

        {redCardPlayers.length > 0 && (
          <div className="discipline-red-cards">
            <div className="discipline-red-title">
              🟥 {t('discipline.red')} ({redCardPlayers.length})
            </div>
            <div className="red-card-list">
              {redCardPlayers.map((player) => (
                <div className="red-card-item" key={player.id}>
                  <span className="red-card-icon">
                    {countryCodeToFlag(player.countryCode)}
                  </span>
                  <span className="red-card-name">{player.name}</span>
                  <span className="red-card-meta">
                    {player.club} · {player.league}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
