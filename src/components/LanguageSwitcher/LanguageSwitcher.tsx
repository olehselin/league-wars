import { useLanguage } from '../../i18n/useLanguage';
import './LanguageSwitcher.css';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-switcher" id="language-switcher">
      <button
        className={`language-btn ${language === 'uk' ? 'active' : ''}`}
        onClick={() => setLanguage('uk')}
        aria-label="Українська"
      >
        <span className="flag">🇺🇦</span>
        UA
      </button>
      <button
        className={`language-btn ${language === 'en' ? 'active' : ''}`}
        onClick={() => setLanguage('en')}
        aria-label="English"
      >
        <span className="flag">🇬🇧</span>
        EN
      </button>
    </div>
  );
}
