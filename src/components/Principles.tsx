import type { ComponentType, SVGProps } from 'react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';
import { BoltIcon, CpuIcon, FeatherIcon, ShieldIcon } from './Icons';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
const icons: Icon[] = [ShieldIcon, FeatherIcon, BoltIcon, CpuIcon];

export function Principles() {
  const { t } = useI18n();
  return (
    <section className="section" id="principles" aria-labelledby="principles-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.principles.eyebrow}</span>
          <h2 id="principles-title" className="section-title">
            {t.principles.title}
          </h2>
          <p className="section-subtitle">{t.principles.subtitle}</p>
        </Reveal>

        <div className="feature-grid">
          {t.principles.items.map((item, i) => {
            const Icon = icons[i] ?? ShieldIcon;
            return (
              <Reveal key={item.name} as="article" className="feature-card" delay={i * 70}>
                <div className="feature-top">
                  <span className="feature-icon">
                    <Icon width={20} height={20} />
                  </span>
                  <span className="pill pill-soft">{item.tag}</span>
                </div>
                <h3 className="feature-name">{item.name}</h3>
                <p className="feature-text">{item.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
