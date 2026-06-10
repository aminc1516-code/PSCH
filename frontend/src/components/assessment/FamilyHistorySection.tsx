import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, CheckboxGroup, FAMILY_DISORDERS } from './SharedComponents';

export function FamilyHistorySection() {
  const { familyHistory, setFamilyHistory } = useAssessmentStore();

  return (
    <SectionCard title="Section 20 — Family Psychiatric History" icon="👨‍👩‍👧‍👦">
      {([
        { key:'father', label:'Father' },
        { key:'mother', label:'Mother' },
        { key:'brothers', label:'Brothers' },
        { key:'sisters', label:'Sisters' },
        { key:'grandparents', label:'Grandparents' },
        { key:'other', label:'Other Relatives' },
      ] as const).map(({ key, label }) => (
        <div key={key}>
          <CheckboxGroup
            label={label}
            options={FAMILY_DISORDERS}
            values={familyHistory[key]}
            onChange={(v) => setFamilyHistory({ [key]: v } as any)}
          />
        </div>
      ))}
    </SectionCard>
  );
}
