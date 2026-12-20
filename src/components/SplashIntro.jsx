import { useEffect, useState } from 'react';
import siteInfo from '../data/site-info.json';

export default function SplashIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden';

    const fadeTimer = setTimeout(() => {
      setLeaving(true);
      document.body.style.overflow = '';
    }, 1050);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1520);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = '';
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`splash-overlay ${leaving ? 'is-leaving' : ''}`}
      aria-hidden="true"
    >
      <div className="splash-ambient" />

      <div className="splash-stage">
        <div className="splash-logo-shell">
          <span className="splash-ring splash-ring-outer" />
          <span className="splash-ring splash-ring-spin" />
          <img
            className="splash-logo"
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt=""
            width="96"
            height="96"
          />
        </div>

        <div className="splash-copy">
          <span className="splash-title">{siteInfo.appName}</span>
          <span className="splash-progress">
            <span className="splash-progress-bar" />
          </span>
        </div>
      </div>
    </div>
  );
}
