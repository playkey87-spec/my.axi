import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons';

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = [
    { href: '#features', label: t.nav.features },
    { href: '#how', label: t.nav.how },
    { href: '#download', label: t.nav.download },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Axunor AI" onClick={() => setOpen(false)}>
          <Logo showAi={false} />
        </a>

        <nav className="desktop-nav" aria-label={t.a11y.primaryNav}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageToggle />
          <ThemeToggle />
          <a href="#download" className="button button-primary button-small header-cta">
            <DownloadIcon width={16} height={16} />
            <span>{t.nav.cta}</span>
          </a>
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <CloseIcon width={18} height={18} /> : <MenuIcon width={18} height={18} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="container mobile-nav" aria-label={t.a11y.mobileNav}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a
            href="#download"
            className="button button-primary mobile-cta"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <DownloadIcon width={16} height={16} />
            <span>{t.hero.primaryCta}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
