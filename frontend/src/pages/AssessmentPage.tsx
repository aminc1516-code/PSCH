import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { assessmentApi } from '../utils/api';
import { runDiagnosticEngine } from '../utils/diagnosticEngine';

// ─── Section Components ──────────────────────────────────────────
import { ChiefComplaintSection }      from '../components/assessment/ChiefComplaintSection';
import { NeurodevelopmentalSection }  from '../components/assessment/NeurodevelopmentalSection';
import { MoodSection }                from '../components/assessment/MoodSection';
import { AnxietySection }             from '../components/assessment/AnxietySection';
import { SleepSection }               from '../components/assessment/SleepSection';
import { EatingFeedingSection }       from '../components/assessment/EatingFeedingSection';
import { PsychoticSection }           from '../components/assessment/PsychoticSection';
import { OCDSection }                 from '../components/assessment/OCDSection';
import { DissociativeSection }        from '../components/assessment/DissociativeSection';
import { SpeechSection }              from '../components/assessment/SpeechSection';
import { ThoughtProcessSection }      from '../components/assessment/ThoughtProcessSection';
import { CognitionSection }           from '../components/assessment/CognitionSection';
import { BehaviorSection }            from '../components/assessment/BehaviorSection';
import { RiskAssessmentSection }      from '../components/assessment/RiskAssessmentSection';
import { SubstanceUseSection }        from '../components/assessment/SubstanceUseSection';
import { FunctionalSection }          from '../components/assessment/FunctionalSection';
import { TraumaSection }              from '../components/assessment/TraumaSection';
import { FamilyHistorySection }       from '../components/assessment/FamilyHistorySection';
import { ClinicalNotesSection }       from '../components/assessment/ClinicalNotesSection';

// ─── Main Component ───────────────────────────────────────────────────────
export default function AssessmentPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const isRTL = lang === 'ar';

  const {
    currentPatient, currentAssessment, isDirty, risk,
    setDiagnosticResults, setEngineRan, setCurrentAssessment, getAssessmentPayload,
  } = useAssessmentStore();

  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [runningEngine, setRunningEngine] = useState(false);

  const hasActiveRisk = risk.suicidalThoughts === 'active' || risk.suicideRiskLevel === 'immediate' || risk.violenceRisk === 'high';

  async function handleSave() {
    if (!currentAssessment) return;
    setSaving(true);
    try {
      const payload = getAssessmentPayload();
      const { data } = await assessmentApi.update(currentAssessment._id, { ...payload, status: 'draft' });
      setCurrentAssessment(data);
      setSaveMsg('Saved ✓');
      setTimeout(() => setSaveMsg(''), 2500);
    } catch { setSaveMsg('Error saving'); }
    finally { setSaving(false); }
  }

  async function handleRunEngine() {
    setRunningEngine(true);
    try {
      const payload = getAssessmentPayload();
      const results = runDiagnosticEngine(payload as any);
      setDiagnosticResults(results);
      if (currentAssessment) {
        await assessmentApi.update(currentAssessment._id, { ...payload, diagnosticResults: results });
      }
      setEngineRan(true);
      navigate('/diagnostics');
    } finally { setRunningEngine(false); }
  }

  if (!currentPatient) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center">
        <div className="text-5xl mb-4">👥</div>
        <h2 className="text-lg font-medium text-slate-800 mb-2">{t.assessment.noPatient}</h2>
        <p className="text-sm text-slate-500 mb-5">{t.assessment.noPatientMsg}</p>
        <button onClick={() => navigate('/patients')} className="btn-primary">{t.assessment.goToPatients}</button>
      </div>
    );
  }

  return (
    <div className="p-5 max-w-3xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>

      {/* ── Header ────────────────────────────────────────────── */}
      <div className="flex items-center justify-between mb-5 gap-3 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{t.assessment.title}</h1>
          <p className="text-sm text-slate-500">
            {currentPatient.firstName} {currentPatient.lastName} · <span className="font-mono text-xs">{currentPatient.patientId}</span>
            {currentAssessment && <span> · Session #{currentAssessment.sessionNumber}</span>}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {saveMsg && <span className={`text-xs ${saveMsg.includes('Error') ? 'text-red-600' : 'text-emerald-600'}`}>{saveMsg}</span>}
          {isDirty && <span className="text-xs text-amber-600">● Unsaved</span>}
          <button onClick={handleSave} disabled={saving} className="btn-secondary text-sm py-1.5 px-3 disabled:opacity-50">
            {saving ? '⏳' : '💾'} {t.assessment.save}
          </button>
          <button onClick={handleRunEngine} disabled={runningEngine} className="btn-primary text-sm py-1.5 disabled:opacity-50">
            {runningEngine ? '⏳' : '🔬'} {t.diag.runEngine}
          </button>
        </div>
      </div>

      {/* ── High-risk Alert ─────────────────────────────────── */}
      {hasActiveRisk && (
        <div className="mb-4 bg-red-50 border border-red-300 rounded-xl p-4 flex items-start gap-3">
          <span className="text-2xl">🚨</span>
          <div>
            <div className="font-semibold text-red-700 mb-0.5">High Risk Alert</div>
            <div className="text-sm text-red-600">Active suicidal ideation or high violence risk detected. Immediate clinical attention required.</div>
          </div>
        </div>
      )}

      {/* ── Assessment Sections ───────────────────────────── */}
      <ChiefComplaintSection />
      <NeurodevelopmentalSection />
      <MoodSection />
      <AnxietySection />
      <SleepSection />
      <EatingFeedingSection />
      <PsychoticSection />
      <OCDSection />
      <DissociativeSection />
      <SpeechSection />
      <ThoughtProcessSection />
      <CognitionSection />
      <BehaviorSection />
      <RiskAssessmentSection />
      <SubstanceUseSection />
      <FunctionalSection />
      <TraumaSection />
      <FamilyHistorySection />
      <ClinicalNotesSection />

      {/* ── Bottom Actions ──────────────────────────────── */}
      <div className="mt-6 flex justify-between items-center gap-3 flex-wrap">
        <div className="text-xs text-slate-400">
          {isDirty ? '● Unsaved changes' : '✓ All changes saved'}
        </div>
        <div className="flex gap-3">
          <button onClick={handleSave} disabled={saving} className="btn-secondary">💾 {t.assessment.save}</button>
          <button onClick={handleRunEngine} disabled={runningEngine} className="btn-primary disabled:opacity-50">
            🔬 {t.diag.runEngine}
          </button>
        </div>
      </div>
    </div>
  );
}
