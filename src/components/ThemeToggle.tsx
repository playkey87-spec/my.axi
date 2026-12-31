import { useI18n } from '../i18n';
import { useTheme, type Theme } from '../theme/ThemeProvider';
import { MoonIcon, SunIcon } from './Icons';

export function ThemeToggle() {
  const { t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  const label = theme === 'dark' ? t.a11y.themeDark : t.a11y.themeLight;
  const Icon = theme === 'dark' ? MoonIcon : SunIcon;

  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggleTheme}
      aria-label={`${t.a11y.switchTheme}: ${label}`}
      title={label}
    >
      <Icon width={18} height={18} />
    </button>
  );
}

export type { Theme };
