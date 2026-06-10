import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup } from './SharedComponents';

export function CognitionSection() {
  const { cognition, setCognition } = useAssessmentStore();

  return (
    <SectionCard title="Section 14 — Cognition" icon="⚙">
      <RadioGroup label="Memory" value={cognition.memory} onChange={(v) => setCognition({ memory: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'mild',label:'Mild Impairment'},{value:'moderate',label:'Moderate Impairment'},{value:'severe',label:'Severe Impairment'}]} />
      <RadioGroup label="Attention" value={cognition.attention} onChange={(v) => setCognition({ attention: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'reduced',label:'Reduced'},{value:'severely_reduced',label:'Severely Reduced'}]} />
      <RadioGroup label="Concentration" value={cognition.concentration} onChange={(v) => setCognition({ concentration: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'reduced',label:'Reduced'},{value:'severely_reduced',label:'Severely Reduced'}]} />
      <div>
        <div className="text-sm font-medium text-slate-600 mb-2">Orientation</div>
        <div className="grid grid-cols-3 gap-3">
          {(['time','place','person'] as const).map(dim => (
            <RadioGroup
              key={dim}
              label={dim.charAt(0).toUpperCase() + dim.slice(1)}
              value={cognition.orientation[dim]}
              onChange={(v) => setCognition({ orientation: { ...cognition.orientation, [dim]: v as any } })}
              options={[{value:'oriented',label:'Oriented'},{value:'disoriented',label:'Disoriented'}]}
            />
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
