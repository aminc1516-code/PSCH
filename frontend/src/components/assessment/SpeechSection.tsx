import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup } from './SharedComponents';

export function SpeechSection() {
  const { speech, setSpeech } = useAssessmentStore();

  return (
    <SectionCard title="Section 12 — Speech Assessment" icon="💬">
      <RadioGroup label="Speech Rate" value={speech.rate} onChange={(v) => setSpeech({ rate: v as any })}
        options={[{value:'very_slow',label:'Very Slow'},{value:'slow',label:'Slow'},{value:'normal',label:'Normal'},{value:'fast',label:'Fast'},{value:'pressured',label:'Pressured'}]} />
      <RadioGroup label="Speech Volume" value={speech.volume} onChange={(v) => setSpeech({ volume: v as any })}
        options={[{value:'quiet',label:'Quiet'},{value:'normal',label:'Normal'},{value:'loud',label:'Loud'}]} />
      <RadioGroup label="Speech Organization" value={speech.organization} onChange={(v) => setSpeech({ organization: v as any })}
        options={[{value:'logical',label:'Logical'},{value:'circumstantial',label:'Circumstantial'},{value:'tangential',label:'Tangential'},{value:'disorganized',label:'Disorganized'}]} />
      <RadioGroup label="Speech Coherence" value={speech.coherence} onChange={(v) => setSpeech({ coherence: v as any })}
        options={[{value:'coherent',label:'Coherent'},{value:'mildly_disorganized',label:'Mildly Disorganized'},{value:'severely_disorganized',label:'Severely Disorganized'}]} />
    </SectionCard>
  );
}
