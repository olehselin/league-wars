import { useLanguage } from '../../i18n/useLanguage';
import type { LoadingState } from '../../types';
import './LoadingProgress.css';

interface LoadingProgressProps {
  loadingState: LoadingState;
}

export function LoadingProgress({ loadingState }: LoadingProgressProps) {
  const { t } = useLanguage();
  const { isLoading, progress, total, currentPlayer, phase } = loadingState;

  if (!isLoading && phase === 'done') return null;

  const percent = total > 0 ? Math.round((progress / total) * 100) : 0;

  const phaseText = (() => {
    switch (phase) {
      case 'stats':
        return t('loading.stats');
      case 'players':
        return t('loading.players');
      case 'clubs':
        return t('loading.clubs');
      case 'done':
        return t('loading.done');
      default:
        return t('loading.title');
    }
  })();

  return (
    <div className="loading-progress" id="loading-progress">
      <div className="loading-container">
        <div className="loading-icon">⏳</div>
        <div className="loading-title">{t('loading.title')}</div>

        <div className="loading-bar-wrapper">
          <div
            className="loading-bar"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="loading-status">
          <div className="loading-phase">
            {phase !== 'done' && <span className="dot" />}
            <span className={phase === 'done' ? 'loading-done' : ''}>
              {phaseText}
            </span>
          </div>
          <span>
            {progress} {t('loading.of')} {total}
          </span>
        </div>

        {currentPlayer && (
          <div className="loading-player">{currentPlayer}</div>
        )}
      </div>
    </div>
  );
}
