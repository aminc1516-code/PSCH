import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem } from './SharedComponents';
import { FREQUENCY_OPTIONS } from '../../types';

export function AnxietySection() {
  const { anxiety, updateAnxietySymptom, updatePanicAttacks } = useAssessmentStore();

  return (
    <SectionCard title="Section 7 — Anxiety" icon="⚡">
      {([
        { key: 'excessiveWorry', label: 'Excessive Worry' },
        { key: 'restlessness',   label: 'Restlessness' },
        { key: 'fear',           label: 'Fear / Phobia' },
        { key: 'muscleTension',  label: 'Muscle Tension' },
        { key: 'socialAnxiety',  label: 'Social Anxiety' },
      ] as const).map(({ key, label }) => {
        const d = anxiety[key];
        return (
          <SymptomRowItem
            key={key}
            label={label}
            present={(d as any).present}
            severity={(d as any).severity}
            duration={(d as any).duration}
            frequency={(d as any).frequency}
            onToggle={() => updateAnxietySymptom(key, { present: !(d as any).present, severity: !(d as any).present ? 2 : 0 })}
            onSeverity={(v) => updateAnxietySymptom(key, { severity: v as any })}
            onDuration={(v) => updateAnxietySymptom(key, { duration: v as any })}
            onFrequency={(v) => updateAnxietySymptom(key, { frequency: v as any })}
          />
        );
      })}

      {/* Panic Attacks */}
      <div className="border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3 py-2">
          <button onClick={() => updatePanicAttacks({ present: !anxiety.panicAttacks.present })}
            className={`flex-shrink-0 text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${
              anxiety.panicAttacks.present
                ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                : 'bg-transparent border-slate-300 text-slate-400 hover:border-slate-400'
            }`}>
            {anxiety.panicAttacks.present ? '● Present' : 'Absent'}
          </button>
          <span className={`text-sm flex-1 font-medium ${anxiety.panicAttacks.present ? 'text-slate-800' : 'text-slate-400'}`}>Panic Attacks</span>
        </div>
        {anxiety.panicAttacks.present && (
          <div className="ml-1 grid grid-cols-2 gap-2 mt-2">
            <div>
              <div className="text-xs text-slate-500 mb-1">Frequency</div>
              <select value={anxiety.panicAttacks.frequency}
                onChange={e => updatePanicAttacks({ frequency: e.target.value as any })}
                className="form-input text-xs py-1.5 w-full">
                {FREQUENCY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div>
              <div className="text-xs text-slate-500 mb-1">First Attack Date</div>
              <input type="date" value={anxiety.panicAttacks.firstAttackDate}
                onChange={e => updatePanicAttacks({ firstAttackDate: e.target.value })}
                className="form-input text-xs py-1.5 w-full" />
            </div>
          </div>
        )}
      </div>
    </SectionCard>
  );
}
