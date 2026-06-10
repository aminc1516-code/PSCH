import PDFDocument from 'pdfkit';
import { Response } from 'express';
import { IAssessment } from '../models/Assessment';
import { IPatient } from '../models/Patient';

interface ReportData {
  assessment: IAssessment;
  patient: IPatient;
  psychiatristName: string;
  lang?: 'en' | 'fr' | 'ar';
}

const COLORS = {
  primary: '#0a0e1a',
  accent: '#3b82f6',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  light: '#f8fafc',
  muted: '#64748b',
  dark: '#1e293b',
  white: '#ffffff',
};

export async function generatePDFReport(data: ReportData, res: Response): Promise<void> {
  const { assessment, patient, psychiatristName } = data;

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 50, bottom: 50, left: 50, right: 50 },
    info: {
      Title: `Psychiatric Report - ${patient.firstName} ${patient.lastName}`,
      Author: psychiatristName,
      Subject: 'Psychiatric Clinical Assessment Report',
      Creator: 'PsychCDS v1.0',
      Producer: 'PsychCDS Clinical Decision Support System',
    },
  });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="psychiatric_report_${patient.patientId}_${Date.now()}.pdf"`
  );
  doc.pipe(res);

  const W = doc.page.width - 100; // usable width

  // ── HEADER ──────────────────────────────────────────
  doc.rect(50, 50, W, 80).fill(COLORS.primary);

  doc.fontSize(22).fillColor(COLORS.accent).font('Helvetica-Bold')
    .text('PSYCHIATRIC CLINICAL REPORT', 70, 65, { width: W - 40 });

  doc.fontSize(9).fillColor('#94a3b8').font('Helvetica')
    .text('PsychCDS — Clinical Decision Support System', 70, 92)
    .text(`Generated: ${new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`, 70, 104)
    .text('CONFIDENTIAL — FOR CLINICAL USE ONLY', 70, 116, { oblique: true });

  let y = 150;

  // ── PATIENT INFO ─────────────────────────────────────
  doc.rect(50, y, W, 16).fill(COLORS.accent);
  doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
    .text('PATIENT INFORMATION', 58, y + 4);
  y += 20;

  doc.rect(50, y, W, 60).fill(COLORS.light);
  doc.fontSize(9).fillColor(COLORS.dark).font('Helvetica');

  const col1 = 58, col2 = 220, col3 = 380;
  doc.font('Helvetica-Bold').text('Patient ID:', col1, y + 8).font('Helvetica')
    .text(patient.patientId, col1 + 65, y + 8);
  doc.font('Helvetica-Bold').text('Full Name:', col2, y + 8).font('Helvetica')
    .text(`${patient.firstName} ${patient.lastName}`, col2 + 60, y + 8);
  doc.font('Helvetica-Bold').text('Gender:', col3, y + 8).font('Helvetica')
    .text(patient.gender, col3 + 45, y + 8);

  doc.font('Helvetica-Bold').text('Date of Birth:', col1, y + 22).font('Helvetica')
    .text(new Date(patient.dateOfBirth).toLocaleDateString('en-GB'), col1 + 75, y + 22);
  doc.font('Helvetica-Bold').text('Session #:', col2, y + 22).font('Helvetica')
    .text(String(assessment.sessionNumber), col2 + 58, y + 22);
  doc.font('Helvetica-Bold').text('Risk Level:', col3, y + 22).font('Helvetica')
    .fillColor(assessment.riskLevel === 'critical' || assessment.riskLevel === 'high' ? COLORS.danger : COLORS.success)
    .text(assessment.riskLevel.toUpperCase(), col3 + 58, y + 22);

  doc.fillColor(COLORS.dark);
  doc.font('Helvetica-Bold').text('Psychiatrist:', col1, y + 36).font('Helvetica')
    .text(psychiatristName, col1 + 68, y + 36);
  doc.font('Helvetica-Bold').text('Session Date:', col2, y + 36).font('Helvetica')
    .text(new Date(assessment.sessionDate).toLocaleDateString('en-GB'), col2 + 70, y + 36);

  y += 72;

  // Chief Complaint
  if (assessment.chiefComplaint) {
    doc.rect(50, y, W, 14).fill('#eff6ff');
    doc.fontSize(9).fillColor(COLORS.accent).font('Helvetica-Bold')
      .text('CHIEF COMPLAINT:', 58, y + 3);
    doc.fillColor(COLORS.dark).font('Helvetica')
      .text(assessment.chiefComplaint, 155, y + 3);
    y += 22;
  }

  // ── CONFIRMED DIAGNOSIS ──────────────────────────────
  if (assessment.confirmedDiagnosis) {
    const d = assessment.confirmedDiagnosis;
    doc.rect(50, y, W, 16).fill(COLORS.success);
    doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
      .text('✓ CONFIRMED DIAGNOSIS', 58, y + 4);
    y += 20;

    doc.rect(50, y, W, 50).fill('#f0fdf4');
    doc.fontSize(11).fillColor('#065f46').font('Helvetica-Bold')
      .text(`${d.code} — ${d.name}`, 58, y + 8);
    doc.fontSize(9).fillColor(COLORS.muted).font('Helvetica')
      .text(`Match Score: ${d.score}% | Confirmed: ${new Date(d.confirmedAt).toLocaleDateString('en-GB')}`, 58, y + 24);
    if (d.notes) {
      doc.text(`Notes: ${d.notes}`, 58, y + 36);
    }
    y += 60;
  }

  // ── SYMPTOMS ─────────────────────────────────────────
  doc.rect(50, y, W, 16).fill(COLORS.accent);
  doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
    .text('SYMPTOM ASSESSMENT FINDINGS', 58, y + 4);
  y += 20;

  const presentSymptoms: Array<[string, { present: boolean; severity: number; duration: string; frequency: string; notes: string }]> = [];
  
  const anyAssessment = assessment as any;
  if (anyAssessment.symptoms) {
    for (const [key, val] of Object.entries(anyAssessment.symptoms)) {
      const v = val as any;
      if (v.present) {
        presentSymptoms.push([key, v]);
      }
    }
  } else {
    const traverse = (o: any, prefix = '') => {
      if (!o || typeof o !== 'object') return;
      if ('present' in o && 'severity' in o) {
        if (o.present) presentSymptoms.push([prefix, o]);
        return;
      }
      for (const k of Object.keys(o)) {
        if (k === '_id') continue;
        traverse(o[k], prefix ? `${prefix}::${k}` : k);
      }
    };
    const modularKeys = ['mood', 'anxiety', 'sleep', 'appetite', 'psychotic', 'ocd', 'speech', 'thoughtProcess', 'cognition', 'behavior', 'neurodevelopmental', 'dissociative'];
    for (const key of modularKeys) {
      if (anyAssessment[key]) traverse(anyAssessment[key], key);
    }
  }

  if (presentSymptoms.length === 0) {
    doc.fontSize(9).fillColor(COLORS.muted).font('Helvetica').text('No symptoms recorded.', 58, y + 4);
    y += 20;
  } else {
    // Group by category
    const grouped: Record<string, Array<[string, { present: boolean; severity: number; duration: string; frequency: string; notes: string }]>> = {};
    presentSymptoms.forEach(([k, v]) => {
      const parts = k.split('::');
      const cat = parts.length > 1 ? parts[0] : 'General';
      const sym = parts.length > 1 ? parts[1] : k;
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push([sym, v]);
    });

    for (const [cat, syms] of Object.entries(grouped)) {
      if (y > 700) { doc.addPage(); y = 50; }

      doc.rect(50, y, W, 14).fill('#f1f5f9');
      doc.fontSize(9).fillColor(COLORS.dark).font('Helvetica-Bold')
        .text(cat.toUpperCase(), 58, y + 3);
      y += 16;

      syms.forEach(([sym, val]) => {
        if (y > 730) { doc.addPage(); y = 50; }
        const severityBar = '█'.repeat(val.severity) + '░'.repeat(5 - val.severity);
        doc.fontSize(8).fillColor(COLORS.success).font('Helvetica').text('✓', 58, y);
        doc.fillColor(COLORS.dark).text(sym, 68, y);
        doc.fillColor(COLORS.accent).text(`${severityBar} ${val.severity}/5`, 250, y);
        if (val.duration) doc.fillColor(COLORS.muted).text(`Duration: ${val.duration}`, 320, y);
        if (val.frequency) doc.fillColor(COLORS.muted).text(`Freq: ${val.frequency}`, 420, y);
        y += 12;
        if (val.notes) {
          doc.fontSize(7.5).fillColor(COLORS.muted).text(`  → ${val.notes}`, 68, y);
          y += 10;
        }
      });
      y += 4;
    }
  }

  // ── DIAGNOSTIC RESULTS ───────────────────────────────
  if (assessment.diagnosticResults && assessment.diagnosticResults.length > 0) {
    if (y > 650) { doc.addPage(); y = 50; }
    doc.rect(50, y, W, 16).fill(COLORS.accent);
    doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
      .text('DIFFERENTIAL DIAGNOSES', 58, y + 4);
    y += 20;

    assessment.diagnosticResults.slice(0, 6).forEach((d, i) => {
      if (y > 720) { doc.addPage(); y = 50; }
      const confColor = d.confidence === 'high' ? COLORS.success : d.confidence === 'moderate' ? COLORS.warning : COLORS.muted;

      doc.rect(50, y, W, 14).fill(i === 0 ? '#eff6ff' : COLORS.light);
      doc.fontSize(9).fillColor(COLORS.accent).font('Helvetica-Bold')
        .text(`${i + 1}.`, 58, y + 3);
      doc.fillColor(COLORS.dark).text(`${d.code} — ${d.name}`, 70, y + 3);
      doc.fillColor(confColor).text(`${d.score}% (${d.confidence.toUpperCase()})`, 420, y + 3);
      y += 16;

      if (d.matchedRequired.length > 0 || d.matchedSupporting.length > 0) {
        doc.fontSize(7.5).fillColor(COLORS.success)
          .text(`✓ Matched: ${[...d.matchedRequired, ...d.matchedSupporting].join(', ')}`, 68, y);
        y += 10;
      }
      if (d.missingRequired.length > 0) {
        doc.fillColor(COLORS.danger)
          .text(`✗ Missing (required): ${d.missingRequired.join(', ')}`, 68, y);
        y += 10;
      }
      if (d.warning) {
        if (y > 730) { doc.addPage(); y = 50; }
        doc.fillColor(COLORS.warning)
          .text(`⚠️ ${d.warning}`, 68, y, { width: W - 28 });
        y += doc.heightOfString(`⚠️ ${d.warning}`, { width: W - 28 }) + 6;
      }
      y += 4;
    });
  }

  // ── MEDICATIONS ──────────────────────────────────────
  if (assessment.medications) {
    if (y > 680) { doc.addPage(); y = 50; }
    doc.rect(50, y, W, 16).fill(COLORS.accent);
    doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
      .text('MEDICATIONS', 58, y + 4);
    y += 20;

    const medLines = doc.fontSize(9).fillColor(COLORS.dark).font('Helvetica')
      .heightOfString(assessment.medications, { width: W - 16 });
    doc.rect(50, y, W, medLines + 16).fill(COLORS.light);
    doc.text(assessment.medications, 58, y + 8, { width: W - 16 });
    y += medLines + 24;
  }

  // ── FOLLOW-UP ────────────────────────────────────────
  if (assessment.followUpRecommendations) {
    if (y > 680) { doc.addPage(); y = 50; }
    doc.rect(50, y, W, 16).fill(COLORS.accent);
    doc.fontSize(10).fillColor(COLORS.white).font('Helvetica-Bold')
      .text('FOLLOW-UP RECOMMENDATIONS', 58, y + 4);
    y += 20;

    const fuLines = doc.fontSize(9).fillColor(COLORS.dark).font('Helvetica')
      .heightOfString(assessment.followUpRecommendations, { width: W - 16 });
    doc.rect(50, y, W, fuLines + 16).fill('#fff7ed');
    doc.text(assessment.followUpRecommendations, 58, y + 8, { width: W - 16 });
    y += fuLines + 24;
  }

  // ── FOOTER ───────────────────────────────────────────
  const pageCount = doc.bufferedPageRange().count;
  for (let i = 0; i < pageCount; i++) {
    doc.switchToPage(i);
    const footerY = doc.page.height - 40;
    doc.rect(50, footerY - 5, W, 30).fill('#f8fafc');
    doc.fontSize(7.5).fillColor(COLORS.muted).font('Helvetica')
      .text(`PsychCDS — Psychiatric Clinical Decision Support System`, 58, footerY)
      .text(`Page ${i + 1} of ${pageCount}`, W + 30, footerY, { align: 'right' });
    doc.fontSize(7.5).fillColor(COLORS.danger)
      .text('CONFIDENTIAL — This document contains protected health information', 58, footerY + 10);
  }

  doc.end();
}
