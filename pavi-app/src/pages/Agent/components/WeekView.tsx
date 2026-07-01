import { useMemo, useState } from 'react';
import { MONTHS_SHORT, W_DAYNAMES, W_HOURS, W_HOUR_H, WEEK_EVENTS } from '../data';

function mondayOfThisWeek() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  const dow = (t.getDay() + 6) % 7;
  t.setDate(t.getDate() - dow);
  return t;
}
const fmtDay = (d: Date) => `${d.getDate()}. ${MONTHS_SHORT[d.getMonth()]}`;

export default function WeekView() {
  const [weekOffset, setWeekOffset] = useState(0);

  const weekStart = useMemo(() => {
    const d = mondayOfThisWeek();
    d.setDate(d.getDate() + weekOffset * 7);
    return d;
  }, [weekOffset]);
  const weekEnd = useMemo(() => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + 4);
    return d;
  }, [weekStart]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div id="cal-week">
      <div className="cal-stats">
        <div className="cal-stat">
          <div className="csl">Ziel-Blöcke diese Woche</div>
          <div className="csv" style={{ color: 'var(--accent)' }}>
            8.5h
          </div>
          <div className="css">auto-geplant von PAVI</div>
        </div>
        <div className="cal-stat">
          <div className="csl">Recovery-Blöcke</div>
          <div className="csv" style={{ color: 'var(--teal)' }}>
            5h
          </div>
          <div className="css">basierend auf Energie-Daten</div>
        </div>
        <div className="cal-stat">
          <div className="csl">iCloud-Konflikte vermieden</div>
          <div className="csv" style={{ color: '#7ec4f8' }}>
            3
          </div>
          <div className="css">automatisch umgeplant</div>
        </div>
        <div className="cal-stat">
          <div className="csl">P-Score Prognose Fr.</div>
          <div className="csv" style={{ color: 'var(--teal)' }}>
            82
          </div>
          <div className="css">+4 vs. ungeplant</div>
        </div>
      </div>

      <div className="cal-nav-row">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="cal-nav-btn" onClick={() => setWeekOffset((o) => o - 1)}>
            ‹
          </button>
          <span className="cal-range-label">
            {fmtDay(weekStart)} – {fmtDay(weekEnd)} {weekEnd.getFullYear()}
          </span>
          <button className="cal-nav-btn" onClick={() => setWeekOffset((o) => o + 1)}>
            ›
          </button>
        </div>
        <div className="cal-legend">
          <div className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: '#378add' }} />
            iCloud-Termin
          </div>
          <div className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: 'var(--accent)' }} />
            Ziel-Block (PAVI)
          </div>
          <div className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: 'var(--teal)' }} />
            Recovery (PAVI)
          </div>
          <div className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: 'var(--gold)' }} />
            Peak-Energie
          </div>
        </div>
      </div>

      <div className="cal-grid-outer">
        <div className="cal-corner" />
        {[0, 1, 2, 3, 4].map((i) => {
          const d = new Date(weekStart);
          d.setDate(d.getDate() + i);
          const isToday = d.getTime() === today.getTime();
          return (
            <div className={`cal-day-header${isToday ? ' cal-today' : ''}`} key={i}>
              {W_DAYNAMES[i]}
              <span className="cal-num">{d.getDate()}</span>
            </div>
          );
        })}
        <div className="cal-time-col">
          {W_HOURS.map((h) => (
            <div className="cal-time-cell" key={h}>
              {h}:00
            </div>
          ))}
        </div>
        {[0, 1, 2, 3, 4].map((col) => {
          const d = new Date(weekStart);
          d.setDate(d.getDate() + col);
          const isToday = d.getTime() === today.getTime();
          const evs = weekOffset === 0 ? WEEK_EVENTS.filter((e) => e.day === col) : [];
          return (
            <div className={`cal-day-col${isToday ? ' cal-today-col' : ''}`} key={col}>
              {W_HOURS.map((h) => (
                <div className="cal-hour-row" key={h} />
              ))}
              {evs.map((ev, i) => {
                const top = (ev.h - W_HOURS[0]) * W_HOUR_H + (ev.m / 60) * W_HOUR_H;
                const height = Math.max((ev.dur / 60) * W_HOUR_H - 4, 20);
                return (
                  <div
                    key={i}
                    className={`week-ev ${ev.type}`}
                    style={{ top, height }}
                  >
                    <div className="ev-name">{ev.name}</div>
                    {height > 28 && <div className="ev-t">{ev.sub}</div>}
                  </div>
                );
              })}
              {weekOffset !== 0 && (
                <div className="week-empty-note">
                  PAVI plant diese Woche, sobald iCloud-Termine da sind
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="cal-ai-banner">
        <div className="cal-ai-icon">✦</div>
        <div className="cal-ai-text">
          <strong>PAVI hat deine Woche optimiert.</strong> Um deine iCloud-Termine herum sind
          Ziel- und Recovery-Blöcke automatisch geplant. Donnerstag hatte wenig Fokuszeit — PAVI
          hat einen zusätzlichen Ziel-Block eingefügt. Freitagnachmittag zeigt dein HRV niedrige
          Werte, daher ein Recovery-Block. Diese Woche wurden{' '}
          <strong>3 Konflikte mit iCloud-Terminen vermieden</strong>.
        </div>
      </div>
    </div>
  );
}
