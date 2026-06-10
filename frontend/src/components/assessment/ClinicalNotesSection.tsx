import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard } from './SharedComponents';

export function ClinicalNotesSection() {
  const { clinicalNotes, setClinicalNotesData } = useAssessmentStore();

  return (
    <SectionCard title="Section 21 — Psychiatrist Clinical Notes" icon="📝">
      {[
        { key:'generalImpression',     label:'General Impression',    placeholder:'Overall clinical impression of the patient...' },
        { key:'importantObservations', label:'Important Observations', placeholder:'Notable behavioral or clinical observations...' },
        { key:'diagnosticHypotheses',  label:'Diagnostic Hypotheses',  placeholder:'Differential diagnoses being considered...' },
        { key:'additionalInformation', label:'Additional Information',  placeholder:'Any other relevant clinical information...' },
      ].map(({ key, label, placeholder }) => (
        <div key={key}>
          <label className="form-label">{label}</label>
          <textarea className="form-input resize-none w-full" rows={3}
            value={(clinicalNotes as any)[key]}
            placeholder={placeholder}
            onChange={e => setClinicalNotesData({ [key]: e.target.value } as any)} />
        </div>
      ))}
    </SectionCard>
  );
}
