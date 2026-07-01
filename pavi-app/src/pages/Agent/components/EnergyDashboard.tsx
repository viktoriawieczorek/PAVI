import type { HealthCheckin } from '../types';

const labelMap = {
  sleep: { 1: 'sehr schlecht', 2: 'schlecht', 3: 'gut', 4: 'sehr gut', 5: 'top' },
  energy: { 1: 'leer', 2: 'niedrig', 3: 'mittel', 4: 'hoch', 5: 'voll' },
  stress: { 1: 'entspannt', 2: 'okay', 3: 'mittel', 4: 'hoch', 5: 'sehr hoch' },
} as const;

const pillEmoji = {
  sleep: ['😴', '🥱', '🙂', '😃', '🤩'],
  energy: ['🪫', '😕', '😐', '💪', '⚡'],
  stress: ['😌', '🙂', '😐', '😣', '🥵'],
} as const;

function scoreColor(s: number) {
  return s >= 70 ? 'var(--teal)' : s >= 45 ? 'var(--gold)' : 'var(--coral)';
}
function scoreLabel(s: number) {
  return s >= 70 ? 'Balance · grün' : s >= 45 ? 'Belastet · gelb' : 'Burnout-Risiko · rot';
}
function stateBg(s: number) {
  return s >= 70 ? 'rgba(93,232,192,.18)' : s >= 45 ? 'rgba(247,194,111,.18)' : 'rgba(247,111,142,.18)';
}

interface Props {
  score: number;
  health: HealthCheckin;
  onHealthChange: (metric: keyof HealthCheckin, value: number) => void;
  activeStep: number;
}

export default function EnergyDashboard({ score, health, onHealthChange, activeStep }: Props) {
  const C = 389;
  const offset = C - (score / 100) * C;

  return (
    <>
      <div className="card" style={{ marginBottom: 20 }}>
        <h3>Work-Life-Balance</h3>
        <div className="gauge-wrap">
          <div className="gauge">
            <svg width="150" height="150">
              <circle cx="75" cy="75" r="62" fill="none" stroke="var(--panel-2)" strokeWidth="12" />
              <circle
                cx="75"
                cy="75"
                r="62"
                fill="none"
                stroke={scoreColor(score)}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="val">
              <div className="num">{score}</div>
              <div className="lbl">P-Score</div>
            </div>
          </div>
          <div className="score-state" style={{ background: stateBg(score), color: scoreColor(score) }}>
            {scoreLabel(score)}
          </div>
        </div>
        <div className="loop-stepper">
          {['👁️ Sense', '🧮 Score', '🔀 Replan', '💬 Explain'].map((label, i) => {
            const [icon, name] = label.split(' ');
            return (
              <div
                className={`step${activeStep === i ? ' on' : ''}${activeStep > i ? ' done' : ''}`}
                key={i}
              >
                <div className="dot">{icon}</div>
                {name}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3>Health Check-in</h3>
        {(['sleep', 'energy', 'stress'] as const).map((metric) => (
          <div className="checkin-row" key={metric}>
            <div className="q">
              {metric === 'sleep' ? 'Wie hast du geschlafen?' : metric === 'energy' ? 'Energie gerade' : 'Stress-Level'}{' '}
              <span className="val">{labelMap[metric][health[metric] as 1 | 2 | 3 | 4 | 5]}</span>
            </div>
            <div className="pills">
              {pillEmoji[metric].map((emoji, idx) => {
                const v = idx + 1;
                return (
                  <div
                    className={`pill${health[metric] === v ? ' sel' : ''}`}
                    key={v}
                    onClick={() => onHealthChange(metric, v)}
                  >
                    {emoji}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div className="checkin-foot">
          <span className="live" /> Manuelles Check-in · ergänzt Apple-Health-Baselines · PAVI
          reagiert sofort
        </div>
      </div>
    </>
  );
}
