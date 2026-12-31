import { useI18n } from '../i18n';
import {
  AgentIcon,
  ChatIcon,
  CheckIcon,
  CursorIcon,
  MicIcon,
  SendIcon,
  SettingsIcon,
  SidebarIcon,
} from './Icons';

interface ProductPreviewProps {
  /** Compact version is used in the hero as a decorative preview. */
  compact?: boolean;
}

export function ProductPreview({ compact = false }: ProductPreviewProps) {
  const { t } = useI18n();
  const p = t.preview;

  const figureProps = compact
    ? { 'aria-hidden': true as const }
    : { role: 'img' as const, 'aria-label': t.a11y.previewAlt };

  return (
    <figure className={`preview-window ${compact ? 'preview-compact' : ''}`.trim()} {...figureProps}>
      <div className="preview-topbar" aria-hidden="true">
        <span className="preview-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="preview-title">Axunor AI</span>
        <span className="preview-badges">
          {!compact && <span className="pill pill-soft">{p.conceptBadge}</span>}
          <span className="pill">
            <span className="status-dot" />
            {p.demoBadge}
          </span>
        </span>
      </div>

      <div className="preview-body" aria-hidden="true">
        <aside className="preview-sidebar">
          <div className="preview-side-head">
            <span className="preview-side-logo">
              <SidebarIcon width={14} height={14} />
              {p.modesLabel}
            </span>
            <div className="preview-mode-grid">
              {[
                { title: p.settings, Icon: SettingsIcon },
                { title: 'Axent', Icon: AgentIcon },
                { title: 'Axray', Icon: CursorIcon },
                { title: 'Axi Chat', Icon: ChatIcon },
              ].map(({ title, Icon }, i) => (
                <span
                  key={title}
                  className={`mode-button ${i === 3 ? 'is-active' : ''}`.trim()}
                  title={title}
                >
                  <Icon width={13} height={13} />
                </span>
              ))}
            </div>
          </div>
          <ul className="preview-chats">
            {p.chats.map((chat, i) => (
              <li key={chat} className={i === 0 ? 'is-active' : ''}>
                <span className="chat-dot" />
                <span className="chat-name">{chat}</span>
              </li>
            ))}
          </ul>
          <div className="preview-side-foot">
            <span className="preview-account-mark" aria-hidden="true">
              <img
                className="preview-account-logo preview-account-logo-dark"
                src="/logo-white.webp"
                alt=""
                width={16}
                height={16}
                decoding="async"
              />
              <img
                className="preview-account-logo preview-account-logo-light"
                src="/logo-black.webp"
                alt=""
                width={16}
                height={16}
                decoding="async"
              />
            </span>
            <span>{p.account}</span>
          </div>
        </aside>

        <div className="preview-main">
          <div className="preview-messages">
            <div className="msg msg-user">
              <span className="msg-role">{p.userRole}</span>
              <div className="msg-bubble">{p.userMessage}</div>
            </div>
            <div className="msg msg-assistant">
              <span className="msg-role">
                {p.assistantRole}
                <span className="msg-role-dot" />
              </span>
              <div className="msg-bubble">{p.assistantMessage}</div>
            </div>
            {!compact && (
              <div className="msg msg-indicator">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            )}
          </div>

          <div className="preview-input">
            <span className="preview-input-placeholder">{p.inputPlaceholder}</span>
            <span className="preview-input-actions">
              <span className="input-icon">
                <MicIcon width={15} height={15} />
              </span>
              <span className="input-send">
                <SendIcon width={14} height={14} />
              </span>
            </span>
          </div>
          {!compact && (
            <div className="preview-hint">
              <CheckIcon width={13} height={13} />
              {p.inputHint}
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}
