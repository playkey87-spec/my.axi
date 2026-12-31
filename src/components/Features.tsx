import type { ComponentType, SVGProps } from 'react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';
import { AgentIcon, ChatIcon, CursorIcon, VoiceIcon } from './Icons';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
const icons: Icon[] = [ChatIcon, VoiceIcon, AgentIcon, CursorIcon];

export function Features() {
  const { t } = useI18n();
  return (
    <section className="section" id="features" aria-labelledby="features-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.features.eyebrow}</span>
          <h2 id="features-title" className="section-title">
            {t.features.title}
          </h2>
          <p className="section-subtitle">{t.features.subtitle}</p>
        </Reveal>

        <div className="feature-grid">
          {t.features.items.map((item, i) => {
            const Icon = icons[i] ?? ChatIcon;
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
