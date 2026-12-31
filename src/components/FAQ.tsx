import { useId, useState } from 'react';
import { useI18n } from '../i18n';
import { Reveal } from './Reveal';
import { ChevronDownIcon } from './Icons';

export function FAQ() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="section section-tight" id="faq" aria-labelledby="faq-title">
      <div className="container faq-container">
        <Reveal className="section-head">
          <span className="eyebrow">{t.faq.eyebrow}</span>
          <h2 id="faq-title" className="section-title">
            {t.faq.title}
          </h2>
          <p className="section-subtitle">{t.faq.subtitle}</p>
        </Reveal>

        <Reveal className="faq-list">
          {t.faq.items.map((item, i) => {
            const isOpen = openIndex === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`.trim()}>
                <h3 className="faq-question">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <ChevronDownIcon className="faq-chevron" width={18} height={18} />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p className="faq-answer">{item.a}</p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
