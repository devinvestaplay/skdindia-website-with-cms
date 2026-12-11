import { useCallback, useEffect, useState } from 'react';
import { api, type AdminUser } from './api';
import { ENTITIES } from './config';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EntityPage from './pages/EntityPage';
import ChangePassword from './pages/ChangePassword';
import Enquiries from './pages/Enquiries';

export type Route =
  | { view: 'dashboard' }
  | { view: 'entity'; entity: string }
  | { view: 'enquiries' }
  | { view: 'password' };

export default function App() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [route, setRoute] = useState<Route>({ view: 'dashboard' });

  const checkSession = useCallback(async () => {
    try {
      const { admin } = await api.me();
      setUser(admin);
    } catch {
      setUser(null);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  async function logout() {
    try {
      await api.logout();
    } catch {
      /* ignore */
    }
    setUser(null);
    setRoute({ view: 'dashboard' });
  }

  if (checking) {
    return (
      <div className="login-wrap">
        <div className="login-card">
          <h1>SKD Group</h1>
          <p className="sub">Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onSignedIn={(u) => { setUser(u); setRoute({ view: 'dashboard' }); }} />;
  }

  const activeEntity = route.view === 'entity' ? route.entity : null;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setRoute({ view: 'dashboard' }); }}>
          SKD <span>Group</span>
        </a>
        <nav>
          <button
            className={route.view === 'dashboard' ? 'active' : ''}
            onClick={() => setRoute({ view: 'dashboard' })}
          >
            Dashboard
          </button>
          <button
            className={route.view === 'enquiries' ? 'active' : ''}
            onClick={() => setRoute({ view: 'enquiries' })}
          >
            Enquiries
          </button>
          {ENTITIES.map((e) => (
            <button
              key={e.key}
              className={activeEntity === e.key ? 'active' : ''}
              onClick={() => setRoute({ view: 'entity', entity: e.key })}
            >
              {e.plural}
            </button>
          ))}
        </nav>
        <div className="who">
          {user.name} · {user.email}
          <button onClick={() => setRoute({ view: 'password' })}>Change password</button>
          <button onClick={logout}>Sign out</button>
        </div>
      </header>
      <main className="page">
        {route.view === 'dashboard' && <Dashboard go={(r) => setRoute(r)} />}
        {route.view === 'entity' && <EntityPage key={route.entity} entity={route.entity} />}
        {route.view === 'enquiries' && <Enquiries />}
        {route.view === 'password' && <ChangePassword onDone={() => setRoute({ view: 'dashboard' })} />}
      </main>
    </div>
  );
}
