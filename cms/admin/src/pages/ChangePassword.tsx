import { useState } from 'react';
import { api } from '../api';

export default function ChangePassword({ onDone }: { onDone: () => void }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (newPassword !== confirm) {
      setError('The new passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      await api.changePassword(currentPassword, newPassword);
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not change the password.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="eyebrow">Account</div>
          <h1>Change password</h1>
          <div className="rule" />
        </div>
      </div>
      {done ? (
        <div>
          <div className="success">Password changed. Use the new password next time you sign in.</div>
          <button className="btn" onClick={onDone}>Back to dashboard</button>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="cp-current">Current password</label>
            <input id="cp-current" type="password" autoComplete="current-password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="cp-new">New password</label>
            <input id="cp-new" type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            <div className="help">At least 10 characters, with a lowercase letter, an uppercase letter and a number.</div>
          </div>
          <div className="field">
            <label htmlFor="cp-confirm">Confirm new password</label>
            <input id="cp-confirm" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
          </div>
          {error && <div className="error">{error}</div>}
          <div className="form-actions">
            <button className="btn gold" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
            <button className="btn ghost" type="button" onClick={onDone}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
