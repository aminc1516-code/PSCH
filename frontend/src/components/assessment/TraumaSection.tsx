import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem } from './SharedComponents';

export function TraumaSection() {
  const { trauma, setTrauma } = useAssessmentStore();

  return (
    <SectionCard title="Section 19 — Trauma & Stressor-Related" icon="🌪">
      {([
        { key: 'physicalAbuse', label: 'Physical Abuse' },
        { key: 'emotionalAbuse', label: 'Emotional/Psychological Abuse' },
        { key: 'sexualAbuse', label: 'Sexual Abuse' },
        { key: 'bullying', label: 'Severe Bullying' },
        { key: 'neglect', label: 'Severe Neglect' },
        { key: 'domesticViolence', label: 'Exposure to Domestic Violence' },
        { key: 'majorLifeTrauma', label: 'Other Major Life Trauma (Accident, disaster, etc.)' },
      ] as const).map(({ key, label }) => {
        const d = trauma[key as keyof typeof trauma];
        if (!d || !('ageAtOccurrence' in d)) return null; // safety check
        return (
          <div key={key} className="border-b border-slate-100 last:border-0 py-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setTrauma({ [key]: { ...d, present: !d.present } } as any)}
                className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
                  d.present ? 'bg-emerald-50 border-emerald-400 text-emerald-600' : 'border-slate-300 text-slate-400'
                }`}>
                {d.present ? '● Present' : 'Absent'}
              </button>
              <span className={`text-sm flex-1 font-medium ${d.present ? 'text-slate-800' : 'text-slate-400'}`}>{label}</span>
            </div>
            {d.present && (
              <div className="ml-1 mt-2 grid grid-cols-2 gap-2">
                <div>
                  <div className="text-xs text-slate-500 mb-1">Age at Occurrence</div>
                  <input type="text" value={d.ageAtOccurrence} onChange={e => setTrauma({ [key]: { ...d, ageAtOccurrence: e.target.value } } as any)}
                    className="form-input text-xs py-1.5 w-full" placeholder="e.g. 5-7 years" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">Duration</div>
                  <input type="text" value={d.duration} onChange={e => setTrauma({ [key]: { ...d, duration: e.target.value } } as any)}
                    className="form-input text-xs py-1.5 w-full" placeholder="e.g. 2 years" />
                </div>
              </div>
            )}
          </div>
        );
      })}

      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="text-sm font-medium text-slate-700 mb-2">Complex PTSD Features</div>
        {([
          { key: 'affectDysregulation', label: 'Affect Dysregulation' },
          { key: 'negativeSelfConcept', label: 'Negative Self-Concept (Worthlessness/Guilt related to trauma)' },
          { key: 'interpersonalDifficulties', label: 'Interpersonal Difficulties (Sustained)' },
        ] as const).map(({ key, label }) => {
          const d = trauma[key as keyof typeof trauma];
          if (!d || !('severity' in d)) return null;
          return (
            <SymptomRowItem
              key={key} label={label} present={d.present} severity={(d as any).severity} duration={(d as any).duration} frequency={(d as any).frequency}
              onToggle={() => setTrauma({ [key]: { ...d, present: !d.present, severity: !d.present ? 2 : 0 } } as any)}
              onSeverity={(v) => setTrauma({ [key]: { ...d, severity: v } } as any)}
              onDuration={(v) => setTrauma({ [key]: { ...d, duration: v } } as any)}
              onFrequency={(v) => setTrauma({ [key]: { ...d, frequency: v } } as any)}
            />
          );
        })}
      </div>
    </SectionCard>
  );
}
