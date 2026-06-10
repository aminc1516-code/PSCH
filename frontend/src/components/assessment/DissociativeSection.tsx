import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem } from './SharedComponents';

export function DissociativeSection() {
  const { dissociative, updateDissociativeSymptom } = useAssessmentStore();

  return (
    <SectionCard title="Section 11B — Dissociative Symptoms" icon="🌫">
      {([
        { key: 'identityDisruption', label: 'Identity Disruption (Multiple distinct personality states)' },
        { key: 'dissociativeAmnesia', label: 'Dissociative Amnesia (Inability to recall important personal information)' },
        { key: 'depersonalizationDerealization', label: 'Depersonalization / Derealization (Detachment from self or surroundings)' },
      ] as const).map(({ key, label }) => {
        const d = dissociative[key];
        return (
          <SymptomRowItem
            key={key}
            label={label}
            present={d.present}
            severity={d.severity}
            duration={d.duration}
            frequency={d.frequency}
            onToggle={() => updateDissociativeSymptom(key, { present: !d.present, severity: !d.present ? 2 : 0 })}
            onSeverity={(v) => updateDissociativeSymptom(key, { severity: v as any })}
            onDuration={(v) => updateDissociativeSymptom(key, { duration: v as any })}
            onFrequency={(v) => updateDissociativeSymptom(key, { frequency: v as any })}
          />
        );
      })}
    </SectionCard>
  );
}
