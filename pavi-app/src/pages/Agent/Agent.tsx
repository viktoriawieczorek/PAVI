import { useCallback, useEffect, useRef, useState } from 'react';
import './Agent.css';
import Sidebar from './components/Sidebar';
import DayView from './components/DayView';
import WeekView from './components/WeekView';
import MonthView from './components/MonthView';
import EnergyDashboard from './components/EnergyDashboard';
import Nudges from './components/Nudges';
import GoalsSettings from './components/GoalsSettings';
import { initialDayEvents, initialGoals } from './data';
import type { AgentSettings, DayEvent, Goal, HealthCheckin, Nudge } from './types';

type View = 'calendar' | 'goals';
type CalMode = 'day' | 'week' | 'month';

const labelMap = {
  sleep: { 1: 'sehr schlecht', 2: 'schlecht', 3: 'gut', 4: 'sehr gut', 5: 'top' },
  energy: { 1: 'leer', 2: 'niedrig', 3: 'mittel', 4: 'hoch', 5: 'voll' },
  stress: { 1: 'entspannt', 2: 'okay', 3: 'mittel', 4: 'hoch', 5: 'sehr hoch' },
} as const;

function computeScore(health: HealthCheckin, events: DayEvent[]) {
  const sleepScore = (health.sleep / 5) * 100;
  const energyScore = (health.energy / 5) * 100;
  const stressScore = ((6 - health.stress) / 5) * 100;
  const load = events.filter((e) => e.type === 'meeting' || e.type === 'deep').reduce((s, e) => s + e.dur, 0);
  const penalty = Math.max(0, (load - 7) * 6);
  const hasRecovery = events.some((e) => e.type === 'recover');
  const bonus = hasRecovery ? 6 : 0;
  const s = 0.34 * sleepScore + 0.33 * energyScore + 0.33 * stressScore - penalty + bonus;
  return Math.max(0, Math.min(100, Math.round(s)));
}

let nudgeId = 0;

export default function Agent() {
  const [view, setView] = useState<View>('calendar');
  const [calMode, setCalMode] = useState<CalMode>('week');

  const [events, setEvents] = useState<DayEvent[]>(initialDayEvents);
  const [health, setHealth] = useState<HealthCheckin>({ sleep: 3, energy: 3, stress: 1 });
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [settings, setSettings] = useState<AgentSettings>({
    proactive: true,
    reactive: true,
    neverMoveIcal: true,
    burnoutProtection: true,
    cloudProcessing: false,
    weeklyReport: true,
  });

  const [nudges, setNudges] = useState<Nudge[]>([]);
  const [busy, setBusy] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [status, setStatus] = useState('PAVI beobachtet deinen Kalender & deine Health-Daten …');
  const [googleConnected, setGoogleConnected] = useState(false);

  const reactiveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const proactiveIdx = useRef(0);

  const score = computeScore(health, events);

  const pushNudge = useCallback((title: string, body: string, onAccept?: () => void) => {
    const id = ++nudgeId;
    const time = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    setNudges((prev) => {
      const next = [...prev, { id, title, body, time, onAccept }];
      return next.length > 3 ? next.slice(next.length - 3) : next;
    });
    setTimeout(() => {
      setNudges((prev) => prev.map((n) => (n.id === id ? { ...n, fading: true } : n)));
    }, 14000);
  }, []);

  const acceptNudge = (id: number) => {
    setNudges((prev) => {
      const n = prev.find((x) => x.id === id);
      n?.onAccept?.();
      return prev.filter((x) => x.id !== id);
    });
  };
  const dismissNudge = (id: number) => {
    setNudges((prev) => prev.filter((x) => x.id !== id));
  };

  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const replan = useCallback(
    async (_trigger: 'manual' | 'reactive' | 'proactive') => {
      if (busy) return;
      setBusy(true);
      setStatus('Analysiere Kalender & Check-in …');

      setActiveStep(0);
      await wait(600);
      setActiveStep(1);
      const s = computeScore(health, events);
      await wait(600);
      setActiveStep(2);
      await wait(300);

      const changes: string[] = [];
      let next: DayEvent[] = events.map((e) => ({ ...e, moved: false, isNew: false }));

      if (health.energy <= 2 || health.sleep <= 2 || s < 70) {
        const deep = next.find((e) => e.id === 'e2');
        if (deep && deep.dur > 1.5) {
          next = next.map((e) => (e.id === 'e2' ? { ...e, dur: 1.5, moved: true } : e));
          changes.push('Fokus-Block „Pitch" auf 1,5 h gekürzt');
        }
        if (!next.find((e) => e.id === 'rblock')) {
          next = [...next, { id: 'rblock', title: 'Erholung / Spaziergang', type: 'recover', synced: false, start: 11, dur: 0.5, isNew: true }];
          changes.push('30-min-Erholungsblock um 11:00 eingeplant');
        }
      }

      if (health.stress >= 4) {
        next = next.map((e) => (e.id === 'e4' ? { ...e, start: 13.5, moved: true } : e));
        changes.push('Nachmittags-Fokus in dein Energie-Hoch (13:30) gelegt');
      }

      if (s < 45 && settings.burnoutProtection) {
        if (!next.find((e) => e.id === 'rblock2')) {
          next = [...next, { id: 'rblock2', title: 'Erholung / Spaziergang', type: 'recover', synced: false, start: 17.5, dur: 0.5, isNew: true }];
          changes.push('Abend-Erholung um 17:30 geschützt');
        }
        changes.push('iCloud-Workshop: Verschiebung vorgeschlagen (nicht automatisch bewegt)');
      }

      const healthGoal = goals.find((g) => g.cat === 'health');
      if (healthGoal && s >= 55 && !next.find((e) => e.id === 'gblock')) {
        next = [
          ...next,
          { id: 'gblock', title: 'Ziel: ' + healthGoal.t.split('(')[0].trim(), type: 'goal', synced: false, start: 18, dur: 1, isNew: true },
        ];
        changes.push('Ziel-Block für „' + healthGoal.t + '" um 18:00 reserviert');
      }

      setEvents(next);
      await wait(400);
      setActiveStep(3);
      await wait(300);

      if (changes.length === 0) {
        pushNudge(
          'Alles im Gleichgewicht ✦',
          `P-Score <b>${s}</b> — grün. Deine iCloud-Termine passen gut zu deiner Energie heute. Ich lasse den Plan so und schütze deinen Fokus am Vormittag.`,
        );
      } else if (s >= 45) {
        pushNudge(
          _trigger === 'proactive' ? 'PAVI schlägt vor ✦' : 'Plan angepasst',
          `P-Score <b>${s}</b>. Basierend auf deinem Check-in (${labelMap.energy[health.energy as 1 | 2 | 3 | 4 | 5]} Energie, Stress ${labelMap.stress[health.stress as 1 | 2 | 3 | 4 | 5]}) habe ich um deine iCloud-Termine herum:<br>• ${changes.join('<br>• ')}.<br>Passt das?`,
          () => pushNudge('Erledigt ✓', 'Kalender aktualisiert. iCloud-Termine blieben unangetastet — ich habe nur Fokus- & Erholungsblöcke bewegt.'),
        );
      } else {
        pushNudge(
          '⚠️ Burnout-Schutz aktiv',
          `P-Score <b>${s}</b> — rot. Ich empfehle dringend zu entlasten:<br>• ${changes.join('<br>• ')}.<br>Soll ich die Workshop-Teilnehmer um Verschiebung bitten?`,
          () => pushNudge('Vorschlag vorbereitet', 'Entwurf an die Workshop-Teilnehmer bereit. Nichts wird ohne deine finale Freigabe verschickt.'),
        );
      }

      await wait(600);
      setActiveStep(-1);
      setStatus('PAVI beobachtet deinen Kalender & deine Health-Daten …');
      setBusy(false);
    },
    [busy, health, events, goals, settings.burnoutProtection, pushNudge],
  );

  const onDataChange = useCallback(() => {
    if (!settings.reactive) return;
    if (reactiveTimer.current) clearTimeout(reactiveTimer.current);
    setStatus('Neue Daten erkannt — PAVI rechnet …');
    reactiveTimer.current = setTimeout(() => replan('reactive'), 900);
  }, [settings.reactive, replan]);

  const onHealthChange = (metric: keyof HealthCheckin, value: number) => {
    setHealth((prev) => ({ ...prev, [metric]: value }));
    onDataChange();
  };

  const onAddGoal = (g: Goal) => {
    setGoals((prev) => [...prev, g]);
    onDataChange();
  };
  const onDeleteGoal = (index: number) => {
    setGoals((prev) => prev.filter((_, i) => i !== index));
    onDataChange();
  };
  const onToggleSetting = (key: keyof AgentSettings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const onDisconnectGoogle = useCallback(async () => {
    try {
      await fetch('/api/auth/google/logout', { method: 'POST' });
    } catch {
      // ignore — best effort, cookies may already be gone
    }
    setGoogleConnected(false);
    setEvents((prev) => prev.filter((e) => !e.id.startsWith('g-')));
    pushNudge('Getrennt', 'Google Kalender wurde getrennt. PAVI zeigt wieder Demo-Termine.');
  }, [pushNudge]);

  // The app shell is dark while the marketing pages are light; swap the shared
  // <html>/<body> background so trackpad overscroll never flashes the wrong theme.
  useEffect(() => {
    const prevBody = document.body.style.background;
    const prevHtml = document.documentElement.style.background;
    document.body.style.background = 'var(--bg)';
    document.documentElement.style.background = 'var(--bg)';
    return () => {
      document.body.style.background = prevBody;
      document.documentElement.style.background = prevHtml;
    };
  }, []);

  // Google Calendar sync: check connection status and load today's real events
  useEffect(() => {
    const justConnected = new URLSearchParams(window.location.search).get('connected') === '1';

    (async () => {
      try {
        const statusRes = await fetch('/api/auth/google/status');
        if (!statusRes.ok) return;
        const { connected } = await statusRes.json();
        setGoogleConnected(connected);
        if (!connected) return;

        const eventsRes = await fetch('/api/calendar/events');
        if (!eventsRes.ok) return;
        const data = await eventsRes.json();
        if (!Array.isArray(data.events)) return;

        setEvents((prev) => [...prev.filter((e) => !e.id.startsWith('g-')), ...data.events]);
        if (justConnected) {
          pushNudge(
            'Google Kalender verbunden ✦',
            `${data.events.length} Termin(e) für heute übernommen. PAVI plant deine Fokus- & Erholungsblöcke jetzt drumherum.`,
          );
        }
      } catch {
        // API routes only run on Vercel (or `vercel dev`) — silently fall back to demo data
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Welcome nudge
  useEffect(() => {
    const t = setTimeout(
      () =>
        pushNudge(
          'Guten Morgen, Viktoria ✦',
          'Dein iCloud-Kalender ist gesynct. Mach kurz dein Health-Check-in rechts — dann plane ich deinen Tag auf beste Balance. Ich melde mich auch von selbst, wenn sich etwas verbessern lässt.',
        ),
      800,
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Proactive suggestions
  useEffect(() => {
    const interval = setInterval(() => {
      if (!settings.proactive || busy) return;
      const s = computeScore(health, events);
      const suggestions: Array<() => { t: string; b: string; act?: () => void } | null> = [
        () => {
          if (s < 55) {
            return {
              t: 'Kurzer Blick ✦',
              b: `Dein P-Score liegt bei <b>${s}</b>. Ich sehe eine Lücke nach dem Investor Call — soll ich sie für Erholung statt Admin nutzen?`,
              act: () => {
                if (!events.find((e) => e.id === 'rblock')) {
                  setEvents((prev) => [
                    ...prev,
                    { id: 'rblock', title: 'Erholung / Spaziergang', type: 'recover', synced: false, start: 12.5, dur: 0.5, isNew: true },
                  ]);
                  pushNudge('Erledigt ✓', 'Erholungsblock um 12:30 eingetragen.');
                }
              },
            };
          }
          return null;
        },
        () => ({
          t: 'Fokus-Schutz ✦',
          b: 'Dein Vormittags-Fokus liegt in deinem historischen Energie-Hoch. Ich blocke ihn gegen spontane Meeting-Einladungen. Ok?',
        }),
        () => {
          const hg = goals.find((g) => g.cat === 'health');
          if (hg && !events.find((e) => e.id === 'gblock')) {
            return {
              t: 'Ziel im Blick 🎯',
              b: `Für dein Ziel „${hg.t}" ist heute noch kein Slot reserviert. Ich schlage 18:00 vor — passt das in deine Work-Life-Balance?`,
              act: () => {
                setEvents((prev) => [
                  ...prev,
                  { id: 'gblock', title: 'Ziel: ' + hg.t.split('(')[0].trim(), type: 'goal', synced: false, start: 18, dur: 1, isNew: true },
                ]);
                pushNudge('Erledigt ✓', 'Ziel-Block um 18:00 reserviert.');
              },
            };
          }
          return null;
        },
      ];
      for (let k = 0; k < suggestions.length; k++) {
        const item = suggestions[(proactiveIdx.current + k) % suggestions.length]();
        if (item) {
          proactiveIdx.current = (proactiveIdx.current + k + 1) % suggestions.length;
          pushNudge(item.t, item.b, item.act);
          break;
        }
      }
    }, 22000);
    return () => clearInterval(interval);
  }, [settings.proactive, busy, health, events, goals, pushNudge]);

  const today = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  const heading = calMode === 'day' ? 'Dein Tag' : calMode === 'week' ? 'Deine Woche' : 'Dein Monat';

  return (
    <div className="pavi-app">
      <div className="app-shell">
        <Sidebar
          view={view}
          onViewChange={setView}
          googleConnected={googleConnected}
          onDisconnectGoogle={onDisconnectGoogle}
        />
        <main className="main">
          {view === 'calendar' && (
            <section id="view-calendar">
              <div className="topbar">
                <div>
                  <h1>{heading}</h1>
                  <div className="date">{today}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div className="segmented">
                    {(['day', 'week', 'month'] as CalMode[]).map((m) => (
                      <button
                        key={m}
                        className={`seg${calMode === m ? ' active' : ''}`}
                        onClick={() => setCalMode(m)}
                      >
                        {m === 'day' ? 'Tag' : m === 'week' ? 'Woche' : 'Monat'}
                      </button>
                    ))}
                  </div>
                  <button className="btn btn-primary" disabled={busy} onClick={() => replan('manual')}>
                    {busy ? 'PAVI denkt…' : '✦ Jetzt neu planen'}
                  </button>
                </div>
              </div>
              <div className="agent-status">
                <span className="pip" /> <span>{status}</span>
              </div>

              <div className="cal-layout">
                <div className="cal-main">
                  {calMode === 'day' && <DayView events={events} />}
                  {calMode === 'week' && <WeekView />}
                  {calMode === 'month' && <MonthView />}
                </div>

                <aside className="cal-dash">
                  <EnergyDashboard score={score} health={health} onHealthChange={onHealthChange} activeStep={activeStep} />
                </aside>
              </div>
            </section>
          )}

          {view === 'goals' && (
            <GoalsSettings
              goals={goals}
              onAddGoal={onAddGoal}
              onDeleteGoal={onDeleteGoal}
              settings={settings}
              onToggle={onToggleSetting}
            />
          )}
        </main>
      </div>

      <Nudges nudges={nudges} onAccept={acceptNudge} onDismiss={dismissNudge} />
    </div>
  );
}
