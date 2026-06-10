import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { patientApi, assessmentApi } from '../utils/api';
import { Patient, Assessment } from '../types';
import { format } from 'date-fns';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

function getAssessmentProgress(a: Assessment) {
  const categories = [
    { key: 'chiefComplaint', check: (v: any) => v && (v.complaints?.length > 0 || v.notes) },
    { key: 'mood', check: (v: any) => v && Object.values(v).some((s: any) => s && s.present) },
    { key: 'anxiety', check: (v: any) => v && (Object.values(v).some((s: any) => s && s.present) || v.panicAttacks?.present) },
    { key: 'sleep', check: (v: any) => v && (v.quality || v.duration || Object.values(v.problems || {}).some((s: any) => s && s.present)) },
    { key: 'appetite', check: (v: any) => v && (v.appetite || v.weightChange || Object.values(v.behaviors || {}).some((s: any) => s && s.present)) },
    { key: 'psychotic', check: (v: any) => v && (v.auditoryHallucinations?.present || v.visualHallucinations?.present || v.tactileHallucinations?.present || v.delusions?.present) },
    { key: 'ocd', check: (v: any) => v && (v.obsessions?.present || v.compulsions?.present) },
    { key: 'speech', check: (v: any) => v && (v.rate || v.volume || v.organization || v.coherence) },
    { key: 'thoughtProcess', check: (v: any) => v && (v.thoughtBlocking?.present || v.flightOfIdeas?.present || v.racingThoughts?.present || v.disorganizedThinking?.present) },
    { key: 'cognition', check: (v: any) => v && (v.memory || v.attention || v.concentration || v.orientation?.time) },
    { key: 'behavior', check: (v: any) => v && (v.eyeContact || v.hygiene || v.activityLevel || v.cooperation || v.aggressiveBehavior?.present || v.socialWithdrawal?.present) },
    { key: 'risk', check: (v: any) => v && (v.suicidalThoughts || v.selfHarm || v.violenceRisk) },
    { key: 'substanceUse', check: (v: any) => v && (v.tobacco?.status || v.alcohol?.status || v.cannabis?.status || v.cocaine?.status || v.opioids?.status) },
    { key: 'functional', check: (v: any) => v && (v.school || v.work || v.family || v.social || v.dailyLiving) },
    { key: 'trauma', check: (v: any) => v && Object.values(v).some((s: any) => s && s.present) },
  ];
  
  let completed = 0;
  categories.forEach(c => {
    if (c.check((a as any)[c.key])) {
      completed++;
    }
  });
  
  return { completed, total: categories.length };
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const isRTL = lang === 'ar';
  const { setCurrentPatient, loadFromAssessment } = useAssessmentStore();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentPatientIds, setRecentPatientIds] = useState<string[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [patientsRes, assessmentsRes] = await Promise.all([
          patientApi.list({ limit: 1000 }),
          assessmentApi.list({ limit: 1000 }),
        ]);
        setPatients(patientsRes.data.patients || []);
        setAssessments(assessmentsRes.data.assessments || []);

        // Load recent viewed patients
        const recents = JSON.parse(localStorage.getItem('recent_patients') || '[]');
        setRecentPatientIds(recents);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const totalPatients = patients.length;
  const totalAssessments = assessments.length;

  // 1. High-Risk Alert Feed
  // Filter assessments with critical flags: suicide risk, active/passive thoughts, self-harm, or violence risk
  const highRiskAlerts = assessments.filter(a => {
    const r = a.risk;
    return r && (
      r.suicideRiskLevel === 'high' ||
      r.suicideRiskLevel === 'immediate' ||
      r.suicidalThoughts === 'active' ||
      r.suicidalThoughts === 'passive' ||
      r.selfHarm === true ||
      r.violenceRisk === 'high' ||
      r.violenceRisk === 'moderate'
    );
  });

  // Get only the latest high-risk assessment per patient
  const uniqueHighRiskAlerts: Assessment[] = [];
  const processedPatientIds = new Set<string>();
  highRiskAlerts.forEach(a => {
    const patId = typeof a.patient === 'object' ? (a.patient as any)._id : a.patient;
    if (!processedPatientIds.has(patId)) {
      processedPatientIds.add(patId);
      uniqueHighRiskAlerts.push(a);
    }
  });

  // 2. Incomplete Assessments
  const incompleteAssessments = assessments.filter(a => a.status === 'draft');

  // 3. Recent Patients Grid (Last 5 viewed/fallback to last 5 registered)
  let recentPatients = patients.filter(p => recentPatientIds.includes(p._id));
  // Sort in the order of the stored IDs
  recentPatients.sort((a, b) => recentPatientIds.indexOf(a._id) - recentPatientIds.indexOf(b._id));
  
  if (recentPatients.length === 0) {
    recentPatients = patients.slice(0, 5); // Fallback to first 5
  } else if (recentPatients.length < 5) {
    const extra = patients.filter(p => !recentPatients.some(rp => rp._id === p._id)).slice(0, 5 - recentPatients.length);
    recentPatients = [...recentPatients, ...extra];
  }

  // Confirmed diagnoses chart data
  const diagnosisCounts = assessments.reduce((acc, curr) => {
    if (curr.confirmedDiagnosis) {
      const code = curr.confirmedDiagnosis.code;
      const name = curr.confirmedDiagnosis.name;
      acc[code] = acc[code] || { name, count: 0, code };
      acc[code].count += 1;
    }
    return acc;
  }, {} as Record<string, { name: string; count: number; code: string }>);

  const chartData = Object.values(diagnosisCounts).map(d => ({
    name: d.name.length > 25 ? `${d.name.substring(0, 22)}...` : d.name,
    count: d.count,
    code: d.code,
    fullName: d.name
  }));

  async function handleLoadSession(assessment: Assessment) {
    const patObj = patients.find(p => p._id === (assessment.patient as any)._id || p._id === assessment.patient);
    if (patObj) {
      setCurrentPatient(patObj);
      trackRecentPatient(patObj._id);
      try {
        const full = await assessmentApi.get(assessment._id);
        loadFromAssessment(full.data);
        navigate('/assessment');
      } catch {
        navigate('/assessment');
      }
    }
  }

  function trackRecentPatient(patientId: string) {
    try {
      const recents = JSON.parse(localStorage.getItem('recent_patients') || '[]');
      const filtered = recents.filter((id: string) => id !== patientId);
      const updated = [patientId, ...filtered].slice(0, 5);
      localStorage.setItem('recent_patients', JSON.stringify(updated));
      setRecentPatientIds(updated);
    } catch (err) {
      console.error(err);
    }
  }

  function handleSelectPatient(p: Patient) {
    setCurrentPatient(p);
    trackRecentPatient(p._id);
    navigate('/patients');
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-500">
        <div className="text-3xl mb-3 animate-bounce">⏳</div>
        <p className="font-medium">{t.common.loading}</p>
      </div>
    );
  }

  const CHART_COLORS = ['#0ea5e9', '#6366f1', '#8b5cf6', '#14b8a6', '#f59e0b', '#ef4444'];

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#e2dcd2]">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            {isRTL ? 'لوحة المتابعة السريرية' : lang === 'fr' ? 'Tableau de Bord Clinique' : 'Clinical Dashboard'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isRTL
              ? 'مرحباً دكتور، إليك ملخص لأداء المركز والقرارات السريرية'
              : lang === 'fr'
              ? 'Bonjour Docteur, voici un aperçu des statistiques et des alertes cliniques.'
              : 'Welcome Doctor. Here is an overview of clinical decisions, statistics, and patient risks.'}
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/patients')} className="btn-primary">
            👥 {t.nav.patients}
          </button>
          <button
            onClick={() => {
              useAssessmentStore.getState().resetSession();
              navigate('/patients');
            }}
            className="btn-secondary"
          >
            📋 {isRTL ? 'تقييم جديد' : lang === 'fr' ? 'Nouvelle évaluation' : 'New Assessment'}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6 flex items-center justify-between bg-white relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Patients</span>
            <div className="text-4xl font-extrabold text-slate-800">{totalPatients}</div>
          </div>
          <div className="text-4xl bg-sky-50 text-sky-500 p-3 rounded-2xl">👥</div>
        </div>

        <div className="card p-6 flex items-center justify-between bg-white relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Assessments</span>
            <div className="text-4xl font-extrabold text-slate-800">{totalAssessments}</div>
          </div>
          <div className="text-4xl bg-indigo-50 text-indigo-500 p-3 rounded-2xl">📋</div>
        </div>

        <div className="card p-6 flex items-center justify-between bg-white relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">High Risk Alerts</span>
            <div className={`text-4xl font-extrabold ${uniqueHighRiskAlerts.length > 0 ? 'text-red-500' : 'text-slate-800'}`}>
              {uniqueHighRiskAlerts.length}
            </div>
          </div>
          <div className={`text-4xl p-3 rounded-2xl ${uniqueHighRiskAlerts.length > 0 ? 'bg-red-50 text-red-500 animate-pulse' : 'bg-slate-50 text-slate-400'}`}>
            ⚠️
          </div>
        </div>
      </div>

      {/* Main Sections Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Columns (High Risk alerts + Incomplete Assessments) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section 1: High-Risk Alert Feed */}
          <div className="card p-6 border-red-200 bg-red-50/10">
            <h2 className="text-lg font-bold text-red-700 flex items-center gap-2 mb-4">
              🚨 High-Risk Alert Feed
            </h2>
            {uniqueHighRiskAlerts.length === 0 ? (
              <div className="text-center py-6 text-slate-400 bg-white border border-slate-100 rounded-xl">
                No high-risk patient flags active.
              </div>
            ) : (
              <div className="space-y-3.5">
                {uniqueHighRiskAlerts.slice(0, 5).map((a) => {
                  const pat = a.patient as any;
                  const r = a.risk;
                  return (
                    <div key={a._id} className="bg-white border border-red-100 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                      <div>
                        <div className="font-bold text-slate-800 text-sm">
                          {pat?.firstName} {pat?.lastName}
                        </div>
                        <div className="text-xs font-mono text-slate-400 mt-0.5">{pat?.patientId}</div>
                        
                        {/* Visual Indicators */}
                        <div className="flex flex-wrap gap-2 mt-3">
                          <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded-full uppercase">
                            {a.riskLevel} Risk
                          </span>
                          {r?.suicidalThoughts && r.suicidalThoughts !== 'none' && (
                            <span className="text-[10px] bg-amber-100 border border-amber-200 text-amber-800 font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                              ⚠️ Suicidal Ideation: {r.suicidalThoughts}
                            </span>
                          )}
                          {r?.selfHarm && (
                            <span className="text-[10px] bg-red-100 border border-red-200 text-red-800 font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                              ⚠️ Self-Harm History
                            </span>
                          )}
                          {r?.violenceRisk && r.violenceRisk !== 'low' && (
                            <span className="text-[10px] bg-orange-100 border border-orange-200 text-orange-800 font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
                              ⚠️ Violence Risk: {r.violenceRisk}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex gap-2 self-end md:self-center">
                        <button
                          onClick={() => handleLoadSession(a)}
                          className="btn-secondary text-xs py-1.5 px-3 border-red-200 hover:bg-red-50 text-red-700 font-semibold"
                        >
                          Review Alert
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 2: Incomplete Assessments List */}
          <div className="card">
            <div className="card-header">
              <span className="text-lg">⏳</span>
              <h2 className="font-bold text-slate-800">Incomplete Assessments List</h2>
            </div>
            <div className="p-6">
              {incompleteAssessments.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  All logged assessments are completed.
                </div>
              ) : (
                <div className="space-y-4">
                  {incompleteAssessments.slice(0, 4).map((a) => {
                    const pat = a.patient as any;
                    const { completed, total } = getAssessmentProgress(a);
                    const progressPercent = Math.round((completed / total) * 100);
                    return (
                      <div key={a._id} className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-slate-800 text-sm">
                            {pat ? `${pat.firstName} ${pat.lastName}` : 'Unknown Patient'}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            Session #{a.sessionNumber} · Draft
                          </div>
                          
                          {/* Progress bar */}
                          <div className="mt-3 flex items-center gap-3">
                            <div className="flex-1 bg-slate-900 rounded-full h-1.5 overflow-hidden">
                              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progressPercent}%` }} />
                            </div>
                            <span className="text-xs font-mono font-bold text-slate-500 flex-shrink-0">
                              {completed}/{total} ({progressPercent}%)
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleLoadSession(a)}
                          className="btn-primary text-xs py-1.5 px-3 whitespace-nowrap self-end md:self-center"
                        >
                          Continue assessment →
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column (Recent Patients + Diagnostic analytics chart) */}
        <div className="space-y-8">
          
          {/* Section 3: Recent Patients Grid */}
          <div className="card">
            <div className="card-header">
              <span className="text-lg">📁</span>
              <h2 className="font-bold text-slate-800">Recent Patients Grid</h2>
            </div>
            <div className="p-6">
              {recentPatients.length === 0 ? (
                <div className="text-center py-6 text-slate-400">
                  No patients registered.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {recentPatients.map((p) => (
                    <div
                      key={p._id}
                      onClick={() => handleSelectPatient(p)}
                      className="p-3 border border-[#e2dcd2] rounded-xl hover:border-sky-400 hover:bg-slate-50/50 cursor-pointer transition-all flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-slate-800 text-xs truncate">
                          {p.firstName} {p.lastName}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">{p.patientId}</div>
                      </div>
                      <span className="text-[10px] bg-slate-900 text-slate-500 px-2 py-0.5 rounded capitalize flex-shrink-0">
                        {p.gender}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Diagnostic Distribution Analytics */}
          <div className="card">
            <div className="card-header">
              <span className="text-lg">📊</span>
              <h2 className="font-bold text-slate-800">Confirmed Cases Distribution</h2>
            </div>
            <div className="p-6">
              {chartData.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No confirmed diagnoses yet.
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="h-[180px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eae5dd" />
                        <XAxis dataKey="code" fontSize={10} tickLine={false} stroke="#94a3b8" />
                        <YAxis allowDecimals={false} fontSize={10} tickLine={false} stroke="#94a3b8" />
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-white border border-[#e2dcd2] p-2 rounded shadow text-[11px] space-y-1">
                                  <div className="font-bold text-slate-800">{data.fullName}</div>
                                  <div className="text-slate-500 font-mono">ICD-11: {data.code}</div>
                                  <div className="text-sky-600 font-semibold">Cases: {data.count}</div>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                          {chartData.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 pt-4 border-t border-[#f0ebe4]">
                    {chartData.slice(0, 4).map((d, index) => (
                      <div key={d.code} className="flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: CHART_COLORS[index % CHART_COLORS.length] }} />
                          <span className="font-semibold text-slate-700 font-mono">{d.code}</span>
                          <span className="text-slate-500 truncate" title={d.fullName}>{d.fullName}</span>
                        </div>
                        <span className="font-bold text-slate-800 bg-slate-100 rounded px-1.5 py-0.5">{d.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
