import { ArrowLeft } from 'lucide-react';

export default function NotFound({ t }) {
  return (
    <main className="not-found-page">
      <div className="container">
        <div className="not-found-code">404</div>
        <h1 className="section-title">{t.notFound.title}</h1>
        <p className="section-subtitle" style={{ margin: '0 auto 24px', maxWidth: '460px' }}>
          {t.notFound.description}
        </p>
        <a className="btn btn-primary" href={import.meta.env.BASE_URL}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>{t.notFound.backHome}</span>
        </a>
      </div>
    </main>
  );
}
