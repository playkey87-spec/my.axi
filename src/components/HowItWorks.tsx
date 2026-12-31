import { useI18n } from '../i18n';
import { Reveal } from './Reveal';

export function HowItWorks() {
  const { t } = useI18n();
  return (
    <section className="section section-tight" id="how" aria-labelledby="how-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.how.eyebrow}</span>
          <h2 id="how-title" className="section-title">
            {t.how.title}
          </h2>
          <p className="section-subtitle">{t.how.subtitle}</p>
        </Reveal>

        <ol className="steps">
          {t.how.steps.map((step, i) => (
            <Reveal key={step.num} as="li" className="step" delay={i * 90}>
              <div className="step-num">{step.num}</div>
              <div className="step-body">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
