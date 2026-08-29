import { Link, useSearchParams } from 'react-router-dom';
import '../Landing/Landing.css';
import './Connect.css';
import { IconCalendar, IconLink, IconLock } from '../../components/icons';

const errorMessages: Record<string, string> = {
  invalid_state: 'Der Login-Vorgang ist abgelaufen oder ungültig. Bitte versuch es erneut.',
  token_exchange_failed: 'Die Verbindung zu Google konnte nicht hergestellt werden.',
  access_denied: 'Du hast den Zugriff auf deinen Google Kalender abgelehnt.',
};

export default function Connect() {
  const [params] = useSearchParams();
  const errorCode = params.get('error');
  const errorMessage = errorCode ? errorMessages[errorCode] ?? 'Etwas ist schiefgelaufen.' : null;

  return (
    <div className="landing">
      <nav className="l-nav scrolled">
        <div className="logo">
          PA<span>VI</span>
          <small>AI Powered Life Managing</small>
        </div>
        <div className="l-nav-links">
          <Link to="/">Zurück zur Startseite</Link>
        </div>
      </nav>

      <div className="connect">
        <div className="glow" />
        <div className="connect-card">
          <div className="connect-icon">
            <IconCalendar width={30} height={30} strokeWidth={1.5} />
          </div>
          <h1>Verbinde deinen Google Kalender</h1>
          <p>
            PAVI liest deine bestehenden Termine aus Google Calendar, um Fokus- und
            Erholungsblöcke drumherum zu planen. Deine Termine werden nur gelesen — PAVI
            verschiebt nichts ohne deine Bestätigung.
          </p>
          <div className="connect-actions">
            <a className="btn btn-lg" href="/api/auth/google/start">
              <IconLink width={16} height={16} /> Mit Google Kalender verbinden
            </a>
            <Link className="btn btn-ghost btn-lg" to="/agent">
              Ohne Sync fortfahren (Demo-Daten)
            </Link>
          </div>
          {errorMessage && <div className="connect-error">{errorMessage}</div>}
          <div className="connect-note">
            <IconLock width={15} height={15} />
            <span>
              Nur Lesezugriff auf deinen Kalender. Du kannst die Verbindung jederzeit in den
              Einstellungen wieder trennen.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
