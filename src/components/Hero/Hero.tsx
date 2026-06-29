import { useLanguage } from '../../i18n/useLanguage';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import type { LeagueStats } from '../../types';
import './Hero.css';

interface HeroProps {
  totalGoals: number;
  totalCards: number;
  leagueStats: LeagueStats[];
  playerCount: number;
}

export function Hero({ totalGoals, totalCards, leagueStats, playerCount }: HeroProps) {
  const { t } = useLanguage();

  return (
    <section className="hero animate-fade-in-up" id="hero">
      <div className="hero-glow" />
      <div className="hero-header">
        <div className="hero-badge">
          <span>⚽</span>
          FIFA World Cup 2026™
        </div>
        <LanguageSwitcher />
      </div>

      <h1 className="hero-title">
        <span className="icon">⚔️</span> {t('hero.title')}
      </h1>
      <p className="hero-description">{t('hero.description')}</p>

      <div className="hero-stats stagger-children">
        <div className="hero-stat">
          <span className="hero-stat-value">{totalGoals}</span>
          <span className="hero-stat-label">{t('hero.totalGoals')}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value purple">{playerCount}</span>
          <span className="hero-stat-label">{t('hero.totalPlayers')}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value gold">{leagueStats.length}</span>
          <span className="hero-stat-label">{t('hero.totalLeagues')}</span>
        </div>
        <div className="hero-stat">
          <span className="hero-stat-value red">{totalCards}</span>
          <span className="hero-stat-label">{t('hero.totalCards')}</span>
        </div>
      </div>
    </section>
  );
}
