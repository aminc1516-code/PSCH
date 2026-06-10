import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssessmentStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { reportApi } from '../utils/api';
import { format } from 'date-fns';
import jsPDF from 'jspdf';

const SEV_LABELS: Record<number, string> = { 1:'Mild', 2:'Moderate', 3:'Severe', 4:'Very Severe' };
const DUR_LABELS: Record<string, string> = {
  less_than_1_day:'<1 day','1_7_days':'1–7 days','1_2_weeks':'1–2 wks',
  '2_4_weeks':'2–4 wks','1_3_months':'1–3 mo','3_6_months':'3–6 mo',
  '6_12_months':'6–12 mo','more_than_1_year':'>1 year',
};

export default function ReportsPage() {
  const navigate = useNavigate();
  const { lang } = useUIStore();
  const t = getLang(lang);
  const isRTL = lang === 'ar';
  const {
    currentPatient, currentAssessment, confirmedDiagnosis,
    diagnosticResults, medications, followUp, followUpDate, clinicalNotes,
    setMedications, setFollowUp, setFollowUpDate, setClinicalNotesData,
  } = useAssessmentStore();

  const [generating, setGenerating] = useState(false);

  const clinicalNotesText = typeof clinicalNotes === 'string' ? clinicalNotes
    : [clinicalNotes.generalImpression, clinicalNotes.importantObservations, clinicalNotes.diagnosticHypotheses, clinicalNotes.additionalInformation].filter(Boolean).join('\n\n');
  const presentSymptoms: [string, any][] = [];

  async function handleGeneratePDF() {
    setGenerating(true);
    try {
      if (currentAssessment) {
        const { data } = await reportApi.downloadPdf(currentAssessment._id);
        const blob = new Blob([data], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `psychiatric_report_${currentPatient?.patientId || 'unknown'}_${Date.now()}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      } else { generateClientPDF(); }
    } catch { generateClientPDF(); }
    finally { setGenerating(false); }
  }

  function generateClientPDF() {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const PW = doc.internal.pageSize.getWidth();
    const PH = doc.internal.pageSize.getHeight();
    const ML = 15, MR = 15, CW = PW - ML - MR;
    let y = 0;

    // ── helpers ────────────────────────────────────────────────
    const addPage = () => { doc.addPage(); y = 20; };
    const checkY = (need = 10) => { if (y + need > PH - 18) addPage(); };
    const sectionTitle = (title: string, iconChar = '') => {
      checkY(12);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(59, 130, 246);
      doc.text(`${iconChar}  ${title}`.trim(), ML, y);
      // underline
      doc.setDrawColor(30, 58, 95);
      doc.setLineWidth(0.3);
      doc.line(ML, y + 1.5, PW - MR, y + 1.5);
      y += 7;
    };
    const row = (label: string, value: string, labelColor = [100,116,139] as [number,number,number], valueColor = [226,232,240] as [number,number,number]) => {
      checkY(6);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...labelColor);
      doc.text(label + ':', ML, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...valueColor);
      doc.text(value, ML + 38, y);
      y += 5.5;
    };
    const textBlock = (text: string, color = [226,232,240] as [number,number,number]) => {
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...color);
      const lines = doc.splitTextToSize(text, CW - 2);
      lines.forEach((line: string) => { checkY(5); doc.text(line, ML, y); y += 5; });
    };
    const badge = (x: number, bY: number, text: string, bg: [number,number,number], fg: [number,number,number]) => {
      const tw = doc.getTextWidth(text) + 4;
      doc.setFillColor(...bg);
      doc.roundedRect(x, bY - 3.5, tw, 5, 1, 1, 'F');
      doc.setFontSize(7);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...fg);
      doc.text(text, x + 2, bY);
      return tw + 2;
    };

    // ─────────────────────────────────────────────────────────────
    // COVER HEADER
    doc.setFillColor(10, 14, 26);
    doc.rect(0, 0, PW, 45, 'F');
    // Accent stripe
    doc.setFillColor(59, 130, 246);
    doc.rect(0, 0, 4, 45, 'F');
    doc.setFontSize(17);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(226, 232, 240);
    doc.text('PSYCHIATRIC CLINICAL REPORT', PW / 2, 15, { align: 'center' });
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text(`Generated: ${format(new Date(), 'dd MMMM yyyy  HH:mm')}`, PW / 2, 24, { align: 'center' });
    // Classification pill
    doc.setFillColor(239, 68, 68, 30);
    doc.roundedRect(PW/2 - 40, 29, 80, 9, 2, 2, 'F');
    doc.setFontSize(8);
    doc.setTextColor(239, 68, 68);
    doc.setFont('helvetica', 'bold');
    doc.text('⚠  CONFIDENTIAL — CLINICAL USE ONLY', PW / 2, 35, { align: 'center' });
    y = 54;

    // PATIENT INFO BOX
    if (currentPatient) {
      checkY(28);
      doc.setFillColor(22, 30, 46);
      doc.roundedRect(ML, y, CW, 26, 2, 2, 'F');
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(59, 130, 246);
      doc.text('PATIENT', ML + 3, y + 6);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(226, 232, 240);
      const pname = `${currentPatient.firstName} ${currentPatient.lastName}`;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text(pname, ML + 3, y + 13);
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(148, 163, 184);
      const infoRow = [
        `ID: ${currentPatient.patientId}`,
        `Gender: ${currentPatient.gender ?? '—'}`,
        currentPatient.dateOfBirth ? `DOB: ${format(new Date(currentPatient.dateOfBirth), 'dd/MM/yyyy')}` : '',
        currentAssessment ? `Session #${currentAssessment.sessionNumber}` : '',
        currentAssessment ? `Date: ${format(new Date(currentAssessment.sessionDate), 'dd/MM/yyyy')}` : '',
      ].filter(Boolean);
      doc.text(infoRow.join('   ·   '), ML + 3, y + 20);
      y += 32;
    }

    // ── CONFIRMED DIAGNOSIS (highlighted) ───────────────────────
    if (confirmedDiagnosis) {
      checkY(24);
      doc.setFillColor(16, 185, 129, 20);
      doc.roundedRect(ML, y, CW, 22, 2, 2, 'F');
      doc.setDrawColor(16, 185, 129);
      doc.setLineWidth(0.6);
      doc.roundedRect(ML, y, CW, 22, 2, 2, 'S');
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(16, 185, 129);
      doc.text('✓  CONFIRMED DIAGNOSIS', ML + 4, y + 6);
      // ICD-11 code
      doc.setFontSize(9.5);
      doc.setTextColor(59, 130, 246);
      doc.text(confirmedDiagnosis.code, ML + 4, y + 15);
      doc.setFontSize(10);
      doc.setTextColor(226, 232, 240);
      doc.setFont('helvetica', 'bold');
      doc.text(confirmedDiagnosis.name, ML + 20, y + 15);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(148, 163, 184);
      doc.text(`Match: ${confirmedDiagnosis.score}%`, PW - MR - 20, y + 15);
      // DSM-5 crosswalk from results
      const confirmed = diagnosticResults.find(r => r.code === confirmedDiagnosis.code);
      if (confirmed?.dsm5Code) {
        doc.setFontSize(7.5);
        doc.setTextColor(129, 140, 248);
        doc.text(`DSM-5: ${confirmed.dsm5Code} — ${confirmed.dsm5Name ?? ''}`, ML + 4, y + 21.5);
      }
      y += confirmed?.dsm5Code ? 30 : 28;
    }

    // ── SYMPTOMS ─────────────────────────────────────────────────
    if (presentSymptoms.length > 0) {
      sectionTitle('SYMPTOMS PRESENT', '');
      // Table header
      doc.setFillColor(15, 25, 41);
      doc.rect(ML, y, CW, 6, 'F');
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(59, 130, 246);
      doc.text('Symptom', ML + 2, y + 4.5);
      doc.text('Severity', ML + 80, y + 4.5);
      doc.text('Duration', ML + 110, y + 4.5);
      doc.text('Frequency', ML + 145, y + 4.5);
      y += 8;
      let rowAlt = false;
      presentSymptoms.forEach(([k, v]) => {
        checkY(6);
        const sym = k.includes('::') ? k.split('::')[1] : k;
        const sv = (v as any).severity;
        const dur = DUR_LABELS[(v as any).duration] ?? '—';
        const freq = (v as any).frequency ?? '—';
        if (rowAlt) { doc.setFillColor(22, 30, 46); doc.rect(ML, y - 4, CW, 5.5, 'F'); }
        rowAlt = !rowAlt;
        doc.setFontSize(8);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(226, 232, 240);
        doc.text(sym, ML + 2, y);
        const sevColor: [number,number,number] = sv >= 3 ? [239,68,68] : sv === 2 ? [245,158,11] : [100,116,139];
        doc.setTextColor(...sevColor);
        doc.setFont('helvetica', 'bold');
        doc.text(`${sv}/4  ${SEV_LABELS[sv] ?? ''}`, ML + 80, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(148, 163, 184);
        doc.text(dur, ML + 110, y);
        doc.text(freq.replace(/_/g, ' '), ML + 145, y);
        y += 5.5;
        if ((v as any).notes) {
          checkY(4.5);
          doc.setFontSize(7.5);
          doc.setTextColor(100, 116, 139);
          doc.text(`   ↳ ${(v as any).notes}`, ML + 2, y);
          y += 4.5;
        }
      });
      y += 4;
    }

    // ── DIFFERENTIAL DIAGNOSES ───────────────────────────────────
    if (diagnosticResults.length > 0) {
      sectionTitle('DIFFERENTIAL DIAGNOSES — ICD-11 / DSM-5', '');
      diagnosticResults.slice(0, 6).forEach((d, i) => {
        const cardH = d.warning ? 28 : 20;
        checkY(cardH + 2);
        // Row background
        doc.setFillColor(22, 30, 46);
        doc.roundedRect(ML, y, CW, cardH, 1.5, 1.5, 'F');
        // Score bar
        const barW = (d.score / 100) * (CW - 4);
        const barColor: [number,number,number] = d.score >= 75 ? [16,185,129] : d.score >= 55 ? [245,158,11] : [239,68,68];
        doc.setFillColor(...barColor, 60);
        doc.rect(ML + 2, y, barW, cardH, 'F');
        // Rank
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(100, 116, 139);
        doc.text(`${i + 1}.`, ML + 3, y + 6);
        // ICD-11 code + name
        doc.setTextColor(59, 130, 246);
        doc.setFontSize(8.5);
        doc.text(d.code, ML + 10, y + 6);
        doc.setTextColor(226, 232, 240);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.text(d.name, ML + 24, y + 6);
        // Score
        doc.setTextColor(...barColor);
        doc.setFontSize(10);
        doc.text(`${d.score}%`, PW - MR - 16, y + 6, { align: 'right' });
        // Confidence
        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(148, 163, 184);
        doc.text(d.confidence.toUpperCase(), PW - MR - 3, y + 6, { align: 'right' });
        // DSM-5 line
        if (d.dsm5Code) {
          doc.setTextColor(129, 140, 248);
          doc.setFontSize(7.5);
          doc.text(`DSM-5: ${d.dsm5Code} — ${d.dsm5Name ?? ''}`, ML + 10, y + 12.5);
        }
        // Matched symptoms
        const allMatched = [...(d.matchedRequired || []), ...(d.matchedSupporting || [])];
        if (allMatched.length > 0) {
          doc.setTextColor(16, 185, 129);
          doc.setFontSize(7);
          const short = allMatched.slice(0, 8).join(' · ') + (allMatched.length > 8 ? ` +${allMatched.length-8}` : '');
          doc.text(`✓ ${short}`, ML + 10, y + 17);
        }
        // Warning
        if (d.warning) {
          doc.setTextColor(245, 158, 11);
          doc.setFontSize(6.5);
          const warnText = d.warning.length > 95 ? `${d.warning.slice(0, 92)}...` : d.warning;
          doc.text(`* ${warnText}`, ML + 10, y + 23);
        }
        y += cardH + 4;
      });
      y += 3;
    }

    // ── CLINICAL SECTIONS ────────────────────────────────────────
    const sections: Array<[string, string, string]> = [
      ['MEDICATIONS', medications, '💊'],
      ['FOLLOW-UP RECOMMENDATIONS', followUp, '📅'],
      ['CLINICAL NOTES', clinicalNotesText, '📝'],
    ];
    sections.forEach(([title, content, icon]) => {
      if (!content) return;
      sectionTitle(`${title}`, icon);
      textBlock(content);
      y += 4;
    });

    if (followUpDate) {
      checkY(8);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(100, 116, 139);
      doc.text('Follow-up Date:', ML, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(59, 130, 246);
      doc.text(followUpDate, ML + 38, y);
      y += 7;
    }

    // ── FOOTER ──────────────────────────────────────────────────
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) {
      doc.setPage(i);
      doc.setFillColor(10, 14, 26);
      doc.rect(0, PH - 12, PW, 12, 'F');
      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(`PsychCDS — Psychiatric Clinical Decision Support System`, ML, PH - 5);
      doc.text(`ICD-11 (WHO) · DSM-5 (APA)  |  Page ${i}/${pages}`, PW / 2, PH - 5, { align: 'center' });
      doc.setTextColor(239, 68, 68);
      doc.setFont('helvetica', 'bold');
      doc.text('CONFIDENTIAL', PW - MR, PH - 5, { align: 'right' });
    }

    doc.save(`psychiatric_report_${currentPatient?.patientId || 'unknown'}_${Date.now()}.pdf`);
  }

  if (!currentPatient) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-96 text-center">
        <div className="text-5xl mb-4">📄</div>
        <h2 className="text-lg font-medium text-[#0f172a] mb-2">{t.reports.title}</h2>
        <p className="text-sm text-slate-500 mb-5">Select a patient and complete an assessment first.</p>
        <button onClick={() => navigate('/patients')} className="btn-primary">Go to Patients</button>
      </div>
    );
  }

  const presentCount = presentSymptoms.length;

  return (
    <div className="p-5 max-w-2xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="section-header mb-5">
        <div>
          <h1 className="page-title">{t.reports.title}</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {currentPatient.firstName} {currentPatient.lastName}
          </p>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: lang==='fr'?'Symptômes':lang==='ar'?'الأعراض':'Symptoms', value: diagnosticResults.length, color: '#3b82f6' },
          { label: lang==='fr'?'Diagnostics':lang==='ar'?'التشخيصات':'Diagnoses', value: diagnosticResults.length, color: '#8b5cf6' },
          { label: lang==='fr'?'Confirmé':lang==='ar'?'مؤكد':'Confirmed', value: confirmedDiagnosis ? confirmedDiagnosis.code : '—', color: '#10b981', small: true },
          { label: lang==='fr'?'Séance':lang==='ar'?'جلسة':'Session', value: currentAssessment ? `#${currentAssessment.sessionNumber}` : '—', color: '#f59e0b', small: true },
        ].map((m) => (
          <div key={m.label} className="card p-3 text-center">
            <div className="text-xs text-slate-500 mb-1">{m.label}</div>
            <div className={`font-bold ${m.small ? 'text-sm' : 'text-xl'}`} style={{ color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Confirmed diagnosis */}
      {confirmedDiagnosis && (
        <div className="card p-4 mb-5 border-emerald-300/50 bg-emerald-50/20">
          <div className="text-xs text-emerald-600 font-medium mb-1">✓ {t.diag.confirmed}</div>
          <div className="font-semibold text-[#0f172a] flex items-center gap-2 flex-wrap">
            <span className="font-mono text-blue-600 text-sm bg-slate-900 px-2 py-0.5 rounded">{confirmedDiagnosis.code}</span>
            <span>{confirmedDiagnosis.name}</span>
          </div>
          {(() => {
            const r = diagnosticResults.find(d => d.code === confirmedDiagnosis.code);
            return r?.dsm5Code ? (
              <div className="text-xs text-indigo-600 mt-1">
                DSM-5: <span className="font-mono">{r.dsm5Code}</span> — {r.dsm5Name}
              </div>
            ) : null;
          })()}
          <div className="text-xs text-slate-500 mt-1">Score: {confirmedDiagnosis.score}%</div>
        </div>
      )}

      {/* Differential summary */}
      {diagnosticResults.length > 0 && (
        <div className="card p-4 mb-5">
          <div className="text-xs font-medium text-slate-500 mb-3">
            {lang==='fr'?'Diagnostics Différentiels':lang==='ar'?'التشخيص التفاضلي':'Differential Diagnoses'} (top {Math.min(5, diagnosticResults.length)})
          </div>
          <div className="space-y-2">
            {diagnosticResults.slice(0, 5).map((d, i) => {
              const c = d.score >= 75 ? '#10b981' : d.score >= 55 ? '#f59e0b' : '#ef4444';
              return (
                <div key={d.code} className="flex flex-col gap-1 border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-500 w-4 flex-shrink-0">{i+1}.</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-blue-600 text-[10px]">{d.code}</span>
                        <span className="text-[#0f172a] font-medium truncate">{d.name}</span>
                        {d.dsm5Code && <span className="font-mono text-indigo-600 text-[10px]">{d.dsm5Code}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <div className="w-16 bg-slate-900 rounded-full h-1">
                        <div className="h-full rounded-full" style={{ width:`${d.score}%`, background:c }} />
                      </div>
                      <span className="font-mono w-8 text-right" style={{ color:c }}>{d.score}%</span>
                    </div>
                  </div>
                  {d.warning && (
                    <div className="text-[10px] text-amber-600 ml-7 flex items-center gap-1 font-medium bg-amber-50 border border-amber-100 rounded px-1.5 py-0.5 mt-0.5">
                      ⚠️ {d.warning}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Medications */}
      <div className="card p-5 mb-4">
        <label className="text-sm font-medium text-slate-500 block mb-2">💊 {t.reports.medications}</label>
        <textarea className="form-input w-full resize-none" rows={4} value={medications}
          onChange={e => setMedications(e.target.value)}
          placeholder="e.g. Sertraline 50mg once daily, Lorazepam 0.5mg PRN…" />
      </div>

      {/* Follow-up */}
      <div className="card p-5 mb-4">
        <label className="text-sm font-medium text-slate-500 block mb-2">📅 {t.reports.followUp}</label>
        <textarea className="form-input w-full resize-none mb-3" rows={3} value={followUp}
          onChange={e => setFollowUp(e.target.value)}
          placeholder="e.g. Follow-up in 2 weeks, CBC required, psychology referral…" />
        <div>
          <label className="form-label">{t.reports.followUpDate}</label>
          <input type="date" className="form-input" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)} />
        </div>
      </div>

      {/* Clinical notes */}
      <div className="card p-5 mb-6">
        <label className="text-sm font-medium text-slate-500 block mb-2">📝 {t.reports.clinicalNotes}</label>
        <textarea className="form-input w-full resize-none" rows={5} value={clinicalNotesText}
          onChange={e => setClinicalNotesData({ generalImpression: e.target.value })}
          placeholder="Clinical observations, formulation, treatment plan…" />
      </div>

      <button onClick={handleGeneratePDF} disabled={generating}
        className="w-full btn-primary py-3 text-base font-semibold disabled:opacity-50">
        {generating ? `⏳ ${t.common.loading}` : `📄 ${t.reports.generate}`}
      </button>
      <p className="text-xs text-center text-slate-500 mt-3">
        {lang==='fr'
          ? 'PDF inclut: informations patient, symptômes, ICD-11/DSM-5, médicaments, suivi'
          : lang==='ar'
          ? 'يتضمن PDF: معلومات المريض، الأعراض، ICD-11/DSM-5، الأدوية، المتابعة'
          : 'PDF includes: patient info, symptoms, ICD-11/DSM-5 crosswalk, medications, follow-up'}
      </p>
    </div>
  );
}
