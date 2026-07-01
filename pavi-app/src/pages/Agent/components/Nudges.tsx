import type { Nudge } from '../types';

interface Props {
  nudges: Nudge[];
  onAccept: (id: number) => void;
  onDismiss: (id: number) => void;
}

export default function Nudges({ nudges, onAccept, onDismiss }: Props) {
  return (
    <div className="nudge-stack">
      {nudges.map((n) => (
        <div className={`nudge${n.fading ? ' fading' : ''}`} key={n.id}>
          <div className="n-head">
            <span className="n-dot" /> {n.title} <span className="n-time">{n.time}</span>
          </div>
          <div className="n-body" dangerouslySetInnerHTML={{ __html: n.body }} />
          <div className="n-actions">
            <button className="n-accept" onClick={() => onAccept(n.id)}>
              Übernehmen
            </button>
            <button className="n-adjust" onClick={() => onDismiss(n.id)}>
              Anpassen
            </button>
            <button className="n-reject" onClick={() => onDismiss(n.id)}>
              Ablehnen
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
