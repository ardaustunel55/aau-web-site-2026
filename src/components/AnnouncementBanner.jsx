import announcementsData from '../data/announcements.json';
import { sanitizeExternalUrl } from '../utils/urlSecurity';

export default function AnnouncementBanner({ lang }) {
  const list = Array.isArray(announcementsData?.announcements)
    ? announcementsData.announcements.filter((item) => item && item.active !== false)
    : [];

  if (list.length === 0) return null;

  const current = list[0];
  const typeClass =
    current.type === 'warning' || current.type === 'maintenance'
      ? 'type-warning'
      : current.type === 'error' || current.type === 'issue'
      ? 'type-error'
      : '';

  const label = current.badge?.[lang] || current.badge?.tr || current.type || 'Info';
  const message = current.message?.[lang] || current.message?.tr || current.message?.en || '';
  if (!message) return null;

  const safeLink = sanitizeExternalUrl(current.link);

  return (
    <div className={`announcement-bar ${typeClass}`} role="region" aria-label={label}>
      <div className="container announcement-inner">
        <span className="announcement-badge">{label}</span>
        <span>{message}</span>
        {safeLink && (
          <a href={safeLink} target="_blank" rel="noopener noreferrer">
            {current.linkText?.[lang] || current.linkText?.tr || 'Detaylar'}
          </a>
        )}
      </div>
    </div>
  );
}
