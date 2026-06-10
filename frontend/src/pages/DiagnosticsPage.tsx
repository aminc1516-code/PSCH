import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { DiagnosticResult } from '../types';
import { assessmentApi } from '../utils/api';
import { runDiagnosticEngine } from '../utils/diagnosticEngine';
import { getICD11Entry } from '../utils/icd11Knowledge';
import { DiagDetailView } from './LibraryPage';

// DSM-5 database now moved to LibraryPage

// Crosswalk notes
function getCrosswalkNote(code: string): string {
  const notes: Record<string, string> = {
    '6A70':'ICD-11 and DSM-5 criteria are broadly equivalent. ICD-11 requires fewer minimum symptoms; DSM-5 specifies exactly 5+ from a list of 9. Both require ≥2 weeks.',
    '6A71':'Maps to DSM-5 MDD Recurrent. ICD-11 treats this as a separate category; DSM-5 uses a specifier on MDD.',
    '6A73':'Near-identical to DSM-5 Persistent Depressive Disorder. Both require 2-year duration.',
    '6A80':'ICD-11 and DSM-5 Bipolar I are conceptually identical. Both require ≥1 manic episode ≥7 days.',
    '6A81':'Equivalent to DSM-5 Bipolar II. Both require hypomanic (≥4 days) + recurrent depressive episodes, no full mania.',
    '6A00':'ICD-11 requires 1 month active phase; DSM-5 requires 6 months total including prodrome/residual.',
    '6A20':'Very similar. DSM-5 requires ≥2 weeks of psychosis without mood; ICD-11 is less prescriptive.',
    '6A24':'DSM-5: 1 day–1 month; ICD-11: up to 3 months. Both require full premorbid return.',
    '6B00':'ICD-11 specifies ≥3 months; DSM-5 specifies ≥6 months. Both require excessive uncontrollable worry.',
    '6B01':'Essentially identical. Recurrent unexpected panic attacks + ≥1 month anticipatory anxiety.',
    '6B04':'Identical criteria. Both ≥6 months of marked fear of social scrutiny causing avoidance.',
    '6B41':'ICD-11: 3 clusters; DSM-5: 4 clusters (adds negative cognitions/mood). ICD-11 has Complex PTSD (not in DSM-5).',
    '6B43':'DSM-5 specifies 9+ symptoms across 5 categories; ICD-11 less prescriptive. Both resolve <4 weeks.',
    '6B72':'Identical in both systems. Insight specifiers aligned.',
    '6B73':'Equivalent BDD. Both: preoccupation with perceived appearance flaws + repetitive behaviours.',
    '6C90':'DSM-5 uses severity specifiers (mild/moderate/severe); ICD-11 uses "Dependence".',
    '6A60':'Equivalent ADHD inattentive. Thresholds: ≥6 children, ≥5 adults ≥17. Both onset <age 12.',
    '6A61':'Equivalent ADHD hyperactive-impulsive. Same thresholds.',
    '6D10':'DSM-5 categorical (BPD); ICD-11 dimensional severity + borderline pattern specifier.',
  };
  return notes[code] ?? 'This ICD-11 category has a corresponding DSM-5 equivalent. Specific thresholds or duration requirements may differ.';
}

// Score ring
function ScoreRing({ score }: { score: number }) {
  const color = score >= 75 ? '#10b981' : score >= 55 ? '#f59e0b' : score >= 35 ? '#f97316' : '#ef4444';
  const r = 28, circ = 2 * Math.PI * r, dash = (score / 100) * circ;
  return (
    <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
      <svg width="64" height="64" className="-rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="#e2e8f0" strokeWidth="4" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
          style={{ transition:'stroke-dasharray 0.6s ease' }} />
      </svg>
      <div className="absolute text-center">
        <div className="text-sm font-bold leading-none" style={{ color }}>{score}%</div>
      </div>
    </div>
  );
}

// ─── ICD-11 Result Card ────────────────────────────────────────────
function ICD11Card({ diag, rank, confirmed, t, onConfirm, onViewDetails, onClearConfirm }: {
  diag: DiagnosticResult; rank: number; confirmed: boolean;
  t: ReturnType<typeof getLang>;
  onConfirm: () => void; onViewDetails: () => void; onClearConfirm: () => void;
}) {
  const [expanded, setExpanded] = useState(rank === 0);
  const confColor = diag.score >= 70 ? '#10b981' : diag.score >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className={`card overflow-hidden transition-all duration-200
      ${rank === 0 && !confirmed ? 'border-blue-400 shadow-blue-50 shadow-lg' : ''}
      ${confirmed ? 'border-emerald-400' : ''}
    `}>
      <button onClick={() => setExpanded(e => !e)}
        className="w-full px-5 py-4 flex items-start gap-4 text-left hover:bg-[#f8fafc] transition-colors">
        <div className="text-sm text-slate-500 w-5 flex-shrink-0 pt-1 font-mono">{rank+1}.</div>
        <ScoreRing score={diag.score} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            {rank === 0 && !confirmed && (
              <span className="text-[10px] bg-blue-100 text-blue-600 border border-blue-200 px-1.5 py-0.5 rounded-full">{t.diag.topMatch}</span>
            )}
            {confirmed && (
              <span className="text-[10px] bg-emerald-100 text-emerald-600 border border-emerald-300 px-1.5 py-0.5 rounded-full">✓ {t.diag.confirmed}</span>
            )}
            <span className="font-mono text-[10px] bg-slate-900 text-blue-600 px-1.5 py-0.5 rounded">{diag.code}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full border font-medium capitalize"
              style={{ background:confColor+'15', borderColor:confColor+'40', color:confColor }}>
              {diag.confidence}
            </span>
            {diag.cappedByDuration && <span className="text-[10px] text-yellow-600">⏱</span>}
            {diag.warning && (
              <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-300 px-1.5 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                ⚠️ Clinical Warning
              </span>
            )}
          </div>
          <div className="font-semibold text-[#0f172a] text-sm">{diag.name}</div>
          <div className="text-xs text-slate-500 mt-0.5">
            ✓ {diag.matchedRequired.length + diag.matchedSupporting.length} {t.diag.matched.toLowerCase()}
            {diag.missingRequired.length > 0 && <span className="text-red-600 ml-2">✗ {diag.missingRequired.length} {t.diag.missing.toLowerCase()}</span>}
          </div>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {diag.matchedRequired.map(s => (
              <span key={s} className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-300 px-1.5 py-0.5 rounded-full">{s}</span>
            ))}
            {diag.matchedSupporting.slice(0,3).map(s => (
              <span key={s} className="text-[10px] bg-slate-900 text-slate-500 border border-[#cbd5e1] px-1.5 py-0.5 rounded-full">{s}</span>
            ))}
            {diag.matchedSupporting.length > 3 && (
              <span className="text-[10px] text-slate-500">+{diag.matchedSupporting.length-3}</span>
            )}
          </div>
        </div>
        <span className="text-slate-500 text-sm flex-shrink-0 mt-1">{expanded ? '▾' : '▸'}</span>
      </button>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-100 px-5 pb-5 animate-slide-up">
          {/* Clinical Warning Alert Box */}
          {diag.warning && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-start gap-2">
              <span className="text-base mt-0.5">⚠️</span>
              <div>
                <div className="font-bold mb-0.5">Tiered Clinical Exclusion Warning</div>
                <div className="leading-relaxed">{diag.warning}</div>
              </div>
            </div>
          )}
          
          <p className="text-xs text-slate-500 leading-relaxed mt-4 mb-4">{diag.description}</p>

          {/* Eligibility Banner */}
          <div className={`mb-4 px-3 py-2 rounded border text-xs font-medium ${
            diag.eligibleForConfirmation 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            {diag.eligibleForConfirmation 
              ? '✓ Eligible for Confirmation' 
              : '✗ Not Eligible for Confirmation'}
          </div>

          {/* Score Breakdown Table */}
          <div className="bg-slate-50 border border-slate-200 rounded p-3 mb-4">
            <div className="text-xs font-bold text-slate-700 mb-2">Score Breakdown (Max 100)</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Required Criteria:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.requiredScore} / 50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Severity:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.severityScore} / 10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Supporting Criteria:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.supportingScore} / 20</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Frequency:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.frequencyScore} / 5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Duration:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.durationScore} / 10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Functional Impairment:</span>
                <span className="font-mono text-slate-800">{diag.breakdown.functionalScore} / 5</span>
              </div>
            </div>
            {diag.breakdown.penaltyScore > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between text-xs text-red-600">
                <span>Penalties Applied:</span>
                <span className="font-mono">-{diag.breakdown.penaltyScore}</span>
              </div>
            )}
            <div className="mt-2 pt-2 border-t border-slate-200 flex justify-between text-xs font-bold text-slate-800">
              <span>Final Score:</span>
              <span className="font-mono">{diag.score}</span>
            </div>
          </div>

          {/* Penalties List */}
          {diag.breakdown.penaltiesApplied.length > 0 && (
            <div className="mb-4">
              <div className="text-xs font-semibold text-red-600 mb-1">Triggered Penalties</div>
              <ul className="list-disc pl-4 text-xs text-red-500 space-y-0.5">
                {diag.breakdown.penaltiesApplied.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          )}

          {/* Missing Criteria */}
          {(diag.breakdown.missingRequired.length > 0 || diag.breakdown.missingSupporting.length > 0) && (
            <div className="mb-4">
              <div className="text-xs font-semibold text-slate-600 mb-1">Missing Criteria</div>
              <div className="flex flex-wrap gap-1">
                {diag.breakdown.missingRequired.map(m => (
                  <span key={m} className="text-[10px] bg-red-50 text-red-600 border border-red-200 px-1.5 py-0.5 rounded">Req: {m}</span>
                ))}
                {diag.breakdown.missingSupporting.map(m => (
                  <span key={m} className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded">Sup: {m}</span>
                ))}
              </div>
            </div>
          )}

          {/* DSM-5 crosswalk inline */}
          {diag.dsm5Code && (
            <div className="mb-4 rounded-lg bg-indigo-50/30 border border-indigo-200/50 p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold text-indigo-600 tracking-widest uppercase">DSM-5</span>
                <span className="font-mono text-xs text-indigo-600">{diag.dsm5Code}</span>
                <span className="text-xs text-indigo-700">{diag.dsm5Name}</span>
              </div>
              <p className="text-[11px] text-indigo-500 leading-relaxed">{getCrosswalkNote(diag.code)}</p>
              {diag.specifiers && diag.specifiers.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {diag.specifiers.map(s => (
                    <span key={s} className="text-[10px] bg-indigo-100 border border-indigo-200 text-indigo-700 px-1.5 py-0.5 rounded-full">{s}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Differential */}
          {diag.differential && diag.differential.length > 0 && (
            <div className="border-t border-[#0f172a] pt-3 mb-4">
              <span className="text-xs text-slate-500 mr-2">{t.diag.differential}:</span>
              {diag.differential.map(c => (
                <span key={c} className="inline-block text-xs bg-slate-900 text-slate-500 rounded px-1.5 py-0.5 mr-1 font-mono">{c}</span>
              ))}
            </div>
          )}

          <div className="border-t border-slate-100 pt-3 flex justify-between items-center gap-3">
            <div>
              {confirmed ? (
                <button onClick={(e) => { e.stopPropagation(); onClearConfirm(); }}
                  className="btn-danger text-xs py-1.5 px-3">
                  ✕ {t.diag.changeDiag || 'Clear Confirmation'}
                </button>
              ) : (
                diag.eligibleForConfirmation && (
                  <button onClick={(e) => { e.stopPropagation(); onConfirm(); }}
                    className="btn-success text-xs py-1.5 px-3">
                    ✓ {t.diag.confirm}
                  </button>
                )
              )}
            </div>

            {getICD11Entry(diag.code) && (
              <button onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors">
                📖 View Full Clinical Details
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Removed DSM5Card

// ─── Section Divider ───────────────────────────────────────────────
function SectionDivider({ icon, label, subtitle, color }: {
  icon: string; label: string; subtitle: string; color: 'blue' | 'indigo';
}) {
  const styles = color === 'blue'
    ? { bg:'bg-slate-900', border:'border-blue-200', text:'text-blue-600', sub:'text-slate-500', line:'bg-blue-100' }
    : { bg:'bg-indigo-50/60', border:'border-indigo-200', text:'text-indigo-600', sub:'text-indigo-600', line:'bg-indigo-800/40' };
  return (
    <div className={`rounded-xl border ${styles.border} ${styles.bg} px-5 py-4 mb-4`}>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <div className={`text-sm font-bold ${styles.text}`}>{label}</div>
          <div className={`text-xs ${styles.sub}`}>{subtitle}</div>
        </div>
        <div className={`h-0.5 w-16 ${styles.line} rounded`} />
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────
export default function DiagnosticsPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const isRTL = lang === 'ar';
  const {
    diagnosticResults, confirmedDiagnosis, setConfirmedDiagnosis,
    setDiagnosticResults, setEngineRan, currentAssessment, engineRan, getAssessmentPayload,
  } = useAssessmentStore();

  const [activeSystem, setActiveSystem] = useState<'icd' | 'dsm'>('icd');

  const [icd11DetailLocal, setIcd11DetailLocal] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const presentCount = diagnosticResults.length > 0 ? diagnosticResults[0].matchedRequired.length + diagnosticResults[0].matchedSupporting.length : 0;

  async function handleRunEngine() {
    const payload = getAssessmentPayload();
    const results = runDiagnosticEngine(payload as any);
    setDiagnosticResults(results);
    if (currentAssessment) {
      try { await assessmentApi.update(currentAssessment._id, { ...payload, diagnosticResults: results }); }
      catch { /* fallback to local */ }
    }
    setEngineRan(true);
  }

  async function handleConfirm(diag: DiagnosticResult) {
    const confirmed = { code:diag.code, name:diag.name, score:diag.score, confirmedAt:new Date().toISOString(), confirmedBy:'' };
    setConfirmedDiagnosis(confirmed);
    if (currentAssessment) {
      try { await assessmentApi.confirmDiagnosis(currentAssessment._id, { code:diag.code, name:diag.name, score:diag.score }); }
      catch { /* local ok */ }
    }
  }

  const icd11Entry = icd11DetailLocal ? getICD11Entry(icd11DetailLocal) : null;
  if (icd11Entry) return <DiagDetailView entry={icd11Entry} onClose={() => setIcd11DetailLocal(null)} />;

  // Pre-compute list slices to avoid IIFEs inside JSX
  const nonZeroResults = diagnosticResults.filter(d => d.score > 0);
  const icdVisible = showAll ? nonZeroResults : nonZeroResults.slice(0, 4);
  const icdHiddenCount = nonZeroResults.length - 4;

  const dsmResults = diagnosticResults.filter(d => d.dsm5Code && d.score > 0);
  const dsmVisible = showAll ? dsmResults : dsmResults.slice(0, 4);
  const dsmHiddenCount = dsmResults.length - 4;

  const confirmedDsm = diagnosticResults.find(d => d.code === confirmedDiagnosis?.code);

  if (!engineRan) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="text-5xl mb-4">🔬</div>
        <h2 className="text-lg font-medium text-[#0f172a] mb-2">{t.diag.title}</h2>
        <p className="text-sm text-slate-500 mb-6 max-w-sm">
          {presentCount === 0 ? t.diag.runEngineFirst : `${presentCount} ${t.diag.recordedSymptoms}`}
        </p>
        <div className="flex gap-3">
          <button onClick={() => navigate('/assessment')} className="btn-secondary">← {t.common.back}</button>
          {presentCount > 0 && <button onClick={handleRunEngine} className="btn-primary">🔬 {t.diag.runEngine}</button>}
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 max-w-3xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-[#0f172a]">{t.diag.title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {diagnosticResults.length} {t.diag.possible.toLowerCase()} · {presentCount} {t.assessment.symptomsPresent}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/assessment')} className="btn-secondary text-sm py-1.5">← {t.common.back}</button>
          <button onClick={handleRunEngine} className="btn-secondary text-sm py-1.5">↺</button>
        </div>
      </div>

      {/* Confirmed Diagnosis Banner */}
      {confirmedDiagnosis && (
        <div className="mb-5 bg-emerald-50 border border-emerald-300 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <div className="text-xs text-emerald-600 font-medium mb-0.5">{t.diag.confirmed}</div>
              <div className="font-semibold text-[#0f172a] flex items-center gap-2 flex-wrap">
                <span className="font-mono text-blue-600 text-sm">{confirmedDiagnosis.code}</span>
                <span>{confirmedDiagnosis.name}</span>
              </div>
              {confirmedDsm?.dsm5Code && (
                <div className="text-xs text-indigo-600 mt-0.5">DSM-5: {confirmedDsm.dsm5Code} — {confirmedDsm.dsm5Name}</div>
              )}
            </div>
          </div>
          <button onClick={() => navigate('/reports')}
            className="text-xs bg-emerald-100 text-emerald-700 rounded-lg px-3 py-1.5 hover:bg-emerald-700">
            📄 {t.reports.generate}
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex space-x-2 mb-6">
        <button
          onClick={() => setActiveSystem('icd')}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition-colors ${activeSystem === 'icd' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          {t.diag.icd11Results}
        </button>
        <button
          onClick={() => setActiveSystem('dsm')}
          className={`flex-1 py-2 px-4 rounded-xl text-sm font-semibold transition-colors ${activeSystem === 'dsm' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
        >
          {t.diag.dsm5Results}
        </button>
      </div>

      {activeSystem === 'icd' ? (
        <>
          {/* ════════════════════════════════════════════
              SECTION 1 — ICD-11 RESULTS
          ════════════════════════════════════════════ */}
          <SectionDivider
            icon="🏥"
            label={t.diag.icd11Results}
            subtitle={t.diag.icd11subtitle || "Engine-matched ICD-11 diagnoses"}
            color="blue"
          />

          {nonZeroResults.length === 0 ? (
            <div className="card p-8 text-center text-slate-500 mb-8">
              <div className="text-3xl mb-3">🔍</div>
              <p>{t.diag.noIcd11}</p>
              <button onClick={() => navigate('/assessment')} className="btn-secondary mt-4 text-sm">
                {t.assessment.symptomsPresent} →
              </button>
            </div>
          ) : (
            <div className="space-y-3 mb-10">
              {icdVisible.map((diag, i) => (
                <ICD11Card key={diag.code} diag={diag} rank={i}
                  confirmed={confirmedDiagnosis?.code === diag.code} t={t}
                  onConfirm={() => handleConfirm(diag)}
                  onViewDetails={() => setIcd11DetailLocal(diag.code)}
                  onClearConfirm={() => setConfirmedDiagnosis(null)} />
              ))}
              {!showAll && icdHiddenCount > 0 && (
                <button onClick={() => setShowAll(true)}
                  className="w-full text-center py-3 text-sm text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-dashed border-slate-200 flex items-center justify-center gap-2">
                  <span>▾</span>
                  <span>Show {icdHiddenCount} more result{icdHiddenCount !== 1 ? 's' : ''}</span>
                </button>
              )}
              {showAll && nonZeroResults.length > 4 && (
                <button onClick={() => setShowAll(false)}
                  className="w-full text-center py-3 text-sm text-slate-500 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors border border-dashed border-slate-200 flex items-center justify-center gap-2">
                  <span>▴</span>
                  <span>Show less</span>
                </button>
              )}
            </div>
          )}
        </>
      ) : (
        <>
          {/* ════════════════════════════════════════════
              SECTION 2 — DSM-5 MATCHED
          ════════════════════════════════════════════ */}
          <SectionDivider
            icon="📘"
            label={t.diag.dsm5Results}
            subtitle={t.diag.dsm5subtitle || "Engine-matched DSM-5 diagnoses"}
            color="indigo"
          />

          {/* Matched DSM-5 (from engine crosswalk) */}
          {dsmResults.length === 0 ? (
            <div className="card p-8 text-center text-slate-500 mb-8">
              <div className="text-3xl mb-3">🔍</div>
              <p>{t.diag.noDsm5}</p>
            </div>
          ) : (
            <div className="mb-6">
              <div className="space-y-2 mb-6">
                {dsmVisible.map((d) => {
                  const confColor = d.score >= 70 ? '#10b981' : d.score >= 50 ? '#f59e0b' : '#ef4444';
                  return (
                    <div key={d.code} className="rounded-xl border border-indigo-200/50 bg-indigo-50/20 px-4 py-3">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="text-xs font-mono text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">{d.dsm5Code}</div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-medium text-[#0f172a]">{d.dsm5Name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full border font-medium capitalize"
                              style={{ background:confColor+'15', borderColor:confColor+'40', color:confColor }}>
                              {d.score}% · {d.confidence}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            ICD-11: <span className="text-blue-600 font-mono">{d.code}</span> — {d.name}
                          </div>
                          <p className="text-[11px] text-indigo-600 mt-1.5 leading-relaxed">{getCrosswalkNote(d.code)}</p>
                          {d.specifiers && d.specifiers.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {d.specifiers.slice(0, 4).map(s => (
                                <span key={s} className="text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-800/30 px-1.5 py-0.5 rounded-full">{s}</span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {!showAll && dsmHiddenCount > 0 && (
                  <button onClick={() => setShowAll(true)}
                    className="w-full text-center py-3 text-sm text-indigo-400 hover:text-indigo-600 bg-indigo-50/30 hover:bg-indigo-50/60 rounded-xl transition-colors border border-dashed border-indigo-200 flex items-center justify-center gap-2">
                    <span>▾</span>
                    <span>Show {dsmHiddenCount} more result{dsmHiddenCount !== 1 ? 's' : ''}</span>
                  </button>
                )}
                {showAll && dsmResults.length > 4 && (
                  <button onClick={() => setShowAll(false)}
                    className="w-full text-center py-3 text-sm text-indigo-400 hover:text-indigo-600 bg-indigo-50/30 hover:bg-indigo-50/60 rounded-xl transition-colors border border-dashed border-indigo-200 flex items-center justify-center gap-2">
                    <span>▴</span>
                    <span>Show less</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
