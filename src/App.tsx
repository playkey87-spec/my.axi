import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductPreview } from './components/ProductPreview';
import { Features } from './components/Features';
import { Principles } from './components/Principles';
import { HowItWorks } from './components/HowItWorks';
import { DownloadSection } from './components/DownloadSection';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';
import { useI18n } from './i18n';

function PreviewSection() {
  const { t } = useI18n();
  const p = t.preview;
  return (
    <section className="section section-tight preview-section" id="preview" aria-labelledby="preview-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{p.eyebrow}</span>
          <h2 id="preview-title" className="section-title">
            {p.title}
          </h2>
          <p className="section-subtitle">{p.subtitle}</p>
        </Reveal>
        <Reveal className="preview-stage">
          <ProductPreview />
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const { t } = useI18n();
  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <PreviewSection />
        <Features />
        <Principles />
        <HowItWorks />
        <DownloadSection />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
