import { useEffect, useState } from 'react';
import { api } from '../api';
import { ENTITIES } from '../config';
import type { Route } from '../App';

export default function Dashboard({ go }: { go: (r: Route) => void }) {
  const [counts, setCounts] = useState<Record<string, { total: number; published?: number }> | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.counts()
      .then(setCounts)
      .catch((err) => setError(err instanceof Error ? err.message : 'Could not load counts.'));
  }, []);

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="eyebrow">SKD India · Content Management</div>
          <h1>Dashboard</h1>
          <div className="rule" />
        </div>
      </div>
      <p className="muted">
        Content shown on the website is the published, verified content. Drafts and unverified
        records never appear on the site. After publishing a change, rebuild the website
        (<code>npm run build</code>) for it to go live.
      </p>
      {error && <div className="error">{error}</div>}
      <div className="grid" style={{ marginTop: 24 }}>
        {ENTITIES.map((e) => {
          const c = counts?.[e.key];
          return (
            <div
              key={e.key}
              className="stat-card"
              role="button"
              tabIndex={0}
              onClick={() => go({ view: 'entity', entity: e.key })}
              onKeyDown={(ev) => { if (ev.key === 'Enter') go({ view: 'entity', entity: e.key }); }}
            >
              <div className="num">
                {c ? c.total : '—'}
                {c && c.published !== undefined && <small> / {c.published} live</small>}
              </div>
              <div className="lbl">{e.plural}</div>
            </div>
          );
        })}
      </div>
      <div className="card" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 26, marginBottom: 8 }}>Quick links</h2>
        <p className="muted small" style={{ marginTop: 0 }}>
          The public site reads its content from this CMS at build time. The API health check is
          at <code>/health</code> and the full published feed at <code>/api/content</code>.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a className="btn ghost" href="/api/content" target="_blank" rel="noreferrer">View published content (JSON)</a>
          <a className="btn ghost" href="/health" target="_blank" rel="noreferrer">Health check</a>
        </div>
      </div>
    </div>
  );
}
