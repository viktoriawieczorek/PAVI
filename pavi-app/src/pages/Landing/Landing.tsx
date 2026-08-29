import { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';
import { useCountUp, useReveal, useScrollSpy, useScrolled, useSpotlight, useTilt } from './hooks';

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
  {
    n: '01',
    key: 'sense',
    title: 'Wahrnehmen',
    sub: 'Health-Daten & Kalender einlesen',
    badge: 'SENSE',
    body: 'PAVI liest kontinuierlich Schlaf, HRV, Recovery und Aktivität aus Apple Health sowie deine Termine aus Google Calendar — ohne dass du etwas manuell einträgst.',
  },
  {
    n: '02',
    key: 'score',
    title: 'Bewerten',
    sub: 'P-Score berechnen',
    badge: 'SCORE',
    body: 'Aus den Rohdaten entsteht eine nachvollziehbare Kennzahl von 0–100: dein P-Score. Keine Blackbox — jede Komponente ist einsehbar.',
  },
  {
    n: '03',
    key: 'replan',
    title: 'Handeln',
    sub: 'Tag intelligent umplanen',
    badge: 'REPLAN',
    body: 'Ist dein Score niedrig, verschiebt PAVI anspruchsvolle Blöcke, schiebt Erholung ein und schützt dein persönliches Energie-Hoch für Deep Work.',
  },
  {
    n: '04',
    key: 'explain',
    title: 'Erklären',
    sub: 'Nudge mit Begründung',
    badge: 'EXPLAIN',
    body: '„HRV 22 % unter Baseline — ich hab deinen Deep-Work-Block verschoben.“ Du bestätigst, passt an oder lehnst ab. PAVI lernt aus deiner Reaktion.',
  },
];

const marqueeItems = [
  '🍎 Apple Health',
  '🗓️ Google Calendar',
  '⌚️ Apple Watch',
  '🧠 P-Score Engine',
  '🔒 On-Device Privacy',
  '💬 Erklärbare Nudges',
];

const mockEvents: { cls: string; col: number; top: number; height: number; title: string; sub?: string }[] = [
  { cls: 'ev work', col: 0, top: 6, height: 76, title: 'Deep Work', sub: 'Energie-Hoch' },
  { cls: 'ev rec', col: 0, top: 242, height: 46, title: 'Erholung' },
  { cls: 'ev meet', col: 1, top: 80, height: 52, title: 'Team-Sync', sub: '🔒 Google' },
  { cls: 'ev', col: 1, top: 150, height: 44, title: 'Lunch', sub: '🔒 fix' },
  { cls: 'ev focus', col: 2, top: 6, height: 64, title: 'Fokus', sub: 'geschützt' },
  { cls: 'ev work', col: 2, top: 158, height: 70, title: 'Deep Work' },
  { cls: 'ev rec', col: 3, top: 96, height: 50, title: 'Recovery-Block', sub: 'PAVI eingefügt' },
  { cls: 'ev meet', col: 3, top: 230, height: 48, title: 'Review' },
  { cls: 'ev focus', col: 4, top: 6, height: 58, title: 'Schreib-Block', sub: 'Ziel: Buch' },
  { cls: 'ev rec', col: 4, top: 300, height: 52, title: 'Feierabend früh', sub: 'P-Score gelb' },
];

const stats = [
  { target: 82, suffix: '', label: 'Ø P-Score aktiver Nutzer' },
  { target: 34, suffix: 'h', label: 'Ziel-Blöcke pro Monat geschützt' },
  { target: 3, suffix: '', label: 'Konflikte pro Woche vermieden' },
  { target: 100, suffix: '%', label: 'Lesezugriff, nie automatisch verschoben' },
];

function Reveal({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal${visible ? ' in' : ''} ${className}`} style={style}>
      {children}
    </div>
  );
}

function TiltCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  const ref = useTilt<HTMLDivElement>(6);
  return (
    <div ref={ref} className="tilt-card">
      <div className="tilt-ico">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function StatCard({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="stat-card">
      <div className="stat-num">
        <span ref={ref}>{value}</span>
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

const navSections = ['usp', 'kalender'];

export default function Landing() {
  const scrolled = useScrolled();
  const activeSection = useScrollSpy(navSections);
  const [activeStep, setActiveStep] = useState(0);
  const spotlightRef = useSpotlight<HTMLDivElement>();
  const previewRef = useTilt<HTMLDivElement>(4);

  return (
    <div className="landing">
      <nav className={`l-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="logo">
          PA<span>VI</span>
          <small>AI Powered Life Managing</small>
        </div>
        <div className="l-nav-links">
          <a href="#usp" className={activeSection === 'usp' ? 'active' : ''}>
            Wie es funktioniert
          </a>
          <a href="#kalender" className={activeSection === 'kalender' ? 'active' : ''}>
            Kalender
          </a>
          <Link className="btn" to="/connect">
            Demo öffnen
          </Link>
        </div>
      </nav>

      <header className="hero" ref={spotlightRef}>
        <div className="blob a" />
        <div className="blob b" />
        <div className="blob c" />
        <div className="wrap">
          <span className="l-pill">
            <span className="pip-badge">NEU</span> Dein Tag plant sich selbst — nach deiner Energie
          </span>
          <h1>
            Plane nicht härter.
            <br />
            <span className="grad">Plane nach deiner Energie.</span>
          </h1>
          <p className="l-sub">
            PAVI liest deine Health-Daten und deinen Kalender, erkennt wann du Kraft hast — und
            plant deinen Tag eigenständig um. Fokus, wenn du stark bist. Erholung, bevor du
            ausbrennst.
          </p>
          <div className="hero-cta">
            <Link className="btn btn-lg" to="/connect">
              Kostenlos starten →
            </Link>
            <a className="btn btn-ghost btn-lg" href="#usp">
              So denkt PAVI
            </a>
          </div>

          <div className="hero-preview" ref={previewRef}>
            <div className="hero-preview-bar">
              <span className="hpb-dot r" />
              <span className="hpb-dot y" />
              <span className="hpb-dot g" />
              <span className="hero-preview-url">app.pavi.ai/calendar</span>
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
            <div className="cal-body" style={{ height: 300 }}>
              <div className="cal-grid" style={{ gridTemplateRows: 'repeat(4, 1fr)' }}>
                {['09', '12', '15', '18'].map((h) => (
                  <Fragment key={h}>
                    <div className="hr">{h}</div>
                    {[0, 1, 2, 3, 4].map((c) => (
                      <div className="cell" key={`${h}-${c}`} />
                    ))}
                  </Fragment>
                ))}
              </div>
              {mockEvents.slice(0, 6).map((e, i) => (
                <div
                  key={i}
                  className={e.cls}
                  style={{
                    left: `calc(56px + (100% - 56px)*${e.col}/5 + 4px)`,
                    width: 'calc((100% - 56px)/5 - 8px)',
                    top: e.top * 0.7,
                    height: e.height * 0.8,
                  }}
                >
                  {e.title}
                  {e.sub && <small>{e.sub}</small>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="marquee">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span className="marquee-item" key={i}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="l-block" id="usp">
        <div className="wrap">
          <Reveal>
            <div className="l-eyebrow">Warum PAVI</div>
            <h2>
              Kein weiterer Kalender.
              <br />
              Ein Agent, der mitdenkt.
            </h2>
            <p className="l-section-sub">
              Andere Tools zeigen dir nur, was ansteht. PAVI versteht, wie es dir geht — und
              handelt. Ein Kreislauf aus Wahrnehmen, Entscheiden, Handeln und Erklären.
            </p>
          </Reveal>

          <Reveal>
            <div className="bento">
              {uspCards.map((c) => (
                <TiltCard key={c.title} {...c} />
              ))}
            </div>
          </Reveal>

          <Reveal className="loop-panel" style={{ marginTop: 56 }}>
            <div className="loop-tabs">
              {loopSteps.map((s, i) => (
                <button
                  key={s.key}
                  className={`loop-tab${activeStep === i ? ' active' : ''}`}
                  onClick={() => setActiveStep(i)}
                >
                  <span className="loop-tab-n">{s.n}</span>
                  <span>
                    <span className="loop-tab-title" style={{ display: 'block' }}>
                      {s.title}
                    </span>
                    <span className="loop-tab-sub">{s.sub}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="loop-content">
              <span className="loop-content-badge">{loopSteps[activeStep].badge}</span>
              <h3>{loopSteps[activeStep].title}</h3>
              <p>{loopSteps[activeStep].body}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="l-block cal-section" id="kalender">
        <div className="wrap">
          <Reveal>
            <div className="l-eyebrow">Live-Demo</div>
            <h2>Dein Kalender — von PAVI orchestriert</h2>
            <p className="l-section-sub">
              So sieht eine von PAVI geplante Woche aus. Öffne die interaktive Demo und erlebe,
              wie der Agent live umplant, wenn sich deine Energie ändert.
            </p>
          </Reveal>

          <Reveal>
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
                <b>Hinweis:</b> Verbinde deinen echten Google-Kalender im nächsten Schritt, oder
                probiere PAVI direkt mit Demo-Daten aus.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="l-block">
        <div className="wrap">
          <Reveal>
            <div className="stat-row">
              {stats.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="final">
        <div className="blob a" style={{ top: -100, left: '30%' }} />
        <div className="wrap">
          <Reveal>
            <div className="l-eyebrow">Bereit?</div>
            <h2>Lass deinen Tag für dich arbeiten.</h2>
            <p className="l-section-sub">
              PAVI vergleicht dich mit dir — nicht mit einem Normwert. Und plant so, dass du
              durchhältst.
            </p>
            <Link className="btn btn-lg" to="/connect">
              PAVI-Demo starten →
            </Link>
          </Reveal>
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
