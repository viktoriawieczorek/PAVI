import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const uspCards = [
  {
    icon: '📊',
    title: 'Der P-Score',
    text: 'Aus Schlaf, HRV, Recovery und deiner Tageslast berechnet PAVI täglich deine Energie — eine nachvollziehbare Zahl, kein KI-Bauchgefühl.',
  },
  {
    icon: '🔄',
    title: 'Plant eigenständig um',
    text: 'Roter Tag? PAVI verschiebt deine anspruchsvollsten Blöcke, schiebt Erholung ein und legt Deep Work in dein persönliches Energie-Hoch.',
  },
  {
    icon: '💬',
    title: 'Erklärt jeden Schritt',
    text: '„HRV 22 % unter Baseline — ich hab deinen Deep-Work-Block verschoben.“ Du bestätigst, passt an oder lehnst ab. PAVI lernt daraus.',
  },
];

const loopSteps = [
  { n: '01 · SENSE', h: 'Wahrnehmen', p: 'Health-Daten & Kalender einlesen' },
  { n: '02 · SCORE', h: 'Bewerten', p: 'P-Score berechnen' },
  { n: '03 · REPLAN', h: 'Handeln', p: 'Tag intelligent umplanen' },
  { n: '04 · EXPLAIN', h: 'Erklären', p: 'Nudge mit Begründung' },
];

const mockEvents: { cls: string; col: number; top: number; height: number; title: string; sub?: string }[] = [
  { cls: 'ev work', col: 0, top: 6, height: 76, title: 'Deep Work', sub: 'Energie-Hoch' },
  { cls: 'ev rec', col: 0, top: 242, height: 46, title: 'Erholung' },
  { cls: 'ev meet', col: 1, top: 80, height: 52, title: 'Team-Sync', sub: '🔒 iCloud' },
  { cls: 'ev', col: 1, top: 150, height: 44, title: 'Lunch', sub: '🔒 fix' },
  { cls: 'ev focus', col: 2, top: 6, height: 64, title: 'Fokus', sub: 'geschützt' },
  { cls: 'ev work', col: 2, top: 158, height: 70, title: 'Deep Work' },
  { cls: 'ev rec', col: 3, top: 96, height: 50, title: 'Recovery-Block', sub: 'PAVI eingefügt' },
  { cls: 'ev meet', col: 3, top: 230, height: 48, title: 'Review' },
  { cls: 'ev focus', col: 4, top: 6, height: 58, title: 'Schreib-Block', sub: 'Ziel: Buch' },
  { cls: 'ev rec', col: 4, top: 300, height: 52, title: 'Feierabend früh', sub: 'P-Score gelb' },
];

export default function Landing() {
  return (
    <div className="landing">
      <nav>
        <div className="logo">
          PA<span>VI</span>
          <small>AI Powered Life Managing</small>
        </div>
        <div className="nav-links">
          <a href="#usp">Wie es funktioniert</a>
          <a href="#kalender">Kalender</a>
          <Link className="btn" to="/connect">
            Demo öffnen
          </Link>
        </div>
      </nav>

      <header className="hero">
        <div className="glow a" />
        <div className="glow b" />
        <div className="wrap">
          <span className="pill">
            <span className="pip" /> Dein Tag plant sich selbst — nach deiner Energie
          </span>
          <h1>
            Plane nicht härter.
            <br />
            <span className="grad">Plane nach deiner Energie.</span>
          </h1>
          <p className="sub">
            PAVI liest deine Health-Daten und deinen Kalender, erkennt wann du Kraft hast — und
            plant deinen Tag eigenständig um. Fokus, wenn du stark bist. Erholung, bevor du
            ausbrennst.
          </p>
          <div className="hero-cta">
            <a className="btn btn-lg" href="#kalender">
              Kalender ansehen
            </a>
            <a className="btn btn-ghost btn-lg" href="#usp">
              So denkt PAVI
            </a>
          </div>
          <div className="trust">
            <span>
              🍎 <b>Apple Health</b> &amp; iCloud-Sync
            </span>
            <span>
              🧠 <b>P-Score</b> statt Bauchgefühl
            </span>
            <span>🔒 Deine Termine bleiben deine</span>
          </div>
        </div>
      </header>

      <section className="block" id="usp">
        <div className="wrap">
          <div className="eyebrow">Warum PAVI</div>
          <h2>
            Kein weiterer Kalender.
            <br />
            Ein Agent, der mitdenkt.
          </h2>
          <p className="section-sub">
            Andere Tools zeigen dir nur, was ansteht. PAVI versteht, wie es dir geht — und
            handelt. Ein Kreislauf aus Wahrnehmen, Entscheiden, Handeln und Erklären.
          </p>

          <div className="grid">
            {uspCards.map((c) => (
              <div className="card" key={c.title}>
                <div className="ico">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>

          <div className="loop">
            {loopSteps.map((s) => (
              <div className="loop-step" key={s.n}>
                <div className="n">{s.n}</div>
                <h4>{s.h}</h4>
                <p>{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block cal-section" id="kalender">
        <div className="wrap">
          <div className="eyebrow">Live-Demo</div>
          <h2>Dein Kalender — von PAVI orchestriert</h2>
          <p className="section-sub">
            So sieht eine von PAVI geplante Woche aus. Öffne die interaktive Demo und erlebe, wie
            der Agent live umplant, wenn sich deine Energie ändert.
          </p>

          <div className="cal-frame">
            <div className="cal-topbar">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span className="cal-url">app.pavi.ai/calendar</span>
              <span className="cal-title">PAVI · Woche 27</span>
            </div>

            <div className="cal-grid-head">
              <div />
              <div>
                Mo <b>29</b>
              </div>
              <div>
                Di <b>30</b>
              </div>
              <div>
                Mi <b>01</b>
              </div>
              <div>
                Do <b>02</b>
              </div>
              <div>
                Fr <b>03</b>
              </div>
            </div>

            <div className="cal-body">
              <div className="cal-grid">
                {['08', '10', '12', '14', '16', '18'].map((h) => (
                  <Fragment key={h}>
                    <div className="hr">{h}</div>
                    {[0, 1, 2, 3, 4].map((c) => (
                      <div className="cell" key={`${h}-${c}`} />
                    ))}
                  </Fragment>
                ))}
              </div>

              {mockEvents.map((e, i) => (
                <div
                  key={i}
                  className={e.cls}
                  style={{
                    left: `calc(56px + (100% - 56px)*${e.col}/5 + 4px)`,
                    width: 'calc((100% - 56px)/5 - 8px)',
                    top: e.top,
                    height: e.height,
                  }}
                >
                  {e.title}
                  {e.sub && <small>{e.sub}</small>}
                </div>
              ))}

              <div className="cal-overlay">
                <div className="cal-cta">
                  <div className="halo">📅</div>
                  <h3>Öffne deinen PAVI-Kalender</h3>
                  <p>Interaktive Demo mit Check-in, P-Score und Live-Reschedule.</p>
                  <Link className="btn btn-lg" to="/connect">
                    Kalender öffnen →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="cal-note">
            <span>ⓘ</span>
            <div>
              <b>Hinweis:</b> Normalerweise steht hier als Zwischenschritt die echte
              Kalender-Integration (Google Calendar / Microsoft Graph / iCloud via EventKit). Für
              diese Demo führt der Button direkt zum interaktiven PAVI-Kalender-Agent.
            </div>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="eyebrow">Bereit?</div>
          <h2>Lass deinen Tag für dich arbeiten.</h2>
          <p className="section-sub">
            PAVI vergleicht dich mit dir — nicht mit einem Normwert. Und plant so, dass du
            durchhältst.
          </p>
          <Link className="btn btn-lg" to="/connect">
            PAVI-Demo starten →
          </Link>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="logo">
            PA<span>VI</span>
          </div>
          <div>dein holistischer Kalender-Agent · Wahrnehmen → Bewerten → Handeln → Erklären</div>
          <div style={{ marginTop: 8, opacity: 0.7 }}>
            © 2026 PAVI · Viktoria Wieczorek · Kein medizinisches Diagnose-Tool
          </div>
        </div>
      </footer>
    </div>
  );
}
