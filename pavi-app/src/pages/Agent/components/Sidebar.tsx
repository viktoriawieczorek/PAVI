type View = 'calendar' | 'goals';

interface Props {
  view: View;
  onViewChange: (v: View) => void;
  googleConnected: boolean;
  onDisconnectGoogle: () => void;
}

export default function Sidebar({ view, onViewChange, googleConnected, onDisconnectGoogle }: Props) {
  return (
    <aside className="sidebar">
      <div className="logo">
        PA<span>VI</span>
      </div>
      <div className="logo-sub">dein holistischer Kalender-Agent</div>
      <div className="nav-label">Ansicht</div>
      <button
        className={`nav-item${view === 'calendar' ? ' active' : ''}`}
        onClick={() => onViewChange('calendar')}
      >
        <span className="icon">🗓️</span> Kalender
      </button>
      <button
        className={`nav-item${view === 'goals' ? ' active' : ''}`}
        onClick={() => onViewChange('goals')}
      >
        <span className="icon">🎯</span> Ziele &amp; Settings
      </button>

      <div className="nav-label">Verbundenes Ökosystem</div>
      <div className="sync-box">
        <div className="sync-title"> Google</div>
        <div className="sync-row">
          <span className="dot" style={!googleConnected ? { background: 'var(--muted)', animation: 'none' } : undefined} />
          Google Kalender{' '}
          <span style={{ marginLeft: 'auto', color: googleConnected ? 'var(--teal)' : 'var(--muted)' }}>
            {googleConnected ? 'verbunden' : 'getrennt'}
          </span>
        </div>
        <div className="sync-row">
          <span className="dot" /> Apple Health <span style={{ marginLeft: 'auto', color: 'var(--teal)' }}>sync</span>
        </div>
        <div className="sync-note">
          {googleConnected
            ? 'Termine kommen aus deinem Google-Kalender. PAVI verschiebt sie nicht ohne dich — es plant Fokus- & Erholungsblöcke drumherum.'
            : 'Noch nicht verbunden — PAVI zeigt Demo-Termine. Verbinde deinen Google-Kalender für echte Daten.'}
        </div>
        {googleConnected ? (
          <button className="btn btn-ghost" style={{ width: '100%', marginTop: 10 }} onClick={onDisconnectGoogle}>
            Trennen
          </button>
        ) : (
          <a className="btn btn-primary" style={{ width: '100%', marginTop: 10, display: 'block', textAlign: 'center' }} href="/api/auth/google/start">
            Verbinden
          </a>
        )}
      </div>

      <div className="sidebar-foot">
        <div className="avatar">V</div>
        <div>
          <div className="user-name">Viktoria</div>
          <div className="user-plan">PAVI Pro</div>
        </div>
      </div>
    </aside>
  );
}
