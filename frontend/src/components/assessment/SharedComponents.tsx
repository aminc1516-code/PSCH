import React, { useState } from 'react';
import { FREQUENCY_OPTIONS, DURATION_OPTIONS } from '../../types';

export const CHIEF_COMPLAINTS = [
  'Anxiety','Depression','Panic Attacks','Sleep Problems','Aggressive Behavior',
  'Hallucinations','Delusions','Attention Problems','Addiction','Family Problems',
  'Academic Problems','Work Problems','Other',
];

export const SEVERITY_OPTS = [
  { value: 1, label: 'Mild',      color: '#10b981' },
  { value: 2, label: 'Moderate',  color: '#f59e0b' },
  { value: 3, label: 'Severe',    color: '#f97316' },
  { value: 4, label: 'V. Severe', color: '#ef4444' },
];

export const FAMILY_DISORDERS = [
  'Depression','Bipolar Disorder','Anxiety Disorder','OCD','Schizophrenia',
  'Autism','ADHD','Substance Abuse','Suicide Attempts','Suicide Death','Dementia','Other',
];

interface SectionCardProps { title: string; icon: string; children: React.ReactNode; warning?: boolean; }
export function SectionCard({ title, icon, children, warning }: SectionCardProps) {
  const [open, setOpen] = useState(true);
  return (
    <div className={`card mb-4 overflow-hidden ${warning ? 'border-red-300' : ''}`}>
      <button onClick={() => setOpen(o => !o)} className="card-header w-full text-left hover:bg-slate-50 transition-colors">
        <span className="text-lg">{icon}</span>
        <span className="font-semibold text-slate-800 flex-1">{title}</span>
        <span className="text-slate-400 text-sm">{open ? '▾' : '▸'}</span>
      </button>
      {open && <div className="p-5 space-y-4">{children}</div>}
    </div>
  );
}

interface SymptomRowProps {
  label: string;
  present: boolean;
  severity?: number;
  duration?: string;
  frequency?: string;
  onToggle: () => void;
  onSeverity?: (v: number) => void;
  onDuration?: (v: string) => void;
  onFrequency?: (v: string) => void;
  extraFields?: React.ReactNode;
}
export function SymptomRowItem({ label, present, severity, duration, frequency, onToggle, onSeverity, onDuration, onFrequency, extraFields }: SymptomRowProps) {
  return (
    <div className="border-b border-slate-100 last:border-0 py-3">
      <div className="flex items-center gap-3">
        <button onClick={onToggle}
          className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
            present
              ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
              : 'bg-transparent border-slate-300 text-slate-400 hover:border-slate-400'
          }`}>
          {present ? '● Present' : 'Absent'}
        </button>
        <span className={`text-sm flex-1 ${present ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>{label}</span>
      </div>
      {present && (
        <div className="mt-3 ml-1 space-y-2">
          {onSeverity && (
            <div>
              <div className="text-xs text-slate-500 mb-1.5">Severity</div>
              <div className="flex gap-1.5 flex-wrap">
                {SEVERITY_OPTS.map(o => (
                  <button key={o.value} onClick={() => onSeverity(o.value)}
                    className="text-xs px-2.5 py-1 rounded-lg border transition-all"
                    style={severity === o.value
                      ? { background: o.color+'20', borderColor: o.color+'60', color: o.color, fontWeight:600 }
                      : { borderColor:'#e2e8f0', color:'#64748b' }}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            {onFrequency && (
              <div>
                <div className="text-xs text-slate-500 mb-1">Frequency</div>
                <select value={frequency} onChange={e => onFrequency(e.target.value)} className="form-input text-xs py-1.5 w-full">
                  {FREQUENCY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            )}
            {onDuration && (
              <div>
                <div className="text-xs text-slate-500 mb-1">Duration</div>
                <select value={duration} onChange={e => onDuration(e.target.value)} className="form-input text-xs py-1.5 w-full">
                  {DURATION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            )}
          </div>
          {extraFields}
        </div>
      )}
    </div>
  );
}

export function RadioGroup({ label, options, value, onChange }: {
  label: string; options: {value:string;label:string}[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="text-sm font-medium text-slate-600 mb-2">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button key={o.value} onClick={() => onChange(o.value)}
            className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
              value === o.value
                ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                : 'border-slate-200 text-slate-500 hover:border-slate-300'
            }`}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CheckboxGroup({ label, options, values, onChange }: {
  label: string; options: string[]; values: string[]; onChange: (v: string[]) => void;
}) {
  const toggle = (opt: string) => {
    const next = values.includes(opt) ? values.filter(v => v !== opt) : [...values, opt];
    onChange(next);
  };
  return (
    <div>
      {label && <div className="text-sm font-medium text-slate-600 mb-2">{label}</div>}
      <div className="flex flex-wrap gap-2">
        {options.map(o => (
          <button key={o} onClick={() => toggle(o)}
            className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
              values.includes(o)
                ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold'
                : 'border-slate-200 text-slate-500 hover:border-slate-300'
            }`}>
            {values.includes(o) ? '✓ ' : ''}{o}
          </button>
        ))}
      </div>
    </div>
  );
}
