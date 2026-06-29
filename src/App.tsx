import { useLeagueData } from './hooks/useLeagueData';
import { useLanguage } from './i18n/useLanguage';
import { Hero } from './components/Hero/Hero';
import { LoadingProgress } from './components/LoadingProgress/LoadingProgress';
import { LeagueScoreboard } from './components/LeagueScoreboard/LeagueScoreboard';
import { TopScorers } from './components/TopScorers/TopScorers';
import { DisciplineChart } from './components/DisciplineChart/DisciplineChart';
import { LeagueCard } from './components/LeagueCard/LeagueCard';
import './App.css';

function App() {
  const { leagueStats, allPlayers, loadingState, totalGoals, totalCards } = useLeagueData();
  const { t } = useLanguage();

  return (
    <div className="app">
      <div className="app-content">
        <Hero
          totalGoals={totalGoals}
          totalCards={totalCards}
          leagueStats={leagueStats}
          playerCount={allPlayers.length}
        />

        <LoadingProgress loadingState={loadingState} />

        {leagueStats.length > 0 && (
          <>
            <LeagueScoreboard leagueStats={leagueStats} />

            <section className="league-cards-section section" id="league-cards">
              <div className="section-header">
                <h2 className="section-title">
                  🌍 {t('hero.totalLeagues')}
                </h2>
              </div>
              <div className="league-cards-grid stagger-children">
                {leagueStats.map((league) => (
                  <LeagueCard key={league.name} league={league} />
                ))}
              </div>
            </section>

            <TopScorers leagueStats={leagueStats} allPlayers={allPlayers} />

            <DisciplineChart leagueStats={leagueStats} allPlayers={allPlayers} />
          </>
        )}

        <footer className="footer">
          <p>
            ⚔️ {t('hero.title')} — {t('hero.subtitle')} · {t('footer.data')}:{' '}
            <a
              href="https://26worldcup.github.io"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('footer.source')}
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
