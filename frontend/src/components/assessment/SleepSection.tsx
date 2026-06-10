import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup, SymptomRowItem } from './SharedComponents';

export function SleepSection() {
  const { sleep, setSleep, updateSleepProblem } = useAssessmentStore();

  return (
    <SectionCard title="Section 8 — Sleep Assessment" icon="🌙">
      <RadioGroup
        label="Average Sleep Duration"
        value={sleep.duration}
        onChange={(v) => setSleep({ duration: v as any })}
        options={[
          { value:'less_than_3', label:'<3 hours' },
          { value:'3_5',         label:'3–5 hours' },
          { value:'5_7',         label:'5–7 hours' },
          { value:'7_9',         label:'7–9 hours' },
          { value:'more_than_9', label:'>9 hours' },
        ]}
      />
      <div>
        <div className="text-sm font-medium text-slate-600 mb-2">Sleep Problems</div>
        {([
          { key: 'difficultyFallingAsleep', label: 'Difficulty Falling Asleep' },
          { key: 'frequentAwakening',       label: 'Frequent Awakening' },
          { key: 'earlyAwakening',          label: 'Early Awakening' },
          { key: 'nightmares',              label: 'Nightmares' },
          { key: 'restlessSleep',           label: 'Restless Sleep' },
          { key: 'excessiveSleeping',       label: 'Excessive Sleeping' },
          { key: 'daytimeSleepiness',       label: 'Daytime Sleepiness' },
        ] as const).map(({ key, label }) => {
          const p = sleep.problems[key];
          return (
            <SymptomRowItem
              key={key}
              label={label}
              present={p.present}
              frequency={p.frequency}
              duration={p.duration}
              onToggle={() => updateSleepProblem(key, { present: !p.present })}
              onFrequency={(v) => updateSleepProblem(key, { frequency: v as any })}
              onDuration={(v) => updateSleepProblem(key, { duration: v as any })}
            />
          );
        })}
      </div>
      <RadioGroup
        label="Sleep Quality"
        value={sleep.quality}
        onChange={(v) => setSleep({ quality: v as any })}
        options={[
          { value:'very_poor', label:'Very Poor' },
          { value:'poor',      label:'Poor' },
          { value:'fair',      label:'Fair' },
          { value:'good',      label:'Good' },
          { value:'excellent', label:'Excellent' },
        ]}
      />
    </SectionCard>
  );
}
