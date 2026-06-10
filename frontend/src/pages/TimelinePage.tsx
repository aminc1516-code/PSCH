import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { assessmentApi, patientApi } from '../utils/api';
import { Patient, Assessment, SEVERITY_OPTIONS } from '../types';
import { format } from 'date-fns';
import { useUIStore } from '../store';
import { getLang } from '../i18n/translations';

interface Milestone {
  date: Date;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function TimelinePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [progressData, setProgressData] = useState<any>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [symptomA, setSymptomA] = useState<string>('Depressed mood');
  const [symptomB, setSymptomB] = useState<string>('Insomnia');

  const loadData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [patRes, progressRes, listRes] = await Promise.all([
        patientApi.get(id),
        assessmentApi.progress(id),
        assessmentApi.list({ patient: id, limit: 100 }),
      ]);
      
      setPatient(patRes.data);
      setProgressData(progressRes.data);
      setAssessments(listRes.data.assessments || []);
    } catch (err) {
      console.error('Failed to load timeline data', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-64 text-slate-500">
        <div className="text-center">
          <div className="text-3xl mb-2 animate-bounce">⏳</div>
          <p>{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (!patient || !progressData || progressData.sessions.length === 0) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center">
        <div className="text-5xl mb-4">📅</div>
        <h2 className="text-lg font-medium text-[#0f172a] mb-2">Patient Timeline</h2>
        <p className="text-sm text-slate-500 mb-5">No assessment sessions recorded for this patient.</p>
        <button onClick={() => navigate('/patients')} className="btn-primary">Go to Patients</button>
      </div>
    );
  }

  // Symptom lists
  const allSymptomKeys = Object.keys(progressData.symptomTrends);
  const allSymptomNames = allSymptomKeys.map(k => k.includes('::') ? k.split('::')[1] : k);
  const uniqueSymptoms = [...new Set(allSymptomNames)].sort();

  // Recharts chart data
  const chartData = progressData.sessions.map((session: any, i: number) => {
    const point: any = {
      date: format(new Date(session.date), 'dd MMM'),
      session: `S${session.sessionNumber}`,
    };
    
    if (symptomA) {
      const key = allSymptomKeys.find(k => k.endsWith('::' + symptomA) || k === symptomA);
      point[symptomA] = key ? (progressData.symptomTrends[key][i] ?? 0) : 0;
    }
    if (symptomB) {
      const key = allSymptomKeys.find(k => k.endsWith('::' + symptomB) || k === symptomB);
      point[symptomB] = key ? (progressData.symptomTrends[key][i] ?? 0) : 0;
    }
    return point;
  });

  // Extract milestones
  const milestones: Milestone[] = [];
  
  // Sort assessments oldest to newest to trace progression
  const sortedAssessments = [...assessments].sort(
    (a, b) => new Date(a.sessionDate).getTime() - new Date(b.sessionDate).getTime()
  );

  sortedAssessments.forEach((a) => {
    const dateVal = new Date(a.sessionDate);

    // 1. Session created
    milestones.push({
      date: dateVal,
      title: `Assessment Session #${a.sessionNumber} Logged`,
      description: `Psychiatric clinical intake completed. Risk level: ${a.riskLevel.toUpperCase()}.`,
      icon: '📋',
      color: 'bg-sky-500',
    });

    // 2. Engine run
    if (a.diagnosticResults && a.diagnosticResults.length > 0) {
      const top = a.diagnosticResults[0];
      milestones.push({
        date: dateVal,
        title: 'Diagnostic Support Calculations',
        description: `ICD-11 matching executed. Top match: ${top.name} (${top.code}) with score ${top.score}%.`,
        icon: '⚙️',
        color: 'bg-indigo-500',
      });
    }

    // 3. Diagnosis confirmed
    if (a.confirmedDiagnosis) {
      milestones.push({
        date: new Date(a.confirmedDiagnosis.confirmedAt || a.sessionDate),
        title: `Confirmed Diagnosis: ${a.confirmedDiagnosis.name}`,
        description: `Clinician manually confirmed diagnostic code ${a.confirmedDiagnosis.code} (${a.confirmedDiagnosis.score}% confidence).`,
        icon: '🔬',
        color: 'bg-emerald-500',
      });
    }

    // 4. Medications prescribed
    if (a.medications && a.medications.trim().length > 0) {
      milestones.push({
        date: dateVal,
        title: 'Pharmacotherapy Initiated',
        description: `Prescribed medications: ${a.medications}`,
        icon: '💊',
        color: 'bg-purple-500',
      });
    }

    // 5. Follow up scheduled
    if (a.followUpDate || a.followUpRecommendations) {
      milestones.push({
        date: dateVal,
        title: 'Follow-up Scheduled',
        description: `${a.followUpRecommendations || 'Scheduled routine review.'}${
          a.followUpDate ? ` Target date: ${format(new Date(a.followUpDate), 'dd MMM yyyy')}` : ''
        }`,
        icon: '📅',
        color: 'bg-orange-500',
      });
    }
  });

  // Sort milestones newest first to show latest milestones at top
  milestones.sort((a, b) => b.date.getTime() - a.date.getTime());

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="bg-[#f8fafc] border border-[#0f172a] rounded-lg p-3 text-xs shadow-xl">
        <div className="font-semibold text-slate-800 mb-2">{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center gap-2 mb-1">
            <span style={{ color: p.color }}>●</span>
            <span className="text-slate-500">{p.dataKey}:</span>
            <span className="font-bold" style={{ color: p.color }}>
              {SEVERITY_OPTIONS.find(o => o.value === p.value)?.label ?? `${p.value}/4`}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#e2dcd2]">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Interactive Patient Timeline</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {patient.firstName} {patient.lastName} · {patient.patientId}
          </p>
        </div>
        <button onClick={() => navigate('/patients')} className="btn-secondary text-xs py-1.5 px-3">
          ← Back to Patients
        </button>
      </div>

      {/* Symptom comparison chart card */}
      <div className="card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
            Symptom Severity Comparison
          </h2>
          
          {/* selectors */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1">Symptom A</label>
              <select
                value={symptomA}
                onChange={(e) => setSymptomA(e.target.value)}
                className="form-input text-xs py-1 px-2 pr-8"
              >
                {uniqueSymptoms.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            
            <span className="text-slate-400 self-end mb-1 text-sm font-semibold">vs</span>
            
            <div className="flex flex-col">
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1">Symptom B</label>
              <select
                value={symptomB}
                onChange={(e) => setSymptomB(e.target.value)}
                className="form-input text-xs py-1 px-2 pr-8"
              >
                {uniqueSymptoms.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Recharts chart */}
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eae5dd" />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 11 }} />
              <YAxis
                domain={[0, 4]}
                ticks={[0, 1, 2, 3, 4]}
                tickFormatter={v => SEVERITY_OPTIONS.find(o => o.value === v)?.label.slice(0, 3) || v}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
              {symptomA && (
                <Line
                  type="monotone"
                  dataKey={symptomA}
                  stroke="#3b82f6"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                  dot={{ r: 5 }}
                />
              )}
              {symptomB && (
                <Line
                  type="monotone"
                  dataKey={symptomB}
                  stroke="#f59e0b"
                  strokeWidth={3}
                  activeDot={{ r: 8 }}
                  dot={{ r: 5 }}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Milestone feed */}
      <div className="card p-6">
        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-6">
          Clinical Milestones vertical feed
        </h2>

        <div className="relative border-l border-[#e2dcd2] ml-4 space-y-8 pb-4">
          {milestones.map((m, index) => {
            const dateStr = format(m.date, 'dd MMM yyyy · HH:mm');
            return (
              <div key={index} className="relative pl-8 animate-slide-up">
                {/* Node icon circle */}
                <div className={`absolute -left-4 top-1.5 w-8 h-8 rounded-full flex items-center justify-center text-sm text-white shadow-sm font-bold ${m.color}`}>
                  {m.icon}
                </div>
                
                {/* Milestone details */}
                <div className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <h3 className="font-bold text-[#0f172a] text-sm">{m.title}</h3>
                    <span className="text-[10px] font-mono text-slate-400">{dateStr}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{m.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
