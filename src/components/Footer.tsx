import { useI18n } from '../i18n';
import { Logo } from './Logo';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const links = [
    { href: '#features', label: t.nav.features },
    { href: '#how', label: t.nav.how },
    { href: '#download', label: t.nav.download },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#top" className="brand" aria-label="Axunor AI">
            <Logo />
          </a>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="footer-note">{t.footer.note}</p>
        </div>

        <nav className="footer-col" aria-label={t.a11y.primaryNav}>
          <h2 className="footer-title">{t.footer.sectionsTitle}</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2 className="footer-title">{t.footer.productTitle}</h2>
          <ul>
            {t.features.items.map((item) => (
              <li key={item.name}>
                <span className="footer-static">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {t.footer.rights}
        </span>
      </div>
    </footer>
  );
}
