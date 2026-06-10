import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { ICD11_KNOWLEDGE_BASE, getICD11Entry } from '../utils/icd11Knowledge';
import { useUIStore } from '../store';
import { ICD11KnowledgeEntry } from '../types';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="card mb-3 overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-3 bg-[#f8fafc] hover:bg-[#f1f5f9] transition-colors text-left"
      >
        <span className="font-semibold text-sm text-[#0f172a]">{title}</span>
        <span className="text-slate-500 text-sm">{open ? '▾' : '▸'}</span>
      </button>
      {open && <div className="px-5 py-4">{children}</div>}
    </div>
  );
}

function Tag({ text, color = '#3b82f6' }: { text: string; color?: string }) {
  return (
    <span className="inline-block text-xs px-2 py-0.5 rounded-full mr-1.5 mb-1.5 border"
      style={{ background: color + '20', color, borderColor: color + '50' }}>
      {text}
    </span>
  );
}

function ListItems({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-slate-500">
          <span className="text-blue-600 mt-0.5 flex-shrink-0">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DiagDetailView({ entry, onClose }: { entry: ICD11KnowledgeEntry; onClose: () => void }) {
  return createPortal(
    <div className="fixed inset-0 z-[100] bg-[#f8fafc] overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white border-b border-[#0f172a] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="text-slate-500 hover:text-[#0f172a] text-xl mr-1">←</button>
          <span className="font-mono text-sm bg-blue-100 text-blue-600 border border-blue-200 px-2 py-0.5 rounded">
            {entry.icdCode}
          </span>
          <div>
            <h1 className="font-semibold text-[#0f172a] text-base">{entry.disorderName}</h1>
            <p className="text-xs text-slate-500">{entry.category}</p>
          </div>
        </div>
        <button onClick={onClose}
          className="text-slate-500 hover:text-[#0f172a] text-2xl">×</button>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-0">
        {/* Description */}
        <div className="card p-5 mb-3">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.description}</p>
        </div>

        {/* Essential Features */}
        <Section title="Essential Features">
          <ListItems items={entry.essentialFeatures} />
        </Section>

        {/* Boundary with Normality */}
        <Section title="Boundary with Normality">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.boundaryWithNormality}</p>
        </Section>

        {/* Diagnostic Requirements */}
        <Section title="Diagnostic Requirements">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-emerald-600 mb-2">Required Symptoms</p>
              <div className="flex flex-wrap">
                {entry.diagnosticRequirements.required.map(s => <Tag key={s} text={s} color="#10b981" />)}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Supporting Symptoms</p>
              <div className="flex flex-wrap">
                {entry.diagnosticRequirements.supporting.slice(0,10).map(s => <Tag key={s} text={s} color="#3b82f6" />)}
              </div>
            </div>
            {entry.diagnosticRequirements.exclusions.length > 0 && (
              <div>
                <p className="text-xs font-medium text-red-600 mb-2">Exclusion Criteria</p>
                <div className="flex flex-wrap">
                  {entry.diagnosticRequirements.exclusions.map(s => <Tag key={s} text={s} color="#ef4444" />)}
                </div>
              </div>
            )}
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Thresholds</p>
              <div className="space-y-1 text-xs text-slate-500">
                <div>Min Required: <span className="text-blue-600">{entry.diagnosticRequirements.minRequired}</span></div>
                <div>Min Supporting: <span className="text-blue-600">{entry.diagnosticRequirements.minSupporting}</span></div>
                <div>Duration: <span className="text-yellow-600">{entry.diagnosticRequirements.durationLabel}</span></div>
                <div>Severity: <span className="text-orange-600">{entry.diagnosticRequirements.severityLabel}</span></div>
              </div>
            </div>
          </div>
        </Section>

        {/* Differential Diagnoses */}
        <Section title="Differential Diagnoses">
          <div className="space-y-2">
            {entry.differentialDiagnoses.map(d => (
              <div key={d.code} className="flex items-start gap-3 p-3 bg-[#f8fafc] rounded-lg">
                <span className="font-mono text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded flex-shrink-0">{d.code}</span>
                <div>
                  <div className="text-sm font-medium text-[#0f172a]">{d.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{d.distinction}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Severity Specifiers */}
        <Section title="Severity Specifiers">
          <div className="space-y-2">
            {entry.severitySpecifiers.map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className={`text-xs font-medium px-2 py-0.5 rounded flex-shrink-0 ${
                  s.level.includes('Mild') ? 'bg-emerald-50 text-emerald-600' :
                  s.level.includes('Moderate') ? 'bg-yellow-50 text-yellow-600' :
                  'bg-red-50 text-red-600'
                }`}>{s.level}</span>
                <span className="text-sm text-slate-500">{s.description}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Course Specifiers */}
        <Section title="Course Specifiers">
          <div className="flex flex-wrap">
            {entry.courseSpecifiers.map(s => <Tag key={s} text={s} color="#8b5cf6" />)}
          </div>
        </Section>

        {/* Associated Features */}
        <Section title="Associated Features">
          <div className="flex flex-wrap">
            {entry.associatedFeatures.map(f => <Tag key={f} text={f} color="#06b6d4" />)}
          </div>
        </Section>

        {/* Clinical Considerations */}
        <Section title="Developmental Presentation">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.developmentalPresentation}</p>
        </Section>
        <Section title="Cultural Considerations">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.culturalConsiderations}</p>
        </Section>
        <Section title="Gender-Related Features">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.genderRelatedFeatures}</p>
        </Section>
        <Section title="Age-Related Features">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.ageRelatedFeatures}</p>
        </Section>
        <Section title="Functional Impact">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.functionalImpact}</p>
        </Section>

        {/* Clinical Notes */}
        <Section title="Clinical Notes">
          <p className="text-sm text-slate-500 leading-relaxed">{entry.clinicalNotes}</p>
        </Section>

        {/* Related Disorders */}
        <Section title="Related Disorders">
          <div className="flex flex-wrap">
            {entry.relatedDisorders.map(r => <Tag key={r} text={r} color="#f59e0b" />)}
          </div>
        </Section>

        {/* References */}
        <Section title="References">
          <ListItems items={entry.references} />
        </Section>
      </div>
    </div>,
    document.body
  );
}

export default function ICD11Page() {
  const { lang } = useUIStore();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ICD11KnowledgeEntry | null>(null);

  const filtered = ICD11_KNOWLEDGE_BASE.filter(e =>
    e.icdCode.toLowerCase().includes(search.toLowerCase()) ||
    e.disorderName.toLowerCase().includes(search.toLowerCase()) ||
    e.category.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [...new Set(ICD11_KNOWLEDGE_BASE.map(e => e.category))];

  if (selected) return <DiagDetailView entry={selected} onClose={() => setSelected(null)} />;

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-[#0f172a]">ICD-11 Knowledge Base</h1>
          <p className="text-sm text-slate-500 mt-0.5">{ICD11_KNOWLEDGE_BASE.length} disorders · Full clinical reference</p>
        </div>
      </div>

      <input
        type="text" value={search} onChange={e => setSearch(e.target.value)}
        placeholder="Search by code, name, or category…"
        className="form-input w-full mb-5"
      />

      {categories.map(cat => {
        const entries = filtered.filter(e => e.category === cat);
        if (!entries.length) return null;
        return (
          <div key={cat} className="mb-6">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-1">{cat}</h2>
            <div className="space-y-2">
              {entries.map(entry => (
                <button
                  key={entry.icdCode}
                  onClick={() => setSelected(entry)}
                  className="w-full card p-4 text-left hover:border-[#cbd5e1] hover:bg-[#f8fafc] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded flex-shrink-0">
                      {entry.icdCode}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#0f172a] text-sm">{entry.disorderName}</div>
                      <div className="text-xs text-slate-500 mt-0.5 truncate">{entry.description.slice(0, 100)}…</div>
                    </div>
                    <span className="text-slate-500 group-hover:text-blue-600 transition-colors text-lg flex-shrink-0">→</span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {entry.diagnosticRequirements.required.slice(0,4).map(s => (
                      <span key={s} className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-300 rounded-full px-1.5 py-0.5">{s}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { DiagDetailView, getICD11Entry };
