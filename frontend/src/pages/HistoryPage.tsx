import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { assessmentApi } from '../utils/api';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { Assessment } from '../types';
import { format } from 'date-fns';

const RISK_BADGE: Record<string, string> = {
  none: 'bg-slate-800 text-slate-500',
  low: 'bg-emerald-50 text-emerald-600',
  moderate: 'bg-yellow-50 text-yellow-600',
  high: 'bg-orange-50 text-orange-600',
  critical: 'bg-red-50 text-red-600',
};

const STATUS_BADGE: Record<string, string> = {
  draft: 'bg-slate-800 text-slate-500',
  completed: 'bg-blue-950 text-blue-400',
  reviewed: 'bg-emerald-50 text-emerald-600',
};

export default function HistoryPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const { currentPatient, loadFromAssessment } = useAssessmentStore();

  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [total, setTotal] = useState(0);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { limit: 50 };
      if (currentPatient) params.patient = currentPatient._id;
      const { data } = await assessmentApi.list(params);
      setAssessments(data.assessments);
      setTotal(data.pagination.total);
    } catch {
      setAssessments([]);
    } finally {
      setLoading(false);
    }
  }, [currentPatient]);

  useEffect(() => { loadHistory(); }, [loadHistory]);

  function handleLoad(ass: Assessment) {
    loadFromAssessment(ass);
    navigate('/assessment');
  }

  const getPatientName = (ass: Assessment) => {
    if (typeof ass.patient === 'object' && ass.patient !== null) {
      return `${ass.patient.firstName} ${ass.patient.lastName}`;
    }
    return currentPatient ? `${currentPatient.firstName} ${currentPatient.lastName}` : '—';
  };

  const getPatientId = (ass: Assessment) => {
    if (typeof ass.patient === 'object' && ass.patient !== null) {
      return ass.patient.patientId;
    }
    return '';
  };

  return (
    <div className="p-5 max-w-3xl mx-auto">
      <div className="section-header">
        <div>
          <h1 className="page-title">{t.history.title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {currentPatient
              ? `${currentPatient.firstName} ${currentPatient.lastName} · ${total} sessions`
              : `All patients · ${total} assessments`}
          </p>
        </div>
        {currentPatient && (
          <button
            onClick={() => navigate('/patients')}
            className="btn-secondary text-sm py-1.5"
          >
            All Patients
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-16 text-slate-500">
          <div className="text-3xl mb-2">⏳</div>
          <p>{t.common.loading}</p>
        </div>
      ) : assessments.length === 0 ? (
        <div className="text-center py-16 text-slate-500 card p-10">
          <div className="text-5xl mb-4">📁</div>
          <p className="text-lg mb-1">{t.history.noHistory}</p>
          <p className="text-sm mb-5">Start a new assessment to build the history.</p>
          <button onClick={() => navigate('/assessment')} className="btn-primary">
            New Assessment
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {assessments.map((ass) => (
            <div
              key={ass._id}
              className={`card overflow-hidden cursor-pointer hover:border-[#cbd5e1] transition-all ${
                expanded === ass._id ? 'border-blue-400' : ''
              }`}
              onClick={() => setExpanded(expanded === ass._id ? null : ass._id)}
            >
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="font-medium text-[#0f172a]">{getPatientName(ass)}</span>
                      {getPatientId(ass) && (
                        <span className="font-mono text-xs text-slate-500">{getPatientId(ass)}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 flex-wrap">
                      <span>{format(new Date(ass.sessionDate), 'dd MMM yyyy, HH:mm')}</span>
                      <span>Session #{ass.sessionNumber}</span>
                      {ass.chiefComplaint && typeof ass.chiefComplaint === 'object' && (ass.chiefComplaint as any).complaints?.length > 0 && (
                        <span className="truncate max-w-48">"{(ass.chiefComplaint as any).complaints.slice(0,2).join(', ')}"</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`badge ${RISK_BADGE[ass.riskLevel]}`}>
                      {ass.riskLevel === 'critical' ? '🚨 ' : ''}{ass.riskLevel}
                    </span>
                    <span className={`badge ${STATUS_BADGE[ass.status]}`}>{ass.status}</span>
                    <div className="text-right">
                        <div className="text-xl font-bold text-blue-600">
                          {(ass.diagnosticResults || []).length}
                        </div>
                        <div className="text-[10px] text-slate-500">dx</div>
                      </div>
                  </div>
                </div>

                {ass.confirmedDiagnosis && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-emerald-600">✓</span>
                    <span className="font-mono text-xs text-blue-600">{ass.confirmedDiagnosis.code}</span>
                    <span className="text-xs text-slate-500">{ass.confirmedDiagnosis.name}</span>
                    <span className="text-xs text-slate-500">{ass.confirmedDiagnosis.score}%</span>
                  </div>
                )}
              </div>

              {/* Expanded detail */}
              {expanded === ass._id && (
                <div className="border-t border-[#0f172a] p-4 bg-[#f8fafc] space-y-4">
                  {/* Present symptoms */}
                  <div>
                    <div className="text-xs font-medium text-slate-500 mb-2">Present Symptoms</div>
                    <div className="flex flex-wrap gap-1.5">
                        {/* Show chief complaints from new schema */}
                        {(() => {
                          const cc = ass.chiefComplaint as any;
                          const complaints = cc?.complaints || [];
                          if (complaints.length > 0) {
                            return complaints.map((c: string) => (
                              <span key={c} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{c}</span>
                            ));
                          }
                          return <span className="text-xs text-slate-400">No chief complaint recorded</span>;
                        })()
                        }
                      </div>
                  </div>

                  {/* Top diagnoses */}
                  {ass.diagnosticResults && ass.diagnosticResults.length > 0 && (
                    <div>
                      <div className="text-xs font-medium text-slate-500 mb-2">Top Diagnoses</div>
                      <div className="space-y-1">
                        {ass.diagnosticResults.slice(0, 3).map((d) => (
                          <div key={d.code} className="flex items-center gap-2 text-xs">
                            <span className="font-mono text-blue-600">{d.code}</span>
                            <span className="text-slate-500">{d.name}</span>
                            <span
                              className={`ml-auto font-mono ${
                                d.score >= 75 ? 'text-emerald-600' : d.score >= 55 ? 'text-yellow-600' : 'text-slate-500'
                              }`}
                            >
                              {d.score}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {ass.medications && (
                    <div>
                      <div className="text-xs font-medium text-slate-500 mb-1">Medications</div>
                      <p className="text-xs text-slate-500">{ass.medications}</p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleLoad(ass); }}
                      className="btn-primary text-sm py-1.5"
                    >
                      {t.history.viewAssessment}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate('/reports'); }}
                      className="btn-secondary text-sm py-1.5"
                    >
                      📄 Report
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
