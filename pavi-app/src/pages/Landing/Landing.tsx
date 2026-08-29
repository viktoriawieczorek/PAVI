import { Fragment, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';
import { useCountUp, useReveal, useScrollSpy, useScrolled, useSpotlight, useTilt } from './hooks';
import SavingsSlider from './SavingsSlider';
import {
  IconArrowRight,
  IconCalendar,
  IconChartBar,
  IconChat,
  IconHeart,
  IconInfo,
  IconLoop,
  IconLock,
  IconSparkle,
  IconWatch,
} from '../../components/icons';

const uspCards = [
  {
    icon: <IconChartBar />,
    title: 'Der P-Score',
    text: 'Aus Schlaf, HRV, Recovery und deiner Tageslast berechnet PAVI täglich deine Energie — eine nachvollziehbare Zahl, kein KI-Bauchgefühl.',
  },
  {
    icon: <IconLoop />,
    title: 'Plant eigenständig um',
    text: 'Roter Tag? PAVI verschiebt deine anspruchsvollsten Blöcke, schiebt Erholung ein und legt Deep Work in dein persönliches Energie-Hoch.',
  },
  {
    icon: <IconChat />,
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

const marqueeItems: { icon: ReactNode; label: string }[] = [
  { icon: <IconHeart />, label: 'Apple Health' },
  { icon: <IconCalendar />, label: 'Google Calendar' },
  { icon: <IconWatch />, label: 'Apple Watch' },
  { icon: <IconChartBar />, label: 'P-Score Engine' },
  { icon: <IconLock />, label: 'On-Device Privacy' },
  { icon: <IconChat />, label: 'Erklärbare Nudges' },
];

const mockEvents: { cls: string; col: number; top: number; height: number; title: string; sub?: string }[] = [
  { cls: 'ev work', col: 0, top: 6, height: 60, title: 'Deep Work', sub: 'Energie-Hoch' },
  { cls: 'ev meet', col: 0, top: 72, height: 40, title: 'Standup' },
  { cls: 'ev rec', col: 0, top: 242, height: 40, title: 'Erholung' },
  { cls: 'ev focus', col: 0, top: 288, height: 44, title: 'Review-Prep' },
  { cls: 'ev meet', col: 1, top: 40, height: 44, title: 'Team-Sync', sub: 'Google' },
  { cls: 'ev work', col: 1, top: 96, height: 50, title: 'Deep Work' },
  { cls: 'ev', col: 1, top: 150, height: 36, title: 'Lunch', sub: 'fix' },
  { cls: 'ev rec', col: 1, top: 250, height: 38, title: 'Spaziergang' },
  { cls: 'ev focus', col: 2, top: 6, height: 54, title: 'Fokus', sub: 'geschützt' },
  { cls: 'ev meet', col: 2, top: 68, height: 40, title: 'Investor Call' },
  { cls: 'ev work', col: 2, top: 158, height: 60, title: 'Deep Work' },
  { cls: 'ev rec', col: 2, top: 240, height: 42, title: 'Recovery' },
  { cls: 'ev rec', col: 3, top: 20, height: 40, title: 'Morning Routine' },
  { cls: 'ev goal', col: 3, top: 68, height: 56, title: 'Pitch Deck', sub: 'PAVI eingefügt' },
  { cls: 'ev meet', col: 3, top: 190, height: 40, title: 'Review' },
  { cls: 'ev focus', col: 3, top: 260, height: 46, title: 'Schreib-Block' },
  { cls: 'ev focus', col: 4, top: 6, height: 48, title: 'Schreib-Block', sub: 'Ziel: Buch' },
  { cls: 'ev meet', col: 4, top: 62, height: 40, title: 'Advisor' },
  { cls: 'ev work', col: 4, top: 150, height: 60, title: 'Deep Work' },
  { cls: 'ev rec', col: 4, top: 300, height: 48, title: 'Feierabend früh', sub: 'P-Score gelb' },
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

function TiltCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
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
            <span className="pip-badge">
              <IconSparkle width={12} height={12} strokeWidth={2} />
            </span>
            Dein Tag plant sich selbst — nach deiner Energie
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
              Kostenlos starten <IconArrowRight width={16} height={16} />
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
            </div>
          </div>
        </div>
      </header>

      <div className="marquee">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span className="marquee-item" key={i}>
              {item.icon}
              {item.label}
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

          <div className="kalender-layout">
            <Reveal className="kalender-col-cal">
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
                      <div className="halo">
                        <IconCalendar width={32} height={32} strokeWidth={1.5} />
                      </div>
                      <h3>Öffne deinen PAVI-Kalender</h3>
                      <p>Interaktive Demo mit Check-in, P-Score und Live-Reschedule.</p>
                      <Link className="btn btn-lg" to="/connect">
                        Kalender öffnen <IconArrowRight width={16} height={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cal-note">
                <IconInfo width={16} height={16} />
                <div>
                  <b>Hinweis:</b> Verbinde deinen echten Google-Kalender im nächsten Schritt, oder
                  probiere PAVI direkt mit Demo-Daten aus.
                </div>
              </div>
            </Reveal>

            <Reveal className="kalender-col-widget">
              <SavingsSlider />
            </Reveal>
          </div>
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
              PAVI-Demo starten <IconArrowRight width={16} height={16} />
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
