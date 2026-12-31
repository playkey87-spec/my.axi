interface LogoProps {
  className?: string;
  /** Show the "AI" part of the wordmark. */
  showAi?: boolean;
}

/** Logo mark: white on dark theme, black on light theme. */
export function Logo({ className, showAi = true }: LogoProps) {
  return (
    <span className={`logo ${className ?? ''}`.trim()}>
      <span className="logo-mark" aria-hidden="true">
        <img
          className="logo-img logo-img-dark"
          src="/logo-white.webp"
          alt=""
          width={28}
          height={28}
          decoding="async"
        />
        <img
          className="logo-img logo-img-light"
          src="/logo-black.webp"
          alt=""
          width={28}
          height={28}
          decoding="async"
        />
      </span>
      <span className="logo-text">
        Axunor{showAi && <span className="logo-text-ai"> AI</span>}
      </span>
    </span>
  );
}
