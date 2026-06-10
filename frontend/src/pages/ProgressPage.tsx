import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, BarChart, Bar, ReferenceLine, Cell,
} from 'recharts';
import { assessmentApi } from '../utils/api';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { ProgressData, SymptomChange, DiagnosisTrend, SEVERITY_OPTIONS } from '../types';
import { format } from 'date-fns';

const CHART_COLORS = ['#3b82f6','#10b981','#8b5cf6','#f59e0b','#ef4444','#06b6d4','#ec4899','#84cc16'];
const RISK_COLORS: Record<string,string> = { none:'#64748b', low:'#10b981', moderate:'#f59e0b', high:'#f97316', critical:'#ef4444' };

const KEY_SYMPTOMS = [
  'Depressed mood','Anhedonia','Insomnia','Excessive worry',
  'Auditory hallucinations','Suicide risk','Agitation','Hopelessness',
];

function ChangeArrow({ change }: { change: number }) {
  if (Math.abs(change) < 2) return <span className="text-slate-500 text-sm">→</span>;
  if (change > 0) return <span className="text-red-600 font-bold">↑ +{change}%</span>;
  return <span className="text-emerald-600 font-bold">↓ {change}%</span>;
}

function SymptomChangeBadge({ status }: { status: SymptomChange['status'] }) {
  const map: Record<SymptomChange['status'], { label: string; cls: string }> = {
    improved:  { label: '↓ Improved',  cls: 'bg-emerald-50 text-emerald-600 border-emerald-300' },
    worsened:  { label: '↑ Worsened',  cls: 'bg-red-50 text-red-600 border-red-900' },
    new:       { label: '★ New',        cls: 'bg-blue-950 text-blue-400 border-blue-900' },
    resolved:  { label: '✓ Resolved',  cls: 'bg-slate-800 text-slate-500 border-slate-700' },
    unchanged: { label: '= Unchanged', cls: 'bg-[#f8fafc] text-slate-500 border-[#0f172a]' },
  };
  const { label, cls } = map[status];
  return <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${cls}`}>{label}</span>;
}

function computeSymptomChanges(
  prevSymptoms: Record<string, { present: boolean; severity: number }>,
  currSymptoms: Record<string, { present: boolean; severity: number }>
): SymptomChange[] {
  const allKeys = new Set([...Object.keys(prevSymptoms), ...Object.keys(currSymptoms)]);
  const changes: SymptomChange[] = [];

  allKeys.forEach(key => {
    const sym = key.includes('::') ? key.split('::')[1] : key;
    const prev = prevSymptoms[key];
    const curr = currSymptoms[key];
    const prevPresent = prev?.present && (prev.severity ?? 0) > 0;
    const currPresent = curr?.present && (curr.severity ?? 0) > 0;
    const prevSev = (prev?.severity ?? 0) as any;
    const currSev = (curr?.severity ?? 0) as any;

    if (!prevPresent && currPresent) {
      changes.push({ symptom: sym, status: 'new', previousSeverity: 0, currentSeverity: currSev });
    } else if (prevPresent && !currPresent) {
      changes.push({ symptom: sym, status: 'resolved', previousSeverity: prevSev, currentSeverity: 0 });
    } else if (prevPresent && currPresent) {
      if (currSev < prevSev) changes.push({ symptom: sym, status: 'improved', previousSeverity: prevSev, currentSeverity: currSev });
      else if (currSev > prevSev) changes.push({ symptom: sym, status: 'worsened', previousSeverity: prevSev, currentSeverity: currSev });
    }
  });

  return changes.sort((a, b) => {
    const order = { worsened: 0, new: 1, improved: 2, resolved: 3, unchanged: 4 };
    return (order[a.status] ?? 5) - (order[b.status] ?? 5);
  });
}

function computeDiagnosisTrends(
  prevResults: { code: string; name: string; score: number }[],
  currResults: { code: string; name: string; score: number }[]
): DiagnosisTrend[] {
  const allCodes = new Set([...prevResults.map(r => r.code), ...currResults.map(r => r.code)]);
  const trends: DiagnosisTrend[] = [];

  allCodes.forEach(code => {
    const prev = prevResults.find(r => r.code === code);
    const curr = currResults.find(r => r.code === code);
    if (!prev && !curr) return;
    const name = curr?.name || prev?.name || code;
    const prevScore = prev?.score ?? 0;
    const currScore = curr?.score ?? 0;
    if (prevScore > 0 || currScore > 0) {
      trends.push({ code, name, previousScore: prevScore, currentScore: currScore, change: currScore - prevScore });
    }
  });

  return trends.sort((a, b) => Math.abs(b.change) - Math.abs(a.change));
}

export default function ProgressPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const { currentPatient } = useAssessmentStore();

  const [progressData, setProgressData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(KEY_SYMPTOMS.slice(0, 4));
  const [activeTab, setActiveTab] = useState<'trends'|'changes'|'diagnoses'|'timeline'>('trends');

  const loadProgress = useCallback(async () => {
    if (!currentPatient) return;
    setLoading(true);
    try {
      const { data } = await assessmentApi.progress(currentPatient._id);
      setProgressData(data);
    } catch { setProgressData(null); }
    finally { setLoading(false); }
  }, [currentPatient]);

  useEffect(() => { loadProgress(); }, [loadProgress]);

  if (!currentPatient) return (
    <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center">
      <div className="text-5xl mb-4">📈</div>
      <h2 className="text-lg font-medium text-[#0f172a] mb-2">{t.progress.title}</h2>
      <p className="text-sm text-slate-500 mb-5">Select a patient to view their progress.</p>
      <button onClick={() => navigate('/patients')} className="btn-primary">Go to Patients</button>
    </div>
  );

  if (loading) return (
    <div className="p-6 flex items-center justify-center min-h-64 text-slate-500">
      <div className="text-center"><div className="text-3xl mb-2">⏳</div><p>{t.common.loading}</p></div>
    </div>
  );

  if (!progressData || progressData.sessions.length < 2) return (
    <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center">
      <div className="text-5xl mb-4">📊</div>
      <h2 className="text-lg font-medium text-[#0f172a] mb-2">{t.progress.title}</h2>
      <p className="text-sm text-slate-500 mb-1">{currentPatient.firstName} {currentPatient.lastName}</p>
      <p className="text-sm text-slate-500 mb-5">{t.progress.noData}</p>
      <button onClick={() => navigate('/assessment')} className="btn-primary">Start Session</button>
    </div>
  );

  const labels = progressData.sessions.map(s => format(new Date(s.date), 'dd/MM'));
  const allSymptomKeys = Object.keys(progressData.symptomTrends);
  const allSymptomNames = allSymptomKeys.map(k => k.includes('::') ? k.split('::')[1] : k);
  const uniqueSymptoms = [...new Set(allSymptomNames)];

  // Build recharts data
  const chartData = progressData.sessions.map((session, i) => {
    const point: Record<string, string | number> = {
      date: labels[i],
      session: `S${session.sessionNumber}`,
    };
    selectedSymptoms.forEach(sym => {
      const key = allSymptomKeys.find(k => k.endsWith('::' + sym) || k === sym);
      point[sym] = key ? (progressData.symptomTrends[key][i] ?? 0) : 0;
    });
    return point;
  });

  // Symptom count per session
  const countData = progressData.sessions.map((s, i) => ({
    date: labels[i],
    session: `S${s.sessionNumber}`,
    count: Object.values(progressData.symptomTrends).filter(series => (series[i] ?? 0) > 0).length,
  }));

  // Risk timeline
  const riskData = progressData.sessions.map((s, i) => ({
    date: labels[i],
    session: `S${s.sessionNumber}`,
    risk: ['none','low','moderate','high','critical'].indexOf(s.riskLevel),
    riskLabel: s.riskLevel,
    diagnosis: s.confirmedDiagnosis?.code,
  }));

  // Symptom changes (compare last two sessions)
  const n = progressData.sessions.length;
  const prevSessionSymptoms: Record<string, { present: boolean; severity: number }> = {};
  const currSessionSymptoms: Record<string, { present: boolean; severity: number }> = {};
  allSymptomKeys.forEach(key => {
    prevSessionSymptoms[key] = { present: (progressData.symptomTrends[key][n-2] ?? 0) > 0, severity: progressData.symptomTrends[key][n-2] ?? 0 };
    currSessionSymptoms[key] = { present: (progressData.symptomTrends[key][n-1] ?? 0) > 0, severity: progressData.symptomTrends[key][n-1] ?? 0 };
  });
  const symptomChanges = computeSymptomChanges(prevSessionSymptoms, currSessionSymptoms);

  // Diagnosis trends (compare last two sessions)
  const prevDiagResults = (progressData.sessions[n-2] as any)?.diagnosticResults ?? [];
  const currDiagResults = (progressData.sessions[n-1] as any)?.diagnosticResults ?? [];
  const diagTrends = computeDiagnosisTrends(prevDiagResults, currDiagResults);

  const toggleSymptom = (sym: string) => {
    setSelectedSymptoms(prev =>
      prev.includes(sym) ? prev.filter(s => s !== sym) : [...prev, sym].slice(0, 6)
    );
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="bg-[#f8fafc] border border-[#0f172a] rounded-lg p-3 text-xs shadow-xl">
        <div className="font-medium text-[#0f172a] mb-2">{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <span style={{ color: p.color }}>●</span>
            <span className="text-slate-500">{p.dataKey}:</span>
            <span className="font-mono" style={{ color: p.color }}>
              {SEVERITY_OPTIONS.find(o => o.value === p.value)?.label ?? p.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const TABS = [
    { id: 'trends', label: 'Symptom Trends', icon: '📈' },
    { id: 'changes', label: 'Changes', icon: '🔄' },
    { id: 'diagnoses', label: 'Diagnosis Trends', icon: '🔬' },
    { id: 'timeline', label: 'Timeline', icon: '📋' },
  ] as const;

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-[#0f172a]">{t.progress.title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {currentPatient.firstName} {currentPatient.lastName} · {progressData.sessions.length} {t.progress.sessions}
          </p>
        </div>
        <button onClick={loadProgress} className="btn-secondary text-sm py-1.5">↺ Refresh</button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label:'Sessions', value: progressData.sessions.length, icon:'📋', color:'#3b82f6' },
          { label:'Diagnoses', value: new Set(progressData.sessions.filter(s=>s.confirmedDiagnosis).map(s=>s.confirmedDiagnosis!.code)).size, icon:'🔬', color:'#8b5cf6' },
          { label:'Current Risk', value: (progressData.sessions[n-1]?.riskLevel||'none').toUpperCase(), icon:'⚡', color: RISK_COLORS[progressData.sessions[n-1]?.riskLevel||'none'] },
          { label:'Active Symptoms', value: countData[n-1]?.count || 0, icon:'📊', color:'#f59e0b' },
        ].map(m => (
          <div key={m.label} className="card p-4">
            <div className="flex items-center gap-2 mb-1">
              <span>{m.icon}</span>
              <span className="text-xs text-slate-500">{m.label}</span>
            </div>
            <div className="text-2xl font-bold" style={{ color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white border border-[#0f172a] rounded-xl p-1 mb-5">
        {TABS.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-all ${
              activeTab === tab.id ? 'bg-slate-900 text-blue-600' : 'text-slate-500 hover:text-slate-500'
            }`}>
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* ── Symptom Trends ── */}
      {activeTab === 'trends' && (
        <div className="space-y-5">
          {/* Symptom selector */}
          <div className="card p-4">
            <div className="text-xs font-medium text-slate-500 mb-3">Track symptoms (select up to 6):</div>
            <div className="flex flex-wrap gap-2">
              {uniqueSymptoms.slice(0, 24).map((sym, i) => (
                <button key={sym} onClick={() => toggleSymptom(sym)}
                  className="text-xs px-2.5 py-1 rounded-full border transition-all"
                  style={selectedSymptoms.includes(sym) ? {
                    background: CHART_COLORS[selectedSymptoms.indexOf(sym)] + '22',
                    borderColor: CHART_COLORS[selectedSymptoms.indexOf(sym)] + '66',
                    color: CHART_COLORS[selectedSymptoms.indexOf(sym)],
                  } : { borderColor:'#0f172a', color:'#64748b' }}>
                  {sym}
                </button>
              ))}
            </div>
          </div>

          {/* Main line chart */}
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-[#0f172a] mb-4">{t.progress.symptomEvolution}</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData} margin={{ top:5, right:20, left:-10, bottom:5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                <XAxis dataKey="session" tick={{ fill:'#64748b', fontSize:11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0,4]} ticks={[0,1,2,3,4]}
                  tickFormatter={v => SEVERITY_OPTIONS.find(o=>o.value===v)?.label?.slice(0,3)??v}
                  tick={{ fill:'#64748b', fontSize:10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize:'11px', paddingTop:'8px' }}
                  formatter={(v) => <span style={{ color:'#64748b', fontSize:'11px' }}>{v}</span>} />
                {selectedSymptoms.map((sym, i) => (
                  <Line key={sym} type="monotone" dataKey={sym}
                    stroke={CHART_COLORS[i % CHART_COLORS.length]} strokeWidth={2}
                    dot={{ fill: CHART_COLORS[i % CHART_COLORS.length], r:4 }}
                    activeDot={{ r:6 }} connectNulls />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Total symptom count */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-[#0f172a] mb-4">Total Symptoms per Session</h2>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={countData} margin={{ top:5, right:10, left:-15, bottom:5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                  <XAxis dataKey="session" tick={{ fill:'#64748b', fontSize:10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill:'#64748b', fontSize:10 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="count" radius={[3,3,0,0]} name="Symptoms">
                    {countData.map((_, i) => (
                      <Cell key={i} fill={i === n-1 ? '#3b82f6' : '#0f172a'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-5">
              <h2 className="text-sm font-semibold text-[#0f172a] mb-4">Risk Level Over Time</h2>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={riskData} margin={{ top:5, right:10, left:-15, bottom:5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0f172a" />
                  <XAxis dataKey="session" tick={{ fill:'#64748b', fontSize:10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0,4]} ticks={[0,1,2,3,4]}
                    tickFormatter={v => ['N','L','M','H','C'][v]??v}
                    tick={{ fill:'#64748b', fontSize:10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="bg-[#f8fafc] border border-[#0f172a] rounded p-2 text-xs">
                        <div className="text-[#0f172a]">Session: {payload[0]?.payload?.session}</div>
                        <div style={{ color: RISK_COLORS[payload[0]?.payload?.riskLabel||'none'] }}>
                          Risk: {payload[0]?.payload?.riskLabel}
                        </div>
                      </div>
                    ) : null
                  } />
                  <ReferenceLine y={3} stroke="#ef4444" strokeDasharray="3 3" strokeWidth={1} />
                  <Line type="stepAfter" dataKey="risk" stroke="#f59e0b" strokeWidth={2}
                    dot={{ fill:'#f59e0b', r:4 }} activeDot={{ r:6 }} name="Risk" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── Symptom Changes ── */}
      {activeTab === 'changes' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="text-sm text-slate-500">
              Comparing: <span className="text-slate-500">S{progressData.sessions[n-2]?.sessionNumber}</span>
              {' → '}
              <span className="text-blue-600">S{progressData.sessions[n-1]?.sessionNumber}</span>
            </div>
          </div>

          {/* Summary badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
            {(['improved','worsened','new','resolved'] as const).map(status => {
              const count = symptomChanges.filter(c => c.status === status).length;
              const cfg = {
                improved: { label: t.progress.improved, color:'#10b981', bg:'#052e16' },
                worsened: { label: t.progress.worsened, color:'#ef4444', bg:'#1c0000' },
                new:      { label: t.progress.newSymptom, color:'#3b82f6', bg:'#0c1a33' },
                resolved: { label: t.progress.resolved,  color:'#64748b', bg:'#0f172a' },
              }[status];
              return (
                <div key={status} className="card p-4 text-center" style={{ borderColor: cfg.color+'40', background: cfg.bg }}>
                  <div className="text-2xl font-bold mb-1" style={{ color: cfg.color }}>{count}</div>
                  <div className="text-xs" style={{ color: cfg.color }}>{cfg.label}</div>
                </div>
              );
            })}
          </div>

          {symptomChanges.length === 0 ? (
            <div className="card p-8 text-center text-slate-500">No symptom changes between last two sessions.</div>
          ) : (
            <div className="card overflow-hidden">
              <div className="card-header">
                <span className="text-sm font-semibold text-[#0f172a]">Symptom Changes</span>
              </div>
              <div className="divide-y divide-[#0f172a]">
                {symptomChanges.map(change => {
                  const prevSevLabel = SEVERITY_OPTIONS.find(o => o.value === change.previousSeverity)?.label ?? '—';
                  const currSevLabel = SEVERITY_OPTIONS.find(o => o.value === change.currentSeverity)?.label ?? '—';
                  return (
                    <div key={change.symptom} className="px-5 py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <SymptomChangeBadge status={change.status} />
                        <span className="text-sm text-[#0f172a]">{change.symptom}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        {change.status !== 'new' && change.status !== 'resolved' && (
                          <>
                            <span style={{ color: SEVERITY_OPTIONS.find(o=>o.value===change.previousSeverity)?.color }}>{prevSevLabel}</span>
                            <span>→</span>
                          </>
                        )}
                        <span style={{ color: SEVERITY_OPTIONS.find(o=>o.value===change.currentSeverity)?.color }}>
                          {change.status === 'resolved' ? 'Absent' : currSevLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Diagnosis Trends ── */}
      {activeTab === 'diagnoses' && (
        <div>
          <div className="flex items-center gap-3 mb-4 text-sm text-slate-500">
            Diagnosis probability changes between last two sessions
          </div>

          {diagTrends.length === 0 ? (
            <div className="card p-8 text-center text-slate-500">
              No diagnostic engine results available for comparison.
            </div>
          ) : (
            <div className="space-y-3">
              {diagTrends.map(trend => {
                const isUp = trend.change > 2;
                const isDown = trend.change < -2;
                const changeColor = isUp ? '#ef4444' : isDown ? '#10b981' : '#64748b';
                const prevW = Math.max(0, trend.previousScore);
                const currW = Math.max(0, trend.currentScore);
                return (
                  <div key={trend.code} className="card p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded">{trend.code}</span>
                        <span className="text-sm font-medium text-[#0f172a]">{trend.name}</span>
                      </div>
                      <div className="text-sm font-bold" style={{ color: changeColor }}>
                        <ChangeArrow change={trend.change} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                          <span>Previous session</span>
                          <span className="font-mono">{trend.previousScore}%</span>
                        </div>
                        <div className="w-full bg-slate-900 rounded-full h-2">
                          <div className="h-2 rounded-full bg-[#64748b] transition-all" style={{ width: `${prevW}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-500 mb-1">
                          <span>Current session</span>
                          <span className="font-mono" style={{ color: trend.currentScore > trend.previousScore ? '#ef4444' : '#10b981' }}>
                            {trend.currentScore}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-900 rounded-full h-2">
                          <div className="h-2 rounded-full transition-all"
                            style={{ width: `${currW}%`, background: trend.currentScore >= 75 ? '#10b981' : trend.currentScore >= 55 ? '#f59e0b' : '#ef4444' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Timeline ── */}
      {activeTab === 'timeline' && (
        <div className="card overflow-hidden">
          <div className="card-header">
            <span className="text-sm font-semibold text-[#0f172a]">Session Timeline</span>
          </div>
          <div className="divide-y divide-[#0f172a]">
            {progressData.sessions.map((s, i) => (
              <div key={s.id} className="px-5 py-4 flex items-center gap-4">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono font-bold flex-shrink-0 ${
                  i === n-1 ? 'bg-blue-600 text-slate-900' : 'bg-slate-900 text-slate-500'
                }`}>
                  {s.sessionNumber}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#0f172a]">{format(new Date(s.date), 'dd MMM yyyy')}</span>
                    {i === n-1 && (
                      <span className="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-0.5">Latest</span>
                    )}
                  </div>
                  {s.confirmedDiagnosis && (
                    <div className="text-xs text-emerald-600 mt-0.5">
                      ✓ <span className="font-mono">{s.confirmedDiagnosis.code}</span> — {s.confirmedDiagnosis.name} ({s.confirmedDiagnosis.score}%)
                    </div>
                  )}
                  <div className="text-xs text-slate-500 mt-0.5">
                    {countData[i]?.count ?? 0} symptoms
                  </div>
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full border flex-shrink-0"
                  style={{
                    color: RISK_COLORS[s.riskLevel],
                    borderColor: RISK_COLORS[s.riskLevel]+'40',
                    background: RISK_COLORS[s.riskLevel]+'15',
                  }}>
                  {s.riskLevel}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
