import { useEffect, useState } from 'react';
import { api, type Enquiry } from '../api';

export default function Enquiries() {
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [nextBefore, setNextBefore] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load(before?: number) {
    setLoading(true);
    setError('');
    try {
      const result = await api.enquiries(before);
      setRows((current) => before === undefined ? result.enquiries : [...current, ...result.enquiries]);
      setNextBefore(result.nextBefore);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load enquiries.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  return (
    <>
      <div className="page-head">
        <div><h1>Enquiries</h1><div className="rule" /></div>
        <button type="button" className="btn ghost" onClick={() => load()} disabled={loading}>Refresh</button>
      </div>
      {error && <div className="error" role="alert">{error}</div>}
      {loading && <p role="status">Loading enquiries…</p>}
      {!loading && !error && rows.length === 0 && <p>No enquiries received yet.</p>}
      {rows.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table className="tbl">
            <thead><tr><th>Received</th><th>Name</th><th>Phone</th><th>Type</th><th>Message</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.createdAt}</td>
                  <td>{row.name}</td>
                  <td><a href={`tel:${row.phone.replace(/[^+\d]/g, '')}`}>{row.phone}</a></td>
                  <td>{row.kind === 'business' ? 'Business' : 'Project'}</td>
                  <td className="enquiry-message">{row.message || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {nextBefore !== null && (
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={() => load(nextBefore)} disabled={loading}>
            Load older enquiries
          </button>
        </div>
      )}
    </>
  );
}
