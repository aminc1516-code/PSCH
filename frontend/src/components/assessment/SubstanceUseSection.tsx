import React from 'react';
import { useAssessmentStore } from '../../store';
import { SectionCard, RadioGroup, CheckboxGroup, FAMILY_DISORDERS } from './SharedComponents';

export function SubstanceUseSection() {
  const { substanceUse, setSubstanceUse } = useAssessmentStore();

  return (
    <SectionCard title="Section 17 — Substance Use & Addictions" icon="⚠️">
      <div className="space-y-4">
        {([
          { key:'tobacco',  label:'Tobacco',  opts:['never','former','current'] },
          { key:'alcohol',  label:'Alcohol',  opts:['never','occasional','weekly','daily'] },
          { key:'cannabis', label:'Cannabis', opts:['never','past','current'] },
          { key:'cocaine',  label:'Cocaine',  opts:['never','past','current'] },
          { key:'opioids',  label:'Opioids',  opts:['never','past','current'] },
        ] as const).map(({ key, label, opts }) => {
          const s = substanceUse[key];
          return (
            <div key={key} className="border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-medium text-slate-700 w-20">{label}</span>
                {opts.map(o => (
                  <button key={o} onClick={() => setSubstanceUse({ [key]: { ...s, status: o } } as any)}
                    className={`text-xs px-3 py-1 rounded-xl border transition-all capitalize ${
                      s.status === o ? 'bg-sky-50 border-sky-400 text-sky-700 font-semibold' : 'border-slate-200 text-slate-500'
                    }`}>
                    {o}
                  </button>
                ))}
              </div>
              {s.status !== '' && s.status !== 'never' && (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <input placeholder="Frequency (e.g. daily)" value={s.frequency}
                    onChange={e => setSubstanceUse({ [key]: { ...s, frequency: e.target.value } } as any)}
                    className="form-input text-xs py-1.5" />
                  <input placeholder="Duration (e.g. 2 years)" value={s.duration}
                    onChange={e => setSubstanceUse({ [key]: { ...s, duration: e.target.value } } as any)}
                    className="form-input text-xs py-1.5" />
                </div>
              )}
            </div>
          );
        })}

        <div>
          <label className="form-label">Other Substances</label>
          <input value={substanceUse.other.text} placeholder="Specify substance..."
            onChange={e => setSubstanceUse({ other: { ...substanceUse.other, text: e.target.value } })}
            className="form-input w-full" />
        </div>

        {/* Gaming */}
        <div className="border rounded-xl p-3 bg-slate-50">
          <div className="text-sm font-semibold text-slate-700 mb-2">🎮 Gaming</div>
          <RadioGroup label="Hours Per Day" value={substanceUse.gaming.hoursPerDay} onChange={(v) => setSubstanceUse({ gaming: { ...substanceUse.gaming, hoursPerDay: v as any } })}
            options={[{value:'<1',label:'<1h'},{value:'1-3',label:'1–3h'},{value:'3-5',label:'3–5h'},{value:'5-8',label:'5–8h'},{value:'8+',label:'8+h'}]} />
          <div className="flex flex-wrap gap-3 mt-2">
            {[{key:'lossOfControl',label:'Loss of Control'},{key:'schoolWorkImpact',label:'School/Work Impact'},{key:'relationshipImpact',label:'Relationship Impact'}].map(({key,label}) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={(substanceUse.gaming as any)[key]}
                  onChange={e => setSubstanceUse({ gaming: { ...substanceUse.gaming, [key]: e.target.checked } })} className="rounded" />
                <span className="text-xs text-slate-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Gambling */}
        <div className="border rounded-xl p-3 bg-slate-50">
          <div className="text-sm font-semibold text-slate-700 mb-2">🎲 Gambling</div>
          <RadioGroup label="" value={substanceUse.gambling.status} onChange={(v) => setSubstanceUse({ gambling: { ...substanceUse.gambling, status: v as any } })}
            options={[{value:'never',label:'Never'},{value:'occasional',label:'Occasional'},{value:'frequent',label:'Frequent'},{value:'problematic',label:'Problematic'}]} />
          {substanceUse.gambling.status !== '' && substanceUse.gambling.status !== 'never' && (
            <div className="flex flex-wrap gap-3 mt-2">
              {[{key:'lossOfControl',label:'Loss of Control'},{key:'financialProblems',label:'Financial Problems'},{key:'relationshipProblems',label:'Relationship Problems'}].map(({key,label}) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={(substanceUse.gambling as any)[key]}
                    onChange={e => setSubstanceUse({ gambling: { ...substanceUse.gambling, [key]: e.target.checked } })} className="rounded" />
                  <span className="text-xs text-slate-700">{label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  );
}
