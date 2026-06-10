import { IDiagnosticResult } from '../models/Assessment';

interface DiagnosisDefinition {
  code: string; name: string; description: string;
  required: string[]; requiredGroups?: string[][];
  supporting: string[]; exclusions: string[]; softExclusions?: string[]; contradictory: string[];
  minRequired: number; minSupporting: number;
  minDurationDays: number; durationLabel: string;
  minSeverity: number; severityLabel: string;
  differential: string[];
  dsm5Code?: string; dsm5Name?: string; specifiers?: string[];
}

const DURATION_DAYS: Record<string, number> = {
  less_than_1_day: 0.5, '1_7_days': 4, '1_2_weeks': 10, '2_4_weeks': 21,
  '1_3_months': 60, '3_6_months': 135, '6_12_months': 270, 'more_than_1_year': 400,
};

const FREQUENCY_WEIGHT: Record<string, number> = {
  once: 0.1, rarely: 0.2, several_per_month: 0.4, weekly: 0.5,
  several_per_week: 0.7, daily: 0.85, multiple_per_day: 0.95, constantly: 1.0,
};

const SEV_WEIGHT = [0, 0.25, 0.5, 0.8, 1.0];
const SEV_LABEL  = ['Absent','Mild','Moderate','Severe','Very Severe'];

const WEIGHT = { required: 3.5, supporting: 1.2, exclusion: -9.0, softExclusion: -2.0, contradictory: -3.5 };

const DIAGNOSES: DiagnosisDefinition[] = [
  { code:'6A70', name:'Major Depressive Disorder', dsm5Code:'296.2x/296.3x', dsm5Name:'Major Depressive Disorder',
    description:'Persistent low mood or anhedonia for ≥2 weeks with associated neurovegetative, cognitive and somatic symptoms.',
    required:['Depressed mood','Anhedonia'], requiredGroups:[['Depressed mood','Anhedonia']],
    supporting:['Insomnia','Hypersomnia','Early awakening','Frequent awakening','Reduced appetite','Weight loss','Weight gain','Hopelessness','Guilt','Concentration difficulties','Memory problems','Psychomotor retardation','Agitation','Suicide risk','Social withdrawal','Sadness','Fatigue','Emotional instability'],
    softExclusions:['Euphoria'], exclusions:['Grandiosity','Flight of ideas'], contradictory:['Euphoria','Grandiosity'],
    minRequired:1, minSupporting:3, minDurationDays:14, durationLabel:'≥2 weeks', minSeverity:2, severityLabel:'Moderate', differential:['6A71','6A73','6B41','6A81'],
    specifiers:['Single episode','Recurrent','With melancholic features','With atypical features','With psychotic features','With peripartum onset','With seasonal pattern'] },
  { code:'6A71', name:'Recurrent Depressive Disorder', dsm5Code:'296.3x', dsm5Name:'Major Depressive Disorder, Recurrent',
    description:'≥2 separate depressive episodes with complete remission between episodes; no manic/hypomanic history.',
    required:['Depressed mood','Anhedonia'], supporting:['Insomnia','Hopelessness','Guilt','Reduced appetite','Social withdrawal','Sadness','Concentration difficulties','Memory problems','Fatigue','Psychomotor retardation'],
    exclusions:['Euphoria','Grandiosity','Flight of ideas'], contradictory:['Euphoria','Grandiosity'],
    minRequired:2, minSupporting:2, minDurationDays:14, durationLabel:'Each episode ≥2 weeks', minSeverity:2, severityLabel:'Moderate', differential:['6A70','6A73','6A80'] },
  { code:'6A73', name:'Persistent Depressive Disorder', dsm5Code:'300.4', dsm5Name:'Persistent Depressive Disorder (Dysthymia)',
    description:'Chronic depressed mood ≥2 years, subthreshold but impairing.',
    required:['Depressed mood','Sadness'], supporting:['Hopelessness','Anhedonia','Insomnia','Hypersomnia','Reduced appetite','Concentration difficulties','Social withdrawal','Guilt','Fatigue'],
    exclusions:['Euphoria','Grandiosity','Auditory hallucinations','Delusions'], contradictory:['Euphoria','Grandiosity'],
    minRequired:2, minSupporting:2, minDurationDays:730, durationLabel:'≥2 years', minSeverity:1, severityLabel:'Mild-Moderate', differential:['6A70','6A71','6B00'] },
  { code:'6A80', name:'Bipolar I Disorder', dsm5Code:'296.x1–296.x6', dsm5Name:'Bipolar I Disorder',
    description:'≥1 manic episode lasting ≥7 days with elevated/irritable mood and increased energy.',
    required:['Euphoria'], requiredGroups:[['Euphoria','Grandiosity','Irritability']],
    supporting:['Grandiosity','Pressured speech','Rapid speech','Flight of ideas','Hyperactivity','Irritability','Agitation','Depressed mood','Anhedonia'],
    exclusions:[], softExclusions:['Psychomotor retardation','Hopelessness'], contradictory:['Psychomotor retardation'],
    minRequired:1, minSupporting:2, minDurationDays:7, durationLabel:'Manic episode ≥7 days', minSeverity:3, severityLabel:'Severe', differential:['6A81','6A70','6A24'],
    specifiers:['Current manic episode','Current depressive episode','With rapid cycling'] },
  { code:'6A81', name:'Bipolar II Disorder', dsm5Code:'296.89', dsm5Name:'Bipolar II Disorder',
    description:'Recurrent depressive and hypomanic (≥4 days) episodes; no full manic episode.',
    required:['Depressed mood','Anhedonia'], supporting:['Euphoria','Irritability','Rapid speech','Insomnia','Hopelessness','Guilt','Grandiosity','Restlessness','Agitation'],
    exclusions:[], contradictory:[],
    minRequired:2, minSupporting:2, minDurationDays:4, durationLabel:'Hypomanic ≥4 days', minSeverity:2, severityLabel:'Moderate', differential:['6A80','6A70','6A73'] },
  { code:'6A00', name:'Schizophrenia', dsm5Code:'295.90', dsm5Name:'Schizophrenia',
    description:'Persistent psychotic symptoms ≥1 month with functional decline.',
    required:['Auditory hallucinations','Delusions'], requiredGroups:[['Auditory hallucinations','Delusions','Disorganized']],
    supporting:['Visual hallucinations','Tactile hallucinations','Disorganized','Thought blocking','Incoherent speech','Tangential speech','Social withdrawal','Psychomotor retardation','Mutism','Memory problems','Concentration difficulties','Flat affect'],
    exclusions:[], softExclusions:['Euphoria'], contradictory:['Euphoria','Grandiosity'],
    minRequired:1, minSupporting:2, minDurationDays:30, durationLabel:'Active phase ≥1 month', minSeverity:3, severityLabel:'Severe', differential:['6A20','6A24','6A80'] },
  { code:'6A20', name:'Schizoaffective Disorder', dsm5Code:'295.70', dsm5Name:'Schizoaffective Disorder',
    description:'Concurrent schizophrenia and prominent mood episode symptoms.',
    required:['Auditory hallucinations','Depressed mood'], supporting:['Delusions','Visual hallucinations','Grandiosity','Euphoria','Disorganized','Thought blocking','Flight of ideas','Irritability'],
    exclusions:[], contradictory:[],
    minRequired:2, minSupporting:1, minDurationDays:30, durationLabel:'≥1 month', minSeverity:3, severityLabel:'Severe', differential:['6A00','6A80','6A70'] },
  { code:'6A24', name:'Acute and Transient Psychotic Disorder', dsm5Code:'298.8', dsm5Name:'Brief Psychotic Disorder',
    description:'Sudden-onset psychosis resolving <3 months.',
    required:['Delusions'], supporting:['Auditory hallucinations','Visual hallucinations','Disorganized','Incoherent speech','Emotional instability','Agitation'],
    exclusions:[], contradictory:[],
    minRequired:1, minSupporting:1, minDurationDays:1, durationLabel:'Rapid onset; <3 months', minSeverity:3, severityLabel:'Severe', differential:['6A00','6A20','6A80'] },
  { code:'6B00', name:'Generalised Anxiety Disorder', dsm5Code:'300.02', dsm5Name:'Generalized Anxiety Disorder',
    description:'Persistent excessive worry ≥3 months.',
    required:['Excessive worry','Restlessness'], supporting:['Agitation','Fear','Concentration difficulties','Irritability','Insomnia','Sleep quality','Fatigue'],
    exclusions:['Euphoria','Grandiosity','Auditory hallucinations'], contradictory:['Euphoria'],
    minRequired:2, minSupporting:2, minDurationDays:90, durationLabel:'≥3 months', minSeverity:2, severityLabel:'Moderate', differential:['6B01','6B04','6A70'] },
  { code:'6B01', name:'Panic Disorder', dsm5Code:'300.01', dsm5Name:'Panic Disorder',
    description:'Recurrent unexpected panic attacks + anticipatory anxiety.',
    required:['Panic attacks'], supporting:['Fear','Restlessness','Agitation','Excessive worry','Social anxiety','Derealization'],
    exclusions:[], contradictory:[],
    minRequired:1, minSupporting:1, minDurationDays:30, durationLabel:'Recurrent ≥1 month', minSeverity:2, severityLabel:'Moderate', differential:['6B00','6B04','6A70'] },
  { code:'6B04', name:'Social Anxiety Disorder', dsm5Code:'300.23', dsm5Name:'Social Anxiety Disorder',
    description:'Marked fear of social scrutiny ≥6 months.',
    required:['Social anxiety','Fear'], supporting:['Restlessness','Agitation','Social withdrawal','Excessive worry','Panic attacks'],
    exclusions:[], contradictory:[],
    minRequired:2, minSupporting:1, minDurationDays:180, durationLabel:'≥6 months', minSeverity:2, severityLabel:'Moderate', differential:['6B00','6B01','6A70'] },
  { code:'6B41', name:'Post-Traumatic Stress Disorder', dsm5Code:'309.81', dsm5Name:'Post-Traumatic Stress Disorder',
    description:'Re-experiencing, avoidance, hypervigilance after trauma.',
    required:['Nightmares','Restlessness'], supporting:['Insomnia','Agitation','Emotional instability','Social withdrawal','Memory problems','Concentration difficulties','Irritability','Fear','Depressed mood','Hyperactivity'],
    exclusions:[], contradictory:[],
    minRequired:2, minSupporting:2, minDurationDays:30, durationLabel:'≥1 month post-trauma', minSeverity:2, severityLabel:'Moderate', differential:['6B00','6A70','6B43'] },
  { code:'6B72', name:'Obsessive-Compulsive Disorder', dsm5Code:'300.3', dsm5Name:'Obsessive-Compulsive Disorder',
    description:'Time-consuming obsessions/compulsions >1hr/day.',
    required:['Obsessions'], supporting:['Excessive worry','Restlessness','Agitation','Concentration difficulties','Social anxiety','Insomnia'],
    exclusions:[], contradictory:['Euphoria','Grandiosity'],
    minRequired:1, minSupporting:1, minDurationDays:30, durationLabel:'>1hr/day ≥1 month', minSeverity:2, severityLabel:'Moderate', differential:['6B73','6B00','6A70'] },
  { code:'6C90', name:'Alcohol Dependence', dsm5Code:'303.90', dsm5Name:'Alcohol Use Disorder, Severe',
    description:'Compulsive alcohol use ≥12 months.',
    required:['Alcohol'], supporting:['Insomnia','Agitation','Memory problems','Concentration difficulties','Irritability','Restlessness'],
    exclusions:[], contradictory:[],
    minRequired:1, minSupporting:1, minDurationDays:365, durationLabel:'≥12 months', minSeverity:2, severityLabel:'Moderate', differential:['6C91','6A70','6B00'] },
  { code:'6A60', name:'ADHD – Predominantly Inattentive', dsm5Code:'314.00', dsm5Name:'ADHD, Predominantly Inattentive',
    description:'Persistent inattention; onset <age 12; ≥6 months.',
    required:['Attention deficit','Concentration difficulties'], supporting:['Memory problems','Disorientation','Restlessness','Hyperactivity','Irritability','Agitation'],
    exclusions:['Auditory hallucinations','Delusions'], contradictory:[],
    minRequired:2, minSupporting:2, minDurationDays:180, durationLabel:'≥6 months', minSeverity:2, severityLabel:'Moderate', differential:['6A61','6B00','6A70'] },
  { code:'6A61', name:'ADHD – Predominantly Hyperactive-Impulsive', dsm5Code:'314.01', dsm5Name:'ADHD, Predominantly Hyperactive-Impulsive',
    description:'Persistent hyperactivity-impulsivity; onset <age 12; ≥6 months.',
    required:['Hyperactivity','Restlessness'], supporting:['Attention deficit','Concentration difficulties','Agitation','Irritability'],
    exclusions:[], contradictory:[],
    minRequired:2, minSupporting:1, minDurationDays:180, durationLabel:'≥6 months', minSeverity:2, severityLabel:'Moderate', differential:['6A60','6A80','6B00'] },
];

interface SymptomInput { present: boolean; severity: number; duration?: string; frequency?: string; }

function getMultiplier(s: SymptomInput): number {
  const sev = SEV_WEIGHT[Math.min(s.severity, 4)] ?? 0;
  const freq = s.frequency ? (FREQUENCY_WEIGHT[s.frequency] ?? 0.5) : 0.5;
  const days = s.duration ? (DURATION_DAYS[s.duration] ?? 0) : 0;
  const dur = days === 0 ? 0.5 : Math.min(1.0, 0.35 + (days / (days + 50)));
  return sev * freq * dur;
}

function durationLabel(days: number): string {
  if (days === 0) return 'unspecified';
  if (days < 1) return '<1 day';
  if (days < 7) return `${Math.round(days)} days`;
  if (days < 30) return `${Math.round(days / 7)} weeks`;
  if (days < 365) return `${Math.round(days / 30)} months`;
  return `${(days / 365).toFixed(1)} years`;
}

function getDiagnosisTier(code: string): 1 | 2 {
  // Tier 1: Substance-related (6C... except 6C5/Gaming/Gambling) and Neurocognitive/Organic (6D...)
  if (code.startsWith('6D') || (code.startsWith('6C') && !code.startsWith('6C5'))) {
    return 1;
  }
  return 2;
}

function evaluateDiagnosis(diag: DiagnosisDefinition, presentMap: Map<string, SymptomInput>): IDiagnosticResult | null {
  const exclusionHit = diag.exclusions.filter(e => presentMap.has(e));
  if (exclusionHit.length >= 2) return null;

  const softExclusionHit = (diag.softExclusions ?? []).filter(e => presentMap.has(e));
  const contradictory = diag.contradictory.filter(c => presentMap.has(c));

  // Required matching with optional OR-groups
  let reqMatched: string[];
  if (diag.requiredGroups && diag.requiredGroups.length > 0) {
    const groupsSatisfied = diag.requiredGroups.every(group => group.some(s => presentMap.has(s)));
    if (!groupsSatisfied) return null;
    reqMatched = diag.required.filter(r => presentMap.has(r));
    if (reqMatched.length < diag.minRequired) {
      const groupMatches = [...new Set(diag.requiredGroups.flatMap(g => g.filter(s => presentMap.has(s))))];
      if (groupMatches.length < diag.minRequired) return null;
      reqMatched = groupMatches;
    }
  } else {
    reqMatched = diag.required.filter(r => presentMap.has(r));
    if (reqMatched.length < diag.minRequired) return null;
  }

  const supMatched = diag.supporting.filter(s => presentMap.has(s));
  if (supMatched.length < diag.minSupporting) return null;

  // Duration — weighted average + max blend
  const allMatched = [...new Set([...reqMatched, ...supMatched])];
  let totalDur = 0, totalDurW = 0, maxDays = 0;
  allMatched.forEach(sym => {
    const d = presentMap.get(sym)!;
    const days = d.duration ? (DURATION_DAYS[d.duration] ?? 0) : 0;
    totalDur += days * d.severity;
    totalDurW += d.severity;
    if (days > maxDays) maxDays = days;
  });
  const avgDays = totalDurW > 0 ? totalDur / totalDurW : 0;
  const effectiveDays = avgDays * 0.7 + maxDays * 0.3;
  const durationMet = effectiveDays >= diag.minDurationDays || diag.minDurationDays <= 1;
  const durationNote = durationMet
    ? `✓ Duration sufficient (${durationLabel(effectiveDays)} vs ${diag.durationLabel} required)`
    : `✗ Duration insufficient (${durationLabel(effectiveDays)} vs ${diag.durationLabel} required)`;

  let maxSev = 0;
  allMatched.forEach(sym => { const d = presentMap.get(sym)!; if (d.severity > maxSev) maxSev = d.severity; });
  const severityMet = maxSev >= diag.minSeverity;
  const sevLabel = SEV_LABEL[Math.min(maxSev, 4)];
  const severityNote = severityMet
    ? `✓ Severity adequate (${sevLabel} vs ${diag.severityLabel} required)`
    : `✗ Severity insufficient (${sevLabel} vs ${diag.severityLabel} required)`;

  let rawScore = 0;
  const contributions: IDiagnosticResult['symptomContributions'] = [];

  reqMatched.forEach(sym => {
    const d = presentMap.get(sym)!;
    const c = WEIGHT.required * getMultiplier(d);
    rawScore += c;
    contributions.push({ symptom: sym, contribution: Math.round(c*10)/10, reason: `Required · ${SEV_LABEL[d.severity]}` });
  });
  supMatched.forEach(sym => {
    const d = presentMap.get(sym)!;
    const c = WEIGHT.supporting * getMultiplier(d);
    rawScore += c;
    contributions.push({ symptom: sym, contribution: Math.round(c*10)/10, reason: `Supporting · ${SEV_LABEL[d.severity]}` });
  });
  exclusionHit.forEach(sym => { rawScore += WEIGHT.exclusion; contributions.push({ symptom: sym, contribution: WEIGHT.exclusion, reason: 'Hard exclusion' }); });
  softExclusionHit.forEach(sym => { rawScore += WEIGHT.softExclusion; contributions.push({ symptom: sym, contribution: WEIGHT.softExclusion, reason: 'Soft exclusion' }); });
  contradictory.forEach(sym => { rawScore += WEIGHT.contradictory; contributions.push({ symptom: sym, contribution: WEIGHT.contradictory, reason: 'Contradictory' }); });

  const maxPossible = diag.required.length * WEIGHT.required + Math.min(diag.supporting.length, 10) * WEIGHT.supporting;
  let pct = (rawScore / maxPossible) * 100;

  let cappedByDuration = false;
  if (!durationMet) {
    const ratio = Math.min(1, effectiveDays / Math.max(diag.minDurationDays, 1));
    const cap = 30 + 42 / (1 + Math.exp(-8 * (ratio - 0.5)));
    if (pct > cap) { pct = cap; cappedByDuration = true; }
  }

  let cappedByFunctional = false;
  if (!severityMet) {
    const cap = 25 + (maxSev / Math.max(diag.minSeverity, 1)) * 45;
    if (pct > cap) { pct = cap; cappedByFunctional = true; }
  }

  const funcMatched = ['Work','School','Family','Relationships','Daily activities'].filter(f => presentMap.has(f));
  if (funcMatched.length > 0) pct = Math.min(99, pct + funcMatched.length * 2.5);
  if (contradictory.length >= 2) pct = Math.min(pct, 50);

  const score = Math.max(0, Math.min(99, Math.round(pct)));
  const confidence = score >= 75 ? 'high' : score >= 55 ? 'moderate' : 'low';

  return {
    code: diag.code, name: diag.name, score, rawScore: Math.round(rawScore*10)/10,
    confidence: confidence as 'high' | 'moderate' | 'low',
    matchedRequired: reqMatched, matchedSupporting: supMatched,
    missingRequired: diag.required.filter(r => !presentMap.has(r)),
    missingSupporting: diag.supporting.filter(s => !presentMap.has(s)).slice(0, 6),
    contradictory, description: diag.description, differential: diag.differential,
    durationMet, durationNote, severityMet, severityNote,
    symptomContributions: contributions.sort((a, b) => b.contribution - a.contribution),
    cappedByDuration, cappedByFunctional,
    dsm5Code: diag.dsm5Code, dsm5Name: diag.dsm5Name, specifiers: diag.specifiers,
  };
}

export function runDiagnosticEngine(symptoms: Record<string, SymptomInput>): IDiagnosticResult[] {
  // Build presentMap (strip category prefix)
  const presentMap = new Map<string, SymptomInput>();
  Object.entries(symptoms).forEach(([key, val]) => {
    if (!val.present || val.severity === 0) return;
    const sym = key.includes('::') ? key.split('::')[1] : key;
    const existing = presentMap.get(sym);
    if (!existing || val.severity > existing.severity) presentMap.set(sym, val);
  });

  const tier1Results: IDiagnosticResult[] = [];
  const tier2Results: IDiagnosticResult[] = [];

  const metSubstanceConditions: string[] = [];
  const metOrganicConditions: string[] = [];

  // Pass 1: Run Tier 1 checks first
  const tier1Diagnoses = DIAGNOSES.filter(d => getDiagnosisTier(d.code) === 1);
  for (const diag of tier1Diagnoses) {
    const res = evaluateDiagnosis(diag, presentMap);
    if (res) {
      tier1Results.push(res);
      // Criteria met if score >= 50
      if (res.score >= 50) {
        if (diag.code.startsWith('6D')) {
          metOrganicConditions.push(`${diag.name} (${diag.code})`);
        } else {
          metSubstanceConditions.push(`${diag.name} (${diag.code})`);
        }
      }
    }
  }

  // Pass 2: Run Tier 2 checks, passing down warnings
  const tier2Diagnoses = DIAGNOSES.filter(d => getDiagnosisTier(d.code) === 2);
  for (const diag of tier2Diagnoses) {
    const res = evaluateDiagnosis(diag, presentMap);
    if (res) {
      let warning: string | undefined = undefined;
      if (metSubstanceConditions.length > 0) {
        warning = `Clinical Warning: Criteria met for substance use/dependence (${metSubstanceConditions.join(', ')}). Mood, anxiety, or psychotic symptoms may be substance-induced. Differential diagnosis should rule out substance-induced disorders.`;
      }
      if (metOrganicConditions.length > 0) {
        const organicWarning = `Clinical Warning: Criteria met for organic/neurocognitive disorder (${metOrganicConditions.join(', ')}). Psychiatric symptoms may be secondary to the underlying organic etiology.`;
        warning = warning ? `${warning} ${organicWarning}` : organicWarning;
      }
      res.warning = warning;
      tier2Results.push(res);
    }
  }

  return [...tier1Results, ...tier2Results].sort((a, b) => b.score - a.score);
}

export { DIAGNOSES as ICD11_RULES };
