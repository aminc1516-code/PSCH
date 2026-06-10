import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem } from './SharedComponents';

export function NeurodevelopmentalSection() {
  const { neurodevelopmental, updateNeurodevelopmentalSymptom } = useAssessmentStore();

  return (
    <SectionCard title="Section 5B — Neurodevelopmental" icon="🧠">
      {([
        { key: 'socialReciprocityDeficits', label: 'Deficits in Social Reciprocity' },
        { key: 'restrictedRepetitiveBehaviors', label: 'Restricted/Repetitive Behaviors' },
        { key: 'sensoryAtypicalities', label: 'Sensory Atypicalities (Hypo/Hyper-reactive)' },
        { key: 'intellectualDeficits', label: 'Intellectual Deficits' },
        { key: 'adaptiveFunctioningDeficits', label: 'Adaptive Functioning Deficits' },
        { key: 'motorTics', label: 'Motor Tics' },
        { key: 'vocalTics', label: 'Vocal Tics' },
      ] as const).map(({ key, label }) => {
        const d = neurodevelopmental[key];
        return (
          <SymptomRowItem
            key={key}
            label={label}
            present={d.present}
            severity={d.severity}
            duration={d.duration}
            frequency={d.frequency}
            onToggle={() => updateNeurodevelopmentalSymptom(key, { present: !d.present, severity: !d.present ? 2 : 0 })}
            onSeverity={(v) => updateNeurodevelopmentalSymptom(key, { severity: v as any })}
            onDuration={(v) => updateNeurodevelopmentalSymptom(key, { duration: v as any })}
            onFrequency={(v) => updateNeurodevelopmentalSymptom(key, { frequency: v as any })}
          />
        );
      })}
    </SectionCard>
  );
}
