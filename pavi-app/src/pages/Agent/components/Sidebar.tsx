type View = 'calendar' | 'goals';

interface Props {
  view: View;
  onViewChange: (v: View) => void;
}

export default function Sidebar({ view, onViewChange }: Props) {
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
        <div className="sync-title"> Apple</div>
        <div className="sync-row">
          <span className="dot" /> iCloud Kalender <span style={{ marginLeft: 'auto', color: 'var(--teal)' }}>sync</span>
        </div>
        <div className="sync-row">
          <span className="dot" /> Apple Health <span style={{ marginLeft: 'auto', color: 'var(--teal)' }}>sync</span>
        </div>
        <div className="sync-row">
          <span className="dot" /> Apple Watch <span style={{ marginLeft: 'auto', color: 'var(--teal)' }}>live</span>
        </div>
        <div className="sync-note">
          Termine kommen aus deinem iCloud-Kalender. PAVI verschiebt sie nicht ohne dich — es
          plant Fokus- &amp; Erholungsblöcke drumherum.
        </div>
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
