import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup } from './SharedComponents';

export function FunctionalSection() {
  const { functional, setFunctional } = useAssessmentStore();

  return (
    <SectionCard title="Section 18 — Functional Impairment" icon="📊">
      <RadioGroup label="School / University" value={functional.school} onChange={(v) => setFunctional({ school: v as any })}
        options={[{value:'not_applicable',label:'N/A'},{value:'no_impairment',label:'None'},{value:'mild',label:'Mild'},{value:'moderate',label:'Moderate'},{value:'severe',label:'Severe'},{value:'unable',label:'Unable'}]} />
      <RadioGroup label="Work" value={functional.work} onChange={(v) => setFunctional({ work: v as any })}
        options={[{value:'not_applicable',label:'N/A'},{value:'no_impairment',label:'None'},{value:'mild',label:'Mild'},{value:'moderate',label:'Moderate'},{value:'severe',label:'Severe'},{value:'unable',label:'Unable'}]} />
      <RadioGroup label="Family Relationships" value={functional.family} onChange={(v) => setFunctional({ family: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'mild',label:'Mild'},{value:'moderate',label:'Moderate'},{value:'severe',label:'Severe'}]} />
      <RadioGroup label="Social Relationships" value={functional.social} onChange={(v) => setFunctional({ social: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'reduced',label:'Reduced'},{value:'severely_reduced',label:'Severely Reduced'},{value:'nearly_absent',label:'Nearly Absent'}]} />
      <RadioGroup label="Daily Living Activities" value={functional.dailyLiving} onChange={(v) => setFunctional({ dailyLiving: v as any })}
        options={[{value:'independent',label:'Independent'},{value:'mild_assistance',label:'Mild Assistance'},{value:'significant_assistance',label:'Significant Assistance'},{value:'dependent',label:'Dependent'}]} />
    </SectionCard>
  );
}
