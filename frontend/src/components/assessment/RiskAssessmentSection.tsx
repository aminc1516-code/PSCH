import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup } from './SharedComponents';

export function RiskAssessmentSection() {
  const { risk, setRisk } = useAssessmentStore();
  const hasActiveRisk = risk.suicidalThoughts === 'active' || risk.suicideRiskLevel === 'immediate' || risk.violenceRisk === 'high';

  return (
    <SectionCard title="Section 16 — Risk Assessment" icon="🚨" warning={hasActiveRisk}>
      <RadioGroup label="Suicidal Thoughts" value={risk.suicidalThoughts} onChange={(v) => setRisk({ suicidalThoughts: v as any })}
        options={[{value:'none',label:'None'},{value:'passive',label:'Passive'},{value:'active',label:'Active'}]} />
      {(risk.suicidalThoughts === 'active' || risk.suicidalThoughts === 'passive') && (
        <div className="bg-red-50 rounded-xl p-4 space-y-3 border border-red-200">
          <div className="text-sm font-semibold text-red-700 mb-2">Risk Details</div>
          {[
            { key:'suicidePlan', label:'Has a Plan' },
            { key:'suicideMeans', label:'Means Available' },
            { key:'previousAttempts', label:'Previous Attempts' },
          ].map(({ key, label }) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={(risk as any)[key]}
                onChange={e => setRisk({ [key]: e.target.checked } as any)}
                className="rounded border-red-300 accent-red-500" />
              <span className="text-sm text-red-700">{label}</span>
            </label>
          ))}
          <RadioGroup label="Overall Suicide Risk Level" value={risk.suicideRiskLevel} onChange={(v) => setRisk({ suicideRiskLevel: v as any })}
            options={[{value:'low',label:'Low'},{value:'moderate',label:'Moderate'},{value:'high',label:'High'},{value:'immediate',label:'⚠ Immediate'}]} />
        </div>
      )}
      <div className="grid grid-cols-2 gap-4 mt-3">
        <div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={risk.selfHarm} onChange={e => setRisk({ selfHarm: e.target.checked })} className="rounded" />
            <span className="text-sm font-medium text-slate-700">Self-Harm Behavior (Non-suicidal)</span>
          </label>
        </div>
      </div>
      <div className="mt-2">
        <RadioGroup label="Violence Risk (Harm to others)" value={risk.violenceRisk} onChange={(v) => setRisk({ violenceRisk: v as any })}
          options={[{value:'low',label:'Low'},{value:'moderate',label:'Moderate'},{value:'high',label:'High'}]} />
      </div>
    </SectionCard>
  );
}
