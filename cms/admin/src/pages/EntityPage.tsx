import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { entityConfig, type Field } from '../config';
import { extractYouTubeId, youTubeThumbnail } from '../youtube';

type Row = Record<string, unknown>;

function asText(v: unknown): string {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  return '';
}

function listToText(v: unknown): string {
  if (Array.isArray(v)) return v.map((x) => (typeof x === 'string' ? x : String(x))).join('\n');
  if (typeof v === 'string') {
    const t = v.trim();
    if (t.startsWith('[')) {
      try {
        const p = JSON.parse(t);
        return Array.isArray(p) ? p.map((x) => (typeof x === 'string' ? x : String(x))).join('\n') : t;
      } catch {
        return t;
      }
    }
    return t;
  }
  return '';
}

function pairsToText(v: unknown): string {
  if (Array.isArray(v)) {
    return v
      .map((x) => {
        if (x && typeof x === 'object') {
          const o = x as Record<string, unknown>;
          return `${asText(o.label)} | ${asText(o.value)}`.trim();
        }
        return String(x);
      })
      .join('\n');
  }
  return listToText(v);
}

function textToList(t: string): string[] {
  return t.split('\n').map((s) => s.trim()).filter(Boolean);
}

function textToPairs(t: string): { label: string; value: string }[] {
  return t
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split('|');
      return { label: label.trim(), value: rest.join('|').trim() };
    });
}

function displayValue(row: Row, key: string, lookup: Record<string, string>): string {
  const v = row[key];
  if (v === null || v === undefined || v === '') return '—';
  if (key === 'companyId' || key === 'projectId') return lookup[String(v)] || `#${String(v)}`;
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  if (typeof v === 'number') return v === 1 && (key === 'verified' || key === 'published' || key === 'approved' || key === 'permission' || key === 'featured' || key === 'wordmark' || key === 'websiteVerified' || key === 'externalLink' || key === 'isDemo') ? 'Yes' : String(v);
  if (typeof v === 'number') return String(v);
  return String(v);
}

export default function EntityPage({ entity }: { entity: string }) {
  const cfg = entityConfig(entity);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState<Row | null | undefined>(undefined); // undefined = list, null = new, Row = edit
  const [options, setOptions] = useState<Record<string, Row[]>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [list, companies, projects] = await Promise.all([
        api.list(entity),
        entity === 'companies' ? Promise.resolve([] as Row[]) : api.list('companies').catch(() => [] as Row[]),
        entity === 'projects' ? Promise.resolve([] as Row[]) : api.list('projects').catch(() => [] as Row[]),
      ]);
      setRows(list);
      setOptions({ companies, projects });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load records.');
    } finally {
      setLoading(false);
    }
  }, [entity]);

  useEffect(() => {
    load();
  }, [load]);

  const lookup = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of options.companies || []) map[String(c.id)] = String(c.name ?? c.orgName ?? '');
    for (const p of options.projects || []) map[String(p.id)] = String(p.title ?? '');
    return map;
  }, [options]);
  const imageFields = cfg.fields.filter((field) => field.type === 'image');

  async function remove(row: Row) {
    const name = String(row.name ?? row.title ?? row.orgName ?? row.customerName ?? row.id);
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await api.remove(entity, row.id as number);
      setNotice(`Deleted "${name}".`);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  }

  if (editing !== undefined) {
    return (
      <EntityForm
        cfg={cfg}
        initial={editing}
        options={options}
        onCancel={() => setEditing(undefined)}
        onSaved={(msg) => { setEditing(undefined); setNotice(msg); load(); }}
        onError={setError}
      />
    );
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="eyebrow">SKD India · CMS</div>
          <h1>{cfg.plural}</h1>
          <div className="rule" />
        </div>
        <button className="btn gold" onClick={() => setEditing(null)}>+ New {cfg.label}</button>
      </div>
      {notice && <div className="success">{notice}</div>}
      {error && <div className="error">{error}</div>}
      {loading ? (
        <p className="muted">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="empty">
          No {cfg.plural.toLowerCase()} yet.
          <div style={{ marginTop: 16 }}>
            <button className="btn" onClick={() => setEditing(null)}>Add the first one</button>
          </div>
        </div>
      ) : (
        <table className="tbl">
          <thead>
            <tr>
              {imageFields.length > 0 && <th>Images</th>}
              {cfg.columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={String(row.id)}>
                {imageFields.length > 0 && (
                  <td>
                    <div className="image-thumbnails">
                      {imageFields.map((field) => {
                        const url = asText(row[field.key]).trim();
                        return url && <ImagePreview key={`${field.key}:${url}`} url={url} label={field.label} thumbnail />;
                      })}
                    </div>
                  </td>
                )}
                {cfg.columns.map((c) => (
                  <td key={c.key}>
                    {c.key === 'status' || c.key === 'kind' || c.key === 'role' || c.key === 'type' ? (
                      <span className="badge">{displayValue(row, c.key, lookup)}</span>
                    ) : (c.key === 'published' || c.key === 'verified' || c.key === 'approved' || c.key === 'permission' || c.key === 'featured' || c.key === 'wordmark') ? (
                      <span className={`badge ${row[c.key] ? 'pub' : 'draft'}`}>{row[c.key] ? 'Yes' : 'No'}</span>
                    ) : (
                      displayValue(row, c.key, lookup)
                    )}
                  </td>
                ))}
                <td className="actions">
                  <button onClick={() => setEditing(row)}>Edit</button>
                  <button className="del" onClick={() => remove(row)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

/* ---------------- form ---------------- */

function EntityForm({
  cfg,
  initial,
  options,
  onCancel,
  onSaved,
  onError,
}: {
  cfg: ReturnType<typeof entityConfig>;
  initial: Row | null;
  options: Record<string, Row[]>;
  onCancel: () => void;
  onSaved: (msg: string) => void;
  onError: (msg: string) => void;
}) {
  const [values, setValues] = useState<Record<string, unknown>>(() => {
    const v: Record<string, unknown> = {};
    for (const f of cfg.fields) {
      const raw = initial ? initial[f.key] : undefined;
      if (f.type === 'list') v[f.key] = listToText(raw);
      else if (f.type === 'pairs') v[f.key] = pairsToText(raw);
      else if (f.type === 'checkbox') v[f.key] = raw === true || raw === 1;
      else if (f.type === 'number') v[f.key] = raw === null || raw === undefined || raw === '' ? '' : String(raw);
      else if (f.type === 'entity') v[f.key] = raw === null || raw === undefined ? '' : String(raw);
      else v[f.key] = asText(raw);
    }
    return v;
  });
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState('');

  function set(key: string, value: unknown) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function buildBody(): Record<string, unknown> {
    const body: Record<string, unknown> = {};
    for (const f of cfg.fields) {
      const v = values[f.key];
      if (f.type === 'list') body[f.key] = textToList(String(v || ''));
      else if (f.type === 'pairs') body[f.key] = textToPairs(String(v || ''));
      else if (f.type === 'checkbox') body[f.key] = Boolean(v);
      else if (f.type === 'number') body[f.key] = v === '' ? null : Number(v);
      else if (f.type === 'entity') body[f.key] = v === '' ? null : Number(v);
      else if (f.type === 'date') body[f.key] = String(v || '') === '' ? null : String(v);
      else body[f.key] = String(v ?? '');
    }
    return body;
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const body = buildBody();
      if (initial) {
        await api.update(cfg.key, initial.id as number, body);
        onSaved(`Saved ${cfg.label.toLowerCase()}.`);
      } else {
        await api.create(cfg.key, body);
        onSaved(`${cfg.label} created.`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Save failed.';
      setError(msg);
      onError(msg);
    } finally {
      setBusy(false);
    }
  }

  async function uploadFor(key: string, file: File) {
    if (busy || uploading !== null) return;
    setError('');
    setUploading(key);
    try {
      const { url } = await api.upload(file);
      set(key, url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(null);
    }
  }

  const title = initial ? `Edit ${cfg.label}` : `New ${cfg.label}`;

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="eyebrow">{cfg.plural}</div>
          <h1>{title}</h1>
          <div className="rule" />
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <form className="form" onSubmit={save}>
        {cfg.fields.map((f) => (
          <FieldInput
            key={f.key}
            field={f}
            value={values[f.key]}
            onChange={(v) => set(f.key, v)}
            options={options}
            uploading={uploading === f.key}
            uploadDisabled={busy || uploading !== null}
            onUpload={(file) => uploadFor(f.key, file)}
          />
        ))}
        <div className="form-actions">
          <button className="btn gold" type="submit" disabled={busy || uploading !== null}>{busy ? 'Saving…' : 'Save'}</button>
          <button className="btn ghost" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

function FieldInput({
  field,
  value,
  onChange,
  options,
  uploading,
  uploadDisabled,
  onUpload,
}: {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
  options: Record<string, Row[]>;
  uploading: boolean;
  uploadDisabled: boolean;
  onUpload: (file: File) => void;
}) {
  const id = `f-${field.key}`;
  const ytId = field.type === 'youtube' ? extractYouTubeId(String(value || '')) : null;

  if (field.type === 'checkbox') {
    return (
      <div className="field check">
        <input id={id} type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        <label htmlFor={id}>{field.label}</label>
        {field.help && <span className="help">{field.help}</span>}
      </div>
    );
  }

  const input = (() => {
    switch (field.type) {
      case 'textarea':
        return (
          <textarea id={id} rows={field.rows || 3} value={asText(value)} onChange={(e) => onChange(e.target.value)} />
        );
      case 'select':
        return (
          <select id={id} value={asText(value)} onChange={(e) => onChange(e.target.value)}>
            {(field.options || []).map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        );
      case 'entity': {
        const list = options[field.entity || 'companies'] || [];
        const labelKey = field.entity === 'projects' ? 'title' : 'name';
        return (
          <select id={id} value={asText(value)} onChange={(e) => onChange(e.target.value)}>
            <option value="">— None —</option>
            {list.map((r) => (
              <option key={String(r.id)} value={String(r.id)}>
                {String(r[labelKey] ?? r.orgName ?? r.id)}
              </option>
            ))}
          </select>
        );
      }
      case 'number':
        return (
          <input id={id} type="number" value={asText(value)} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
        );
      case 'date':
        return <input id={id} type="date" value={asText(value)} onChange={(e) => onChange(e.target.value)} />;
      case 'youtube':
        return <input id={id} type="url" value={asText(value)} placeholder="https://www.youtube.com/watch?v=…" onChange={(e) => onChange(e.target.value)} />;
      case 'image':
        return (
          <div style={{ display: 'flex', gap: 8 }}>
            <input id={id} type="text" value={asText(value)} placeholder="/images/… or https://…" onChange={(e) => onChange(e.target.value)} style={{ flex: 1 }} />
            <label className="btn ghost" style={{ whiteSpace: 'nowrap' }}>
              {uploading ? 'Uploading…' : 'Upload'}
              <input
                type="file"
                disabled={uploadDisabled}
                accept="image/jpeg,image/png,image/webp,image/gif"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUpload(file);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
        );
      case 'list':
      case 'pairs':
        return (
          <textarea id={id} rows={field.rows || 4} value={asText(value)} placeholder={field.type === 'pairs' ? 'Label | Value' : 'One per line'} onChange={(e) => onChange(e.target.value)} />
        );
      default:
        return (
          <input id={id} type={field.type === 'url' ? 'url' : 'text'} value={asText(value)} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
        );
    }
  })();

  const preview = (() => {
    if (field.type === 'image') {
      const url = asText(value).trim();
      if (!url) return null;
      return <ImagePreview key={url} url={url} label={field.label} />;
    }
    if (field.type === 'youtube') {
      if (!asText(value)) return null;
      if (ytId) {
        return (
          <div>
            <img className="img-preview" src={youTubeThumbnail(ytId)} alt="YouTube thumbnail" />
            <div className="yt-ok">Valid YouTube video.</div>
          </div>
        );
      }
      return <div className="yt-bad">Not a recognised YouTube video URL.</div>;
    }
    return null;
  })();

  return (
    <div className="field">
      <label htmlFor={id}>
        {field.label} {field.required && <span className="req">*</span>}
      </label>
      {input}
      {field.help && <div className="help">{field.help}</div>}
      {preview}
    </div>
  );
}

function ImagePreview({ url, label, thumbnail = false }: { url: string; label: string; thumbnail?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed && thumbnail) return <span className="help">{label} unavailable</span>;
  if (failed) return <div className="help" role="status">Image preview unavailable. Check the image URL or upload a new image.</div>;
  return (
    <img
      className={thumbnail ? 'image-thumbnail' : 'img-preview'}
      src={url}
      alt={`${label} preview`}
      loading={thumbnail ? 'lazy' : undefined}
      onError={() => setFailed(true)}
    />
  );
}
