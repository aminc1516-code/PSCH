import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem, CheckboxGroup, SEVERITY_OPTS } from './SharedComponents';
import { PsychoticData } from '../../types';

export function PsychoticSection() {
  const { psychotic, setPsychotic } = useAssessmentStore();

  return (
    <SectionCard title="Section 10 — Psychotic Symptoms" icon="👁">
      {([
        { key:'auditoryHallucinations', label:'Auditory Hallucinations' },
        { key:'visualHallucinations',   label:'Visual Hallucinations' },
        { key:'tactileHallucinations',  label:'Tactile Hallucinations' },
      ] as const).map(({ key, label }) => {
        const h = psychotic[key];
        return (
          <SymptomRowItem
            key={key} label={label} present={h.present} frequency={h.frequency} duration={h.duration}
            onToggle={() => setPsychotic({ [key]: { ...h, present: !h.present, distressLevel: !h.present ? 2 : 0 } })}
            onFrequency={(v) => setPsychotic({ [key]: { ...h, frequency: v } })}
            onDuration={(v) => setPsychotic({ [key]: { ...h, duration: v } })}
            extraFields={h.present && (
              <div>
                <div className="text-xs text-slate-500 mb-1.5">Distress Level</div>
                <div className="flex gap-1.5 flex-wrap">
                  {SEVERITY_OPTS.map(o => (
                    <button key={o.value} onClick={() => setPsychotic({ [key]: { ...h, distressLevel: o.value } })}
                      className="text-xs px-2.5 py-1 rounded-lg border transition-all"
                      style={h.distressLevel === o.value ? { background:o.color+'20', borderColor:o.color+'60', color:o.color, fontWeight:600 } : { borderColor:'#e2e8f0', color:'#64748b' }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          />
        );
      })}
      {/* Delusions */}
      <div className="border-t border-slate-100 pt-3">
        <SymptomRowItem
          label="Delusions"
          present={psychotic.delusions.present}
          frequency={psychotic.delusions.frequency}
          duration={psychotic.delusions.duration}
          onToggle={() => setPsychotic({ delusions: { ...psychotic.delusions, present: !psychotic.delusions.present } })}
          onFrequency={(v) => setPsychotic({ delusions: { ...psychotic.delusions, frequency: v as any } })}
          onDuration={(v) => setPsychotic({ delusions: { ...psychotic.delusions, duration: v as any } })}
          extraFields={psychotic.delusions.present && (
            <CheckboxGroup
              label="Delusion Types"
              options={['Paranoid','Grandiose','Religious','Somatic','Mixed']}
              values={psychotic.delusions.types.map(t => t.charAt(0).toUpperCase() + t.slice(1))}
              onChange={(v) => setPsychotic({ delusions: { ...psychotic.delusions, types: v.map(x => x.toLowerCase()) as any } })}
            />
          )}
        />
      </div>
      {/* Schizotypal & Paranoia */}
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="text-sm font-medium text-slate-700 mb-2">Schizotypal & Paranoia Features</div>
        {([
          { key: 'eccentricBehavior', label: 'Eccentric Behavior / Appearance' },
          { key: 'magicalThinking', label: 'Magical Thinking / Odd Beliefs' },
          { key: 'ideasOfReference', label: 'Ideas of Reference' },
          { key: 'suspiciousness', label: 'Suspiciousness' },
          { key: 'constrictedAffect', label: 'Constricted Affect' },
          { key: 'paranoidIdeation', label: 'Paranoid Ideation' },
        ] as const).map(({ key, label }) => {
          const d = psychotic[key as keyof PsychoticData] as any;
          const present = d?.present || false;
          return (
            <SymptomRowItem
              key={key}
              label={label}
              present={present}
              severity={d?.severity}
              duration={d?.duration}
              frequency={d?.frequency}
              onToggle={() => setPsychotic({ [key]: { ...d, present: !present, severity: !present ? 2 : 0 } })}
              onSeverity={(v) => setPsychotic({ [key]: { ...d, severity: v } })}
              onDuration={(v) => setPsychotic({ [key]: { ...d, duration: v } })}
              onFrequency={(v) => setPsychotic({ [key]: { ...d, frequency: v } })}
            />
          );
        })}
      </div>
    </SectionCard>
  );
}
