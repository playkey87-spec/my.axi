import { useI18n } from '../i18n';
import { ProductPreview } from './ProductPreview';
import { ArrowDownIcon, ArrowRightIcon, DownloadIcon } from './Icons';

export function Hero() {
  const { t } = useI18n();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="badge">
            <span className="badge-dot" aria-hidden="true" />
            {t.hero.badge}
          </span>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">{t.hero.titleLine1}</span>
            <span className="hero-title-line hero-title-muted">{t.hero.titleLine2}</span>
          </h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-cta">
            <a href="#download" className="button button-primary button-large">
              <DownloadIcon width={18} height={18} />
              <span>{t.hero.primaryCta}</span>
            </a>
            <a href="#features" className="button button-ghost button-large">
              <span>{t.hero.secondaryCta}</span>
              <ArrowDownIcon width={16} height={16} />
            </a>
          </div>
          <p className="hero-note">
            <ArrowRightIcon width={14} height={14} aria-hidden="true" />
            <span>{t.hero.note}</span>
          </p>
        </div>

        <div className="hero-visual">
          <ProductPreview compact />
        </div>
      </div>
    </section>
  );
}
