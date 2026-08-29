import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { IconBolt, IconChartBar, IconHeart } from '../../components/icons';

interface Metric {
  key: string;
  icon: ReactNode;
  label: string;
  from: number;
  to: number;
  suffix: string;
  format?: (v: number) => string;
}

const metrics: Metric[] = [
  { key: 'hours', icon: <IconChartBar />, label: 'Gesparte Stunden / Woche', from: 0, to: 6.5, suffix: 'h' },
  { key: 'stress', icon: <IconBolt />, label: 'Weniger Stress-Spitzen', from: 0, to: 42, suffix: '%' },
  { key: 'goals', icon: <IconHeart />, label: 'Ziel-Fortschritt & Balance', from: 0, to: 38, suffix: '%' },
];

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

export default function SavingsSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(58); // 0–100
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setValue(Math.round(t * 100));
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX;
      if (clientX !== undefined) setFromClientX(clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, [setFromClientX]);

  const t = value / 100;
  const intensity = value < 30 ? 'Kaum genutzt' : value < 70 ? 'Regelmäßig genutzt' : 'Voll ausgeschöpft';

  return (
    <div className="savings-widget">
      <div className="savings-head">
        <span className="l-eyebrow" style={{ marginBottom: 4 }}>
          Interaktiv
        </span>
        <h3>Wie viel gibt dir PAVI zurück?</h3>
        <p>Zieh den Regler und sieh, wie sich Zeit, Stress und Balance mit PAVI verändern.</p>
      </div>

      <div className="savings-metrics">
        {metrics.map((m) => {
          const val = lerp(m.from, m.to, t);
          const display = m.format ? m.format(val) : val.toFixed(m.suffix === 'h' ? 1 : 0);
          return (
            <div className="savings-metric" key={m.key}>
              <div className="savings-metric-icon">{m.icon}</div>
              <div>
                <div className="savings-metric-val">
                  +{display}
                  {m.suffix}
                </div>
                <div className="savings-metric-label">{m.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="savings-track-wrap">
        <div className="savings-track-labels">
          <span>Wenig PAVI</span>
          <span>{intensity}</span>
          <span>Volle Nutzung</span>
        </div>
        <div
          className="savings-track"
          ref={trackRef}
          onMouseDown={(e) => {
            dragging.current = true;
            setFromClientX(e.clientX);
          }}
          onTouchStart={(e) => {
            dragging.current = true;
            setFromClientX(e.touches[0].clientX);
          }}
        >
          <div className="savings-track-fill" style={{ width: `${value}%` }} />
          <div
            className="savings-pin"
            style={{ left: `${value}%` }}
            role="slider"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={100}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') setValue((v) => Math.max(0, v - 4));
              if (e.key === 'ArrowRight') setValue((v) => Math.min(100, v + 4));
            }}
          >
            <span className="savings-pin-dot" />
          </div>
        </div>
      </div>
    </div>
  );
}
