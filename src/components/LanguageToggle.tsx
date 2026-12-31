import { useI18n } from '../i18n';

export function LanguageToggle() {
  const { lang, toggleLang, t } = useI18n();
  return (
    <button
      type="button"
      className="lang-button"
      onClick={toggleLang}
      aria-label={t.a11y.switchLanguage}
      title={t.a11y.switchLanguage}
    >
      <span className={lang === 'ru' ? 'lang-active' : ''}>RU</span>
      <span className="lang-sep" aria-hidden="true">
        /
      </span>
      <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
    </button>
  );
}
