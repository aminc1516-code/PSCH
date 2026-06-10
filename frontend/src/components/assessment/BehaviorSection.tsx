import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup, SymptomRowItem } from './SharedComponents';

export function BehaviorSection() {
  const { behavior, setBehavior } = useAssessmentStore();

  return (
    <SectionCard title="Section 15 — Behavior & Observation" icon="🏃">
      <RadioGroup label="Eye Contact" value={behavior.eyeContact} onChange={(v) => setBehavior({ eyeContact: v as any })}
        options={[{value:'normal',label:'Normal'},{value:'reduced',label:'Reduced'},{value:'avoidant',label:'Avoidant'}]} />
      <RadioGroup label="Hygiene" value={behavior.hygiene} onChange={(v) => setBehavior({ hygiene: v as any })}
        options={[{value:'good',label:'Good'},{value:'fair',label:'Fair'},{value:'poor',label:'Poor'}]} />
      <RadioGroup label="Activity Level" value={behavior.activityLevel} onChange={(v) => setBehavior({ activityLevel: v as any })}
        options={[{value:'reduced',label:'Reduced'},{value:'normal',label:'Normal'},{value:'increased',label:'Increased'}]} />
      <RadioGroup label="Cooperation" value={behavior.cooperation} onChange={(v) => setBehavior({ cooperation: v as any })}
        options={[{value:'cooperative',label:'Cooperative'},{value:'partially',label:'Partially Cooperative'},{value:'uncooperative',label:'Uncooperative'}]} />
      
      <SymptomRowItem
        label="Aggressive Behavior"
        present={behavior.aggressiveBehavior.present}
        severity={behavior.aggressiveBehavior.severity}
        frequency={behavior.aggressiveBehavior.frequency}
        onToggle={() => setBehavior({ aggressiveBehavior: { ...behavior.aggressiveBehavior, present: !behavior.aggressiveBehavior.present, severity: !behavior.aggressiveBehavior.present ? 2 : 0 } })}
        onSeverity={(v) => setBehavior({ aggressiveBehavior: { ...behavior.aggressiveBehavior, severity: v as any } })}
        onFrequency={(v) => setBehavior({ aggressiveBehavior: { ...behavior.aggressiveBehavior, frequency: v as any } })}
      />
      <SymptomRowItem
        label="Social Withdrawal"
        present={behavior.socialWithdrawal.present}
        severity={behavior.socialWithdrawal.severity}
        duration={behavior.socialWithdrawal.duration}
        onToggle={() => setBehavior({ socialWithdrawal: { ...behavior.socialWithdrawal, present: !behavior.socialWithdrawal.present, severity: !behavior.socialWithdrawal.present ? 2 : 0 } })}
        onSeverity={(v) => setBehavior({ socialWithdrawal: { ...behavior.socialWithdrawal, severity: v as any } })}
        onDuration={(v) => setBehavior({ socialWithdrawal: { ...behavior.socialWithdrawal, duration: v as any } })}
      />
      
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="text-sm font-medium text-slate-700 mb-2">Impulse Control</div>
        <SymptomRowItem
          label="Pyromania (Fire-setting)"
          present={behavior.impulseControl?.pyromania.present || false}
          severity={behavior.impulseControl?.pyromania.severity}
          frequency={behavior.impulseControl?.pyromania.frequency}
          onToggle={() => setBehavior({ impulseControl: { ...behavior.impulseControl, pyromania: { ...(behavior.impulseControl?.pyromania as any), present: !(behavior.impulseControl?.pyromania.present), severity: !(behavior.impulseControl?.pyromania.present) ? 2 : 0 } as any } as any })}
          onSeverity={(v) => setBehavior({ impulseControl: { ...behavior.impulseControl, pyromania: { ...behavior.impulseControl?.pyromania, severity: v } as any } as any })}
          onFrequency={(v) => setBehavior({ impulseControl: { ...behavior.impulseControl, pyromania: { ...behavior.impulseControl?.pyromania, frequency: v } as any } as any })}
        />
        <SymptomRowItem
          label="Kleptomania (Stealing)"
          present={behavior.impulseControl?.kleptomania.present || false}
          severity={behavior.impulseControl?.kleptomania.severity}
          frequency={behavior.impulseControl?.kleptomania.frequency}
          onToggle={() => setBehavior({ impulseControl: { ...behavior.impulseControl, kleptomania: { ...(behavior.impulseControl?.kleptomania as any), present: !(behavior.impulseControl?.kleptomania.present), severity: !(behavior.impulseControl?.kleptomania.present) ? 2 : 0 } as any } as any })}
          onSeverity={(v) => setBehavior({ impulseControl: { ...behavior.impulseControl, kleptomania: { ...behavior.impulseControl?.kleptomania, severity: v } as any } as any })}
          onFrequency={(v) => setBehavior({ impulseControl: { ...behavior.impulseControl, kleptomania: { ...behavior.impulseControl?.kleptomania, frequency: v } as any } as any })}
        />
      </div>
    </SectionCard>
  );
}
