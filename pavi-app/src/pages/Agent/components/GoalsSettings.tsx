import { useState } from 'react';
import type { AgentSettings, Goal, GoalCategory, GoalPriority } from '../types';

const catIcon: Record<GoalCategory, string> = { career: '💼', health: '🌿', personal: '✨' };
const catBg: Record<GoalCategory, string> = {
  career: 'rgba(124,111,247,.18)',
  health: 'rgba(93,232,192,.18)',
  personal: 'rgba(247,194,111,.18)',
};
const catLabel: Record<GoalCategory, string> = { career: 'Karriere', health: 'Gesundheit', personal: 'Privat' };
const prioClass: Record<GoalPriority, string> = { high: 'prio-high', mid: 'prio-mid', low: 'prio-low' };
const prioLabel: Record<GoalPriority, string> = { high: 'Hoch', mid: 'Mittel', low: 'Niedrig' };

interface Props {
  goals: Goal[];
  onAddGoal: (g: Goal) => void;
  onDeleteGoal: (index: number) => void;
  settings: AgentSettings;
  onToggle: (key: keyof AgentSettings) => void;
}

function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return <div className={`sw${on ? ' on' : ''}`} onClick={onClick} />;
}

export default function GoalsSettings({ goals, onAddGoal, onDeleteGoal, settings, onToggle }: Props) {
  const [text, setText] = useState('');
  const [cat, setCat] = useState<GoalCategory>('career');
  const [prio, setPrio] = useState<GoalPriority>('mid');

  const submit = () => {
    const t = text.trim();
    if (!t) return;
    onAddGoal({ t, cat, prio });
    setText('');
  };

  return (
    <section id="view-goals">
      <div className="topbar">
        <div>
          <h1>Ziele &amp; Settings</h1>
          <div className="date">PAVI optimiert deinen Kalender langfristig auf diese Ziele</div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 760 }}>
        <h3>Deine Langzeit-Ziele</h3>
        <div className="goals-list">
          {goals.map((g, i) => (
            <div className="goal" key={i}>
              <div className="g-icon" style={{ background: catBg[g.cat] }}>
                {catIcon[g.cat]}
              </div>
              <div className="g-main">
                <div className="g-title">{g.t}</div>
                <div className="g-meta">{catLabel[g.cat]} · PAVI schützt passende Zeitblöcke</div>
              </div>
              <span className={`prio ${prioClass[g.prio]}`}>{prioLabel[g.prio]}</span>
              <button className="btn btn-ghost" style={{ padding: '6px 10px' }} onClick={() => onDeleteGoal(i)}>
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="addbar">
          <input
            type="text"
            placeholder="Neues Ziel, z. B. „3× pro Woche Sport“"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
          />
          <select value={cat} onChange={(e) => setCat(e.target.value as GoalCategory)}>
            <option value="career">💼 Karriere</option>
            <option value="health">🌿 Gesundheit</option>
            <option value="personal">✨ Privat</option>
          </select>
          <select value={prio} onChange={(e) => setPrio(e.target.value as GoalPriority)}>
            <option value="high">Hoch</option>
            <option value="mid">Mittel</option>
            <option value="low">Niedrig</option>
          </select>
          <button className="btn btn-primary" onClick={submit}>
            Hinzufügen
          </button>
        </div>
      </div>

      <div className="card settings-block" style={{ maxWidth: 760 }}>
        <h3>Agent-Verhalten</h3>
        <div className="toggle-row">
          <div>
            Proaktive Popups über den Tag
            <div className="hint">PAVI meldet sich von selbst, wenn sich eine bessere Planung ergibt</div>
          </div>
          <Toggle on={settings.proactive} onClick={() => onToggle('proactive')} />
        </div>
        <div className="toggle-row">
          <div>
            Sofort reagieren auf Check-in
            <div className="hint">Neuer Vorschlag, sobald du Health-Daten oder Ziele änderst</div>
          </div>
          <Toggle on={settings.reactive} onClick={() => onToggle('reactive')} />
        </div>
        <div className="toggle-row">
          <div>
            iCloud-Termine nie automatisch verschieben
            <div className="hint">An = PAVI fragt immer erst per Popup, bevor ein Termin bewegt wird</div>
          </div>
          <Toggle on={settings.neverMoveIcal} onClick={() => onToggle('neverMoveIcal')} />
        </div>
        <div className="toggle-row">
          <div>
            Burnout-Schutz bei rotem P-Score (&lt;45)
            <div className="hint">Erzwingt Erholungsblock, reduziert Fokus-Last</div>
          </div>
          <Toggle on={settings.burnoutProtection} onClick={() => onToggle('burnoutProtection')} />
        </div>
      </div>

      <div className="card settings-block" style={{ maxWidth: 760 }}>
        <h3>Datenschutz</h3>
        <div className="toggle-row">
          <div>
            Health-Rohdaten in der Cloud verarbeiten
            <div className="hint">Aus = nur aggregierter P-Score verlässt dein Gerät</div>
          </div>
          <Toggle on={settings.cloudProcessing} onClick={() => onToggle('cloudProcessing')} />
        </div>
        <div className="toggle-row">
          <div>
            Wöchentlicher Wellbeing-Report
            <div className="hint">Zusammenfassung deiner Energie- &amp; Balance-Muster</div>
          </div>
          <Toggle on={settings.weeklyReport} onClick={() => onToggle('weeklyReport')} />
        </div>
      </div>
    </section>
  );
}
