import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, CheckboxGroup, CHIEF_COMPLAINTS } from './SharedComponents';

export function ChiefComplaintSection() {
  const { chiefComplaint, setChiefComplaint } = useAssessmentStore();

  return (
    <SectionCard title="Section 5 — Chief Complaint" icon="📋">
      <CheckboxGroup
        label="What brought the patient today? (select all that apply)"
        options={CHIEF_COMPLAINTS}
        values={chiefComplaint.complaints}
        onChange={(v) => setChiefComplaint({ complaints: v })}
      />
      <div>
        <label className="form-label mt-3">Additional Notes</label>
        <textarea className="form-input resize-none w-full" rows={2}
          value={chiefComplaint.notes}
          placeholder="Additional details about the chief complaint..."
          onChange={e => setChiefComplaint({ notes: e.target.value })} />
      </div>
    </SectionCard>
  );
}
