import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem } from './SharedComponents';

export function MoodSection() {
  const { mood, updateMoodSymptom } = useAssessmentStore();

  return (
    <SectionCard title="Section 6 — Mood & Emotions" icon="💭">
      {([
        { key: 'depressedMood',  label: 'Depressed Mood' },
        { key: 'anhedonia',      label: 'Loss of Interest (Anhedonia)' },
        { key: 'irritability',   label: 'Irritability' },
        { key: 'moodSwings',     label: 'Mood Swings' },
        { key: 'euphoria',       label: 'Euphoric Mood' },
        { key: 'hopelessness',   label: 'Hopelessness' },
        { key: 'excessiveGuilt', label: 'Excessive Guilt' },
      ] as const).map(({ key, label }) => {
        const d = mood[key];
        return (
          <SymptomRowItem
            key={key}
            label={label}
            present={d.present}
            severity={d.severity}
            duration={d.duration}
            frequency={d.frequency}
            onToggle={() => updateMoodSymptom(key, { present: !d.present, severity: !d.present ? 2 : 0 })}
            onSeverity={(v) => updateMoodSymptom(key, { severity: v as any })}
            onDuration={(v) => updateMoodSymptom(key, { duration: v as any })}
            onFrequency={(v) => updateMoodSymptom(key, { frequency: v as any })}
          />
        );
      })}
    </SectionCard>
  );
}
