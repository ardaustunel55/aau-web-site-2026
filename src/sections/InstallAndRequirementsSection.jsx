import { useEffect, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import siteInfo from '../data/site-info.json';
import statsData from '../data/statistics.json';

export default function InstallAndRequirementsSection({ t, totalApps }) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [copyCount, setCopyCount] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!copied && !copyFailed) return;
    const timer = setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, [copied, copyFailed, copyCount]);

  const handleCopy = async () => {
    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(siteInfo.installCommand);
      setCopied(true);
      setCopyCount((prev) => prev + 1);
    } catch {
      // Safe fallback for older/non-HTTPS clipboard contexts
      try {
        const textarea = document.createElement('textarea');
        textarea.value = siteInfo.installCommand;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          setCopied(true);
          setCopyCount((prev) => prev + 1);
        } else {
          setCopyFailed(true);
        }
      } catch {
        setCopyFailed(true);
      }
    }
  };

  const handleMouseMove = (e) => {
    if (window.innerWidth < 960) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relX * 7, y: relY * -6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const steps = Array.isArray(t.install.steps) ? t.install.steps : [];

  return (
    <section id="install" className="section section-alt install-highlight-section">
      <div className="container">
        <div className="install-layout">
          <div className="install-left-col">
            <div className="install-header">
              <span className="eyebrow">{t.install.eyebrow}</span>
              <h2 className="section-title">{t.install.title}</h2>
              <p className="section-subtitle">{t.install.subtitle}</p>
            </div>

            <div
              className="terminal-tilt-wrap"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1100px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
              }}
            >
              <div className={`terminal-box ${copied ? 'is-copied-glow' : ''}`}>
                <div className="terminal-header">
                  <div className="terminal-header-title">
                    <Terminal size={15} className="terminal-header-icon" aria-hidden="true" />
                    <span className="window-title">{t.install.terminalTitle}</span>
                  </div>
                  <div className="window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="terminal-body">
                  <div
                    key={`pulse-${copyCount}`}
                    className={`terminal-cmd-row ${copied ? 'is-copied-pulse' : ''}`}
                  >
                    <div
                      className="terminal-code-scroll"
                      onClick={handleCopy}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCopy();
                        }
                      }}
                      title={t.install.copy}
                      aria-label={t.install.copy}
                    >
                      <code className="terminal-code terminal-type-in">
                        <span className="tok-prompt" aria-hidden="true">PS&gt;</span>
                        <span className="tok-cmd">irm</span>
                        <span className="tok-url">
                          https://raw.githubusercontent.com/ardaustunel55/AAU_Kurulum_Asistani/master/Start-AAU.ps1
                        </span>
                        <span className="tok-pipe">|</span>
                        <span className="tok-cmd">iex</span>
                        <span className="terminal-cursor" aria-hidden="true" />
                      </code>
                    </div>

                    <button
                      type="button"
                      className={`copy-cmd-btn ${copied ? 'is-copied' : ''}`}
                      onClick={handleCopy}
                      aria-label={copied ? t.install.copied : t.install.copy}
                      title={copied ? t.install.copied : t.install.copy}
                    >
                      <span className="copy-icon-wrap" aria-hidden="true">
                        {copied ? <Check size={15} className="copy-check-pop" /> : <Copy size={15} />}
                      </span>
                      <span>{copied ? t.install.copied : t.install.copy}</span>
                    </button>
                  </div>

                  <div
                    className={`terminal-status-line ${copied ? 'is-success' : copyFailed ? 'is-error' : ''}`}
                    role="status"
                    aria-live="polite"
                  >
                    <span className="status-prompt" aria-hidden="true">&gt;</span>
                    <span>
                      {copied
                        ? t.install.copySuccess
                        : copyFailed
                        ? t.install.copyError
                        : t.install.terminalHint}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="setup-guide-card">
            <h3 className="setup-guide-title">{t.install.guideTitle}</h3>
            <ol className="setup-steps-list">
              {steps.map((step, index) => (
                <li key={step.title} className="setup-step-item">
                  <span className="setup-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="setup-step-copy">
                    <strong>{step.title}</strong>
                    <span>{step.desc}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="setup-meta-strip">
              <span>{totalApps || statsData.totalApps} {t.install.stats.apps}</span>
              <span aria-hidden="true">·</span>
              <span>{statsData.presetProfiles} {t.install.stats.profiles}</span>
              <span aria-hidden="true">·</span>
              <span>Win 10/11</span>
              <span aria-hidden="true">·</span>
              <span>{statsData.license}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
