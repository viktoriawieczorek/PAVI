import type { ReactNode } from 'react';
import { END_HOUR, PX_PER_HOUR, START_HOUR } from '../data';
import type { DayEvent } from '../types';

function fmt(t: number) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  return `${h}:${m.toString().padStart(2, '0')}`;
}

const typeClass: Record<DayEvent['type'], string> = {
  deep: 'ev-deep',
  meeting: 'ev-meeting',
  admin: 'ev-admin',
  recover: 'ev-recover',
  goal: 'ev-goal',
};

interface Props {
  events: DayEvent[];
}

export default function DayView({ events }: Props) {
  const hours = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) hours.push(h);
  const sorted = [...events].sort((a, b) => a.start - b.start);

  return (
    <div className="card">
      <h3>
        Tagesplan
        <div className="legend">
          <span>
            <i style={{ background: 'var(--coral)' }} />
            iCloud-Termin
          </span>
          <span>
            <i style={{ background: 'var(--accent)' }} />
            Fokus
          </span>
          <span>
            <i style={{ background: 'var(--teal)' }} />
            Erholung/Ziel
          </span>
        </div>
      </h3>
      <div className="cal">
        {hours.map((h) => (
          <div className="hourrow" key={h}>
            <div className="hourlabel">{h}:00</div>
            <div className="hourline" />
          </div>
        ))}
        <div className="events">
          {sorted.map((ev) => {
            let badge: ReactNode = null;
            if (ev.moved) badge = <span className="ev-badge badge-moved">verschoben</span>;
            else if (ev.isNew) badge = <span className="ev-badge badge-new">neu</span>;
            else if (ev.synced) badge = <span className="ev-badge badge-synced">🔒 iCloud</span>;
            return (
              <div
                key={ev.id}
                className={`event ${typeClass[ev.type]}${ev.moved ? ' moved' : ''}${ev.isNew ? ' newev' : ''}`}
                style={{
                  top: (ev.start - START_HOUR) * PX_PER_HOUR,
                  height: ev.dur * PX_PER_HOUR - 4,
                }}
              >
                <div className="ev-title">
                  {ev.title} {badge}
                </div>
                <div className="ev-time">
                  {fmt(ev.start)}–{fmt(ev.start + ev.dur)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
