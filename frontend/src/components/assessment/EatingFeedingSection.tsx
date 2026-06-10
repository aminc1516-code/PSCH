import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup, SymptomRowItem } from './SharedComponents';

export function EatingFeedingSection() {
  const { appetite, setAppetite, updateEatingBehavior } = useAssessmentStore();

  return (
    <SectionCard title="Section 9 — Eating & Feeding" icon="🍽">
      <RadioGroup
        label="Appetite"
        value={appetite.appetite}
        onChange={(v) => setAppetite({ appetite: v as any })}
        options={[
          { value:'normal', label:'Normal' }, { value:'increased', label:'Increased' }, { value:'decreased', label:'Decreased' },
        ]}
      />
      <RadioGroup
        label="Weight Change"
        value={appetite.weightChange}
        onChange={(v) => setAppetite({ weightChange: v as any })}
        options={[
          { value:'none', label:'No Change' }, { value:'gain', label:'Weight Gain' }, { value:'loss', label:'Weight Loss' },
        ]}
      />
      <div>
        <div className="text-sm font-medium text-slate-600 mb-2">Eating Behaviors</div>
        {([
          { key:'overeating',      label:'Overeating' },
          { key:'bingeEating',     label:'Binge Eating' },
          { key:'restrictiveEating', label:'Restrictive Eating' },
          { key:'foodAvoidance',   label:'Food Avoidance' },
          { key:'pica',            label:'Pica (Eating non-nutritive substances)' },
          { key:'compensatoryBehaviors', label:'Compensatory Behaviors (Purging, fasting, etc.)' },
        ] as const).map(({ key, label }) => {
          const b = appetite.behaviors[key];
          if (!b) return null;
          return (
            <SymptomRowItem
              key={key} label={label} present={b.present} frequency={b.frequency} duration={b.duration}
              onToggle={() => updateEatingBehavior(key as any, { present: !b.present })}
              onFrequency={(v) => updateEatingBehavior(key as any, { frequency: v })}
              onDuration={(v) => updateEatingBehavior(key as any, { duration: v })}
            />
          );
        })}
      </div>
    </SectionCard>
  );
}
