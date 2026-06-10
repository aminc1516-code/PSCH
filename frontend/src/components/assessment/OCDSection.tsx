import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, SymptomRowItem, CheckboxGroup } from './SharedComponents';

export function OCDSection() {
  const { ocd, setOCD } = useAssessmentStore();

  return (
    <SectionCard title="Section 11 — Obsessions & Compulsions" icon="🔄">
      {/* Obsessions */}
      <div>
        <SymptomRowItem
          label="Obsessions"
          present={ocd.obsessions.present}
          severity={ocd.obsessions.severity}
          frequency={ocd.obsessions.frequency}
          duration={ocd.obsessions.duration}
          onToggle={() => setOCD({ obsessions: { ...ocd.obsessions, present: !ocd.obsessions.present, severity: !ocd.obsessions.present ? 2 : 0 } })}
          onSeverity={(v) => setOCD({ obsessions: { ...ocd.obsessions, severity: v as any } })}
          onFrequency={(v) => setOCD({ obsessions: { ...ocd.obsessions, frequency: v as any } })}
          onDuration={(v) => setOCD({ obsessions: { ...ocd.obsessions, duration: v as any } })}
          extraFields={ocd.obsessions.present && (
            <CheckboxGroup label="Obsession Types" options={['Contamination','Harm','Religious','Sexual','Other']}
              values={ocd.obsessions.types.map(x => x.charAt(0).toUpperCase() + x.slice(1))}
              onChange={(v) => setOCD({ obsessions: { ...ocd.obsessions, types: v.map(x=>x.toLowerCase()) as any } })} />
          )}
        />
      </div>
      {/* Compulsions */}
      <div className="border-t border-slate-100 pt-3">
        <SymptomRowItem
          label="Compulsions"
          present={ocd.compulsions.present}
          severity={ocd.compulsions.severity}
          frequency={ocd.compulsions.frequency}
          duration={ocd.compulsions.duration}
          onToggle={() => setOCD({ compulsions: { ...ocd.compulsions, present: !ocd.compulsions.present, severity: !ocd.compulsions.present ? 2 : 0 } })}
          onSeverity={(v) => setOCD({ compulsions: { ...ocd.compulsions, severity: v as any } })}
          onFrequency={(v) => setOCD({ compulsions: { ...ocd.compulsions, frequency: v as any } })}
          onDuration={(v) => setOCD({ compulsions: { ...ocd.compulsions, duration: v as any } })}
          extraFields={ocd.compulsions.present && (
            <CheckboxGroup label="Compulsion Types" options={['Washing','Checking','Counting','Repeating','Ordering','Other']}
              values={ocd.compulsions.types.map(x => x.charAt(0).toUpperCase() + x.slice(1))}
              onChange={(v) => setOCD({ compulsions: { ...ocd.compulsions, types: v.map(x=>x.toLowerCase()) as any } })} />
          )}
        />
      </div>
    </SectionCard>
  );
}
