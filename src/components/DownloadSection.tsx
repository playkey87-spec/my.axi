import type { ComponentType, SVGProps } from 'react';
import { useI18n } from '../i18n';
import { downloads, platformOrder, type PlatformId } from '../config/downloads';
import { Reveal } from './Reveal';
import {
  AppleIcon,
  DownloadIcon,
  LinuxIcon,
  WindowsIcon,
} from './Icons';

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
const platformIcons: Record<PlatformId, Icon> = {
  linux: LinuxIcon,
  windows: WindowsIcon,
  macos: AppleIcon,
};

export function DownloadSection() {
  const { t } = useI18n();
  const d = t.download;

  return (
    <section className="section" id="download" aria-labelledby="download-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{d.eyebrow}</span>
          <h2 id="download-title" className="section-title">
            {d.title}
          </h2>
          <p className="section-subtitle">{d.subtitle}</p>
        </Reveal>

        <div className="platform-grid">
          {platformOrder.map((id, i) => {
            const builds = downloads[id];
            const Icon = platformIcons[id];
            const hasBuilds = builds.length > 0;
            const allExperimental = hasBuilds && builds.every((b) => b.experimental);

            return (
              <Reveal key={id} as="article" className="platform-card" delay={i * 80}>
                <div className="platform-head">
                  <span className="platform-icon">
                    <Icon width={22} height={22} />
                  </span>
                  <div>
                    <h3 className="platform-name">{d.platforms[id]}</h3>
                    <span
                      className={`status-pill ${hasBuilds ? 'status-ok' : 'status-muted'} ${
                        allExperimental ? 'status-exp' : ''
                      }`.trim()}
                    >
                      <span className="status-dot" />
                      {hasBuilds
                        ? allExperimental
                          ? d.statusExperimental
                          : d.statusAvailable
                        : d.statusUnavailable}
                    </span>
                  </div>
                </div>

                {hasBuilds ? (
                  <ul className="build-list">
                    {builds.map((b) => (
                      <li key={b.url} className="build-row">
                        <div className="build-meta">
                          <span className="build-format">{b.format}</span>
                          {b.arch && (
                            <span className="build-detail">
                              {d.architecture}: {b.arch}
                            </span>
                          )}
                          {b.version && (
                            <span className="build-detail">
                              {d.version}: {b.version}
                            </span>
                          )}
                          {b.experimental && (
                            <span className="build-detail build-exp">{d.experimental}</span>
                          )}
                        </div>
                        <a
                          className="button button-primary button-small"
                          href={b.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <DownloadIcon width={15} height={15} />
                          <span>{d.downloadButton}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="platform-empty">
                    <p className="platform-empty-text">{d.noBuilds}</p>
                    <span className="button button-disabled" aria-disabled="true">
                      <DownloadIcon width={15} height={15} />
                      <span>{d.unavailableButton}</span>
                    </span>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
