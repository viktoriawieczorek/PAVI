import { useMemo, useState } from 'react';
import { MONTHS, MONTH_EVENTS } from '../data';
import type { MonthEventType } from '../types';

const MC_COLOR: Record<MonthEventType, string> = {
  ical: '#378add',
  goal: 'var(--accent)',
  rec: 'var(--teal)',
};
const MC_BG: Record<MonthEventType, string> = {
  ical: 'rgba(55,138,221,0.18)',
  goal: 'rgba(124,111,247,0.20)',
  rec: 'rgba(93,232,192,0.16)',
};
const DOW = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

export default function MonthView() {
  const [monthOffset, setMonthOffset] = useState(0);

  const base = useMemo(() => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() + monthOffset);
    d.setHours(0, 0, 0, 0);
    return d;
  }, [monthOffset]);

  const year = base.getFullYear();
  const month = base.getMonth();
  const firstDow = (base.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const totalCells = Math.ceil((firstDow + daysInMonth) / 7) * 7;

  const cells = [];
  for (let i = 0; i < totalCells; i++) {
    let dayNum: number;
    let inMonth = true;
    let cellDate: Date;
    if (i < firstDow) {
      dayNum = prevDays - firstDow + 1 + i;
      inMonth = false;
      cellDate = new Date(year, month - 1, dayNum);
    } else if (i >= firstDow + daysInMonth) {
      dayNum = i - firstDow - daysInMonth + 1;
      inMonth = false;
      cellDate = new Date(year, month + 1, dayNum);
    } else {
      dayNum = i - firstDow + 1;
      cellDate = new Date(year, month, dayNum);
    }
    const isToday = cellDate.getTime() === today.getTime();
    const evs = inMonth && monthOffset === 0 ? MONTH_EVENTS[dayNum] : undefined;
    cells.push(
      <div
        className={`month-cell${!inMonth ? ' mc-out' : ''}${isToday ? ' mc-today' : ''}`}
        key={i}
      >
        <div className="mc-num">{dayNum}</div>
        {evs?.slice(0, 3).map((ev, idx) => (
          <div
            className="mc-ev"
            key={idx}
            style={{ background: MC_BG[ev.type], borderLeftColor: MC_COLOR[ev.type], color: MC_COLOR[ev.type] }}
          >
            {ev.name}
          </div>
        ))}
        {evs && evs.length > 3 && <div className="mc-more">+{evs.length - 3} mehr</div>}
      </div>,
    );
  }

  return (
    <div id="cal-month">
      <div className="cal-stats">
        <div className="cal-stat">
          <div className="csl">Fokus-Tage geschützt</div>
          <div className="csv" style={{ color: 'var(--accent)' }}>
            12
          </div>
          <div className="css">diesen Monat</div>
        </div>
        <div className="cal-stat">
          <div className="csl">Ziel-Blöcke gesamt</div>
          <div className="csv" style={{ color: 'var(--teal)' }}>
            34h
          </div>
          <div className="css">auf deine Ziele eingeplant</div>
        </div>
        <div className="cal-stat">
          <div className="csl">iCloud-Termine</div>
          <div className="csv" style={{ color: '#7ec4f8' }}>
            41
          </div>
          <div className="css">gesynct &amp; berücksichtigt</div>
        </div>
        <div className="cal-stat">
          <div className="csl">Ø P-Score</div>
          <div className="csv" style={{ color: 'var(--teal)' }}>
            76
          </div>
          <div className="css">+9 vs. Vormonat</div>
        </div>
      </div>

      <div className="cal-nav-row">
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="cal-nav-btn" onClick={() => setMonthOffset((o) => o - 1)}>
            ‹
          </button>
          <span className="cal-range-label">
            {MONTHS[month]} {year}
          </span>
          <button className="cal-nav-btn" onClick={() => setMonthOffset((o) => o + 1)}>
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
            Ziel-Block
          </div>
          <div className="cal-legend-item">
            <div className="cal-legend-dot" style={{ background: 'var(--teal)' }} />
            Recovery
          </div>
        </div>
      </div>

      <div className="month-grid">
        {DOW.map((d) => (
          <div className="month-dow" key={d}>
            {d}
          </div>
        ))}
        {cells}
      </div>

      <div className="cal-ai-banner">
        <div className="cal-ai-icon">✦</div>
        <div className="cal-ai-text">
          <strong>Monatsblick.</strong> PAVI verteilt deine Langzeit-Ziele über den Monat und legt
          Recovery-Tage rund um dichte iCloud-Wochen. So bleibt deine Work-Life-Balance über
          Wochen hinweg stabil, nicht nur an einzelnen Tagen.
        </div>
      </div>
    </div>
  );
}
