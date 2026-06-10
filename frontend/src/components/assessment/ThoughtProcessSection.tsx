import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem, SEVERITY_OPTS } from './SharedComponents';
import { FREQUENCY_OPTIONS } from '../../types';

export function ThoughtProcessSection() {
  const { thoughtProcess, setThoughtProcess } = useAssessmentStore();

  return (
    <SectionCard title="Section 13 — Thought Process" icon="🧠">
      {/* Thought Blocking */}
      <div className="border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3 py-2">
          <button onClick={() => setThoughtProcess({ thoughtBlocking: { ...thoughtProcess.thoughtBlocking, present: !thoughtProcess.thoughtBlocking.present } })}
            className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
              thoughtProcess.thoughtBlocking.present ? 'bg-emerald-50 border-emerald-400 text-emerald-600' : 'border-slate-300 text-slate-400'
            }`}>
            {thoughtProcess.thoughtBlocking.present ? '● Present' : 'Absent'}
          </button>
          <span className={`text-sm flex-1 font-medium ${thoughtProcess.thoughtBlocking.present ? 'text-slate-800' : 'text-slate-400'}`}>Thought Blocking</span>
        </div>
        {thoughtProcess.thoughtBlocking.present && (
          <div className="ml-1 mt-2">
            <div className="text-xs text-slate-500 mb-1">Frequency</div>
            <select value={thoughtProcess.thoughtBlocking.frequency}
              onChange={e => setThoughtProcess({ thoughtBlocking: { ...thoughtProcess.thoughtBlocking, frequency: e.target.value as any } })}
              className="form-input text-xs py-1.5 w-1/2">
              {FREQUENCY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        )}
      </div>
      {([
        { key:'flightOfIdeas',      label:'Flight of Ideas' },
        { key:'racingThoughts',     label:'Racing Thoughts' },
        { key:'disorganizedThinking', label:'Disorganized Thinking' },
      ] as const).map(({ key, label }) => {
        const item = thoughtProcess[key] as { present: boolean; severity: number };
        return (
          <div key={key} className="border-b border-slate-100 last:border-0 py-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setThoughtProcess({ [key]: { ...item, present: !item.present, severity: !item.present ? 2 : 0 } })}
                className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
                  item.present ? 'bg-emerald-50 border-emerald-400 text-emerald-600' : 'border-slate-300 text-slate-400'
                }`}>
                {item.present ? '● Present' : 'Absent'}
              </button>
              <span className={`text-sm flex-1 font-medium ${item.present ? 'text-slate-800' : 'text-slate-400'}`}>{label}</span>
            </div>
            {item.present && (
              <div className="ml-1 mt-2">
                <div className="text-xs text-slate-500 mb-1.5">Severity</div>
                <div className="flex gap-1.5 flex-wrap">
                  {SEVERITY_OPTS.map(o => (
                    <button key={o.value} onClick={() => setThoughtProcess({ [key]: { ...item, severity: o.value } })}
                      className="text-xs px-2.5 py-1 rounded-lg border transition-all"
                      style={item.severity === o.value ? { background:o.color+'20', borderColor:o.color+'60', color:o.color, fontWeight:600 } : { borderColor:'#e2e8f0', color:'#64748b' }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </SectionCard>
  );
}
