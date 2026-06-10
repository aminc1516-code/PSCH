import {
  DiagnosticResult, SymptomData, DURATION_OPTIONS, FREQUENCY_OPTIONS, SEVERITY_OPTIONS,
  SymptomSeverity, SymptomDuration, SymptomFrequency,
  MoodData, AnxietyData, SleepData, AppetiteData, PsychoticData, OCDData,
  SpeechData, ThoughtProcessData, CognitionData, BehaviorData,
  RiskAssessmentData, SubstanceUseData, FunctionalData, ChiefComplaintData,
  NeurodevelopmentalData
} from '../types';

// ─── Symptom signals (canonical names for engine matching) ─────────────
interface SymptomSignal {
  name: string;
  data: SymptomData;
}

import { DiagnosisDefinition } from '../types';
import { DIAGNOSES } from '../data/diagnoses';

// ─── Weights ──────────────────────────────────────────────────────────
const WEIGHT = {
  required:       3.5,
  supporting:     1.2,
  exclusion:     -9.0,
  softExclusion: -2.0,
  contradictory: -3.5,
};

function getSeverityWeight(s: SymptomSeverity): number {
  return SEVERITY_OPTIONS.find(o => o.value === s)?.weight ?? 0;
}
function getDurationDays(d: SymptomDuration | string): number {
  return DURATION_OPTIONS.find(o => o.value === d)?.days ?? 0;
}
function getFrequencyWeight(f: SymptomFrequency | string): number {
  return FREQUENCY_OPTIONS.find(o => o.value === f)?.weight ?? 0;
}

function symptomMultiplier(data: SymptomData): number {
  const sev  = getSeverityWeight(data.severity);
  const freq = getFrequencyWeight(data.frequency) || 0.5;
  const days = getDurationDays(data.duration);
  const durBonus = days === 0 ? 0.5 : Math.min(1.0, 0.35 + (days / (days + 50)));
  return sev * freq * durBonus;
}

// ─── Signal Extraction from new granular structure ───────────────────────
export interface AssessmentPayload {
  chiefComplaint?: ChiefComplaintData;
  mood?: MoodData;
  anxiety?: AnxietyData;
  sleep?: SleepData;
  appetite?: AppetiteData;
  psychotic?: PsychoticData;
  ocd?: OCDData;
  speech?: SpeechData;
  thoughtProcess?: ThoughtProcessData;
  cognition?: CognitionData;
  behavior?: BehaviorData;
  risk?: RiskAssessmentData;
  substanceUse?: SubstanceUseData;
  functional?: FunctionalData;
  neurodevelopmental?: NeurodevelopmentalData;
  trauma?: { physicalAbuse?: {present:boolean}; emotionalAbuse?: {present:boolean}; sexualAbuse?: {present:boolean}; domesticViolence?: {present:boolean}; majorLifeTrauma?: {present:boolean} };
}

function makeSignal(name: string, present: boolean, severity: SymptomSeverity = 2, duration: SymptomDuration = '1_3_months', frequency: SymptomFrequency = 'daily'): SymptomSignal {
  return { name, data: { present, severity, duration, frequency, notes: '' } };
}

function symptomToSignal(name: string, d: SymptomData): SymptomSignal {
  return { name, data: d };
}

export function extractSignals(payload: AssessmentPayload): SymptomSignal[] {
  const signals: SymptomSignal[] = [];

  // MOOD
  if (payload.mood) {
    const m = payload.mood;
    signals.push(symptomToSignal('depressedMood', m.depressedMood));
    signals.push(symptomToSignal('anhedonia', m.anhedonia));
    signals.push(symptomToSignal('irritability', m.irritability));
    signals.push(symptomToSignal('moodSwings', m.moodSwings));
    signals.push(symptomToSignal('euphoria', m.euphoria));
    signals.push(symptomToSignal('hopelessness', m.hopelessness));
    signals.push(symptomToSignal('excessiveGuilt', m.excessiveGuilt));
  }

  // ANXIETY
  if (payload.anxiety) {
    const a = payload.anxiety;
    signals.push(symptomToSignal('excessiveWorry', a.excessiveWorry));
    signals.push(symptomToSignal('restlessness', a.restlessness));
    signals.push(symptomToSignal('fear', a.fear));
    signals.push(symptomToSignal('muscleTension', a.muscleTension));
    signals.push(symptomToSignal('socialAnxiety', a.socialAnxiety));
    if (a.panicAttacks?.present) {
      signals.push(makeSignal('panicAttacks', true, 3, '1_3_months', a.panicAttacks.frequency || 'weekly'));
    }
  }

  // SLEEP
  if (payload.sleep) {
    const sp = payload.sleep.problems;
    if (sp) {
      const toSymptom = (p: {present:boolean; frequency:string; duration:string}): SymptomData => ({
        present: p.present, severity: p.present ? 2 : 0, duration: (p.duration || '') as SymptomDuration,
        frequency: (p.frequency || '') as SymptomFrequency, notes: '',
      });
      signals.push(symptomToSignal('difficultyFallingAsleep', toSymptom(sp.difficultyFallingAsleep)));
      signals.push(symptomToSignal('frequentAwakening', toSymptom(sp.frequentAwakening)));
      signals.push(symptomToSignal('earlyAwakening', toSymptom(sp.earlyAwakening)));
      signals.push(symptomToSignal('nightmares', toSymptom(sp.nightmares)));
      signals.push(symptomToSignal('restlessSleep', toSymptom(sp.restlessSleep)));
      signals.push(symptomToSignal('excessiveSleeping', toSymptom(sp.excessiveSleeping)));
      signals.push(symptomToSignal('daytimeSleepiness', toSymptom(sp.daytimeSleepiness)));
    }
    // Very poor sleep quality feeds anxiety/depression signals
    if (payload.sleep.quality === 'very_poor' || payload.sleep.quality === 'poor') {
      signals.push(makeSignal('sleepQualityPoor', true, 2));
    }
    // Short sleep duration (<5h) feeds insomnia signals
    if (payload.sleep.duration === 'less_than_3' || payload.sleep.duration === '3_5') {
      signals.push(makeSignal('shortSleepDuration', true, 3));
    }
  }

  // APPETITE
  if (payload.appetite) {
    const ap = payload.appetite;
    if (ap.weightChange === 'loss') signals.push(makeSignal('weightLoss', true, 2));
    if (ap.weightChange === 'gain') signals.push(makeSignal('weightGain', true, 2));
    if (ap.appetite === 'decreased') signals.push(makeSignal('restrictiveEating', true, 2));
    if (ap.appetite === 'increased') signals.push(makeSignal('increasedAppetite', true, 1));
    const beh = ap.behaviors;
    if (beh) {
      const toSym = (p: {present:boolean; frequency:string; duration:string}): SymptomData => ({
        present: p.present, severity: p.present ? 2 : 0,
        duration: (p.duration || '') as SymptomDuration, frequency: (p.frequency || '') as SymptomFrequency, notes: '',
      });
      signals.push(symptomToSignal('bingeEating', toSym(beh.bingeEating)));
      signals.push(symptomToSignal('restrictiveEating', toSym(beh.restrictiveEating)));
      signals.push(symptomToSignal('foodAvoidance', toSym(beh.foodAvoidance)));
    }
  }

  // PSYCHOTIC
  if (payload.psychotic) {
    const ps = payload.psychotic;
    const toSym = (p: {present:boolean; frequency:string; duration:string; distressLevel:number}): SymptomData => ({
      present: p.present, severity: (p.distressLevel || (p.present ? 3 : 0)) as SymptomSeverity,
      duration: (p.duration || '') as SymptomDuration, frequency: (p.frequency || '') as SymptomFrequency, notes: '',
    });
    signals.push(symptomToSignal('auditoryHallucinations', toSym(ps.auditoryHallucinations)));
    signals.push(symptomToSignal('visualHallucinations', toSym(ps.visualHallucinations)));
    signals.push(symptomToSignal('tactileHallucinations', toSym(ps.tactileHallucinations)));
    if (ps.delusions?.present) {
      signals.push({
        name: 'delusions',
        data: { present: true, severity: 3, duration: (ps.delusions.duration || '1_3_months') as SymptomDuration, frequency: (ps.delusions.frequency || 'daily') as SymptomFrequency, notes: '' },
      });
      // Sub-type signals
      if (ps.delusions.types.includes('grandiose')) signals.push(makeSignal('grandiosity', true, 3));
      if (ps.delusions.types.includes('paranoid')) signals.push(makeSignal('paranoia', true, 3));
    }
    // Phase 3: Schizotypal & Delusional spectrum signals
    if (ps.eccentricBehavior?.present)
      signals.push(symptomToSignal('eccentricBehavior', ps.eccentricBehavior));
    if (ps.magicalThinking?.present)
      signals.push(symptomToSignal('magicalThinking', ps.magicalThinking));
    if (ps.ideasOfReference?.present)
      signals.push(symptomToSignal('ideasOfReference', ps.ideasOfReference));
    if (ps.suspiciousness?.present)
      signals.push(symptomToSignal('suspiciousness', ps.suspiciousness));
    if (ps.constrictedAffect?.present)
      signals.push(symptomToSignal('constrictedAffect', ps.constrictedAffect));
    if (ps.paranoidIdeation?.present)
      signals.push(symptomToSignal('paranoidIdeation', ps.paranoidIdeation));
  }

  // OCD
  if (payload.ocd) {
    const ocd = payload.ocd;
    signals.push(symptomToSignal('obsessions', {
      present: ocd.obsessions.present, severity: ocd.obsessions.severity as SymptomSeverity,
      duration: ocd.obsessions.duration as SymptomDuration, frequency: ocd.obsessions.frequency as SymptomFrequency, notes: '',
    }));
    signals.push(symptomToSignal('compulsions', {
      present: ocd.compulsions.present, severity: ocd.compulsions.severity as SymptomSeverity,
      duration: ocd.compulsions.duration as SymptomDuration, frequency: ocd.compulsions.frequency as SymptomFrequency, notes: '',
    }));
  }

  // SPEECH
  if (payload.speech) {
    const sp = payload.speech;
    if (sp.rate === 'pressured') signals.push(makeSignal('speechPressured', true, 3));
    if (sp.rate === 'fast') signals.push(makeSignal('speechFast', true, 2));
    if (sp.organization === 'disorganized' || sp.coherence === 'severely_disorganized')
      signals.push(makeSignal('speechDisorganized', true, 3));
    if (sp.organization === 'tangential') signals.push(makeSignal('speechTangential', true, 2));
    if (sp.volume === 'quiet' || sp.rate === 'very_slow') signals.push(makeSignal('speechMuted', true, 2));
  }

  // THOUGHT PROCESS
  if (payload.thoughtProcess) {
    const tp = payload.thoughtProcess;
    if (tp.thoughtBlocking?.present)
      signals.push(makeSignal('thoughtBlocking', true, 2, '1_3_months', (tp.thoughtBlocking.frequency || 'weekly') as SymptomFrequency));
    if (tp.flightOfIdeas?.present)
      signals.push(makeSignal('flightOfIdeas', true, tp.flightOfIdeas.severity as SymptomSeverity));
    if (tp.racingThoughts?.present)
      signals.push(makeSignal('racingThoughts', true, tp.racingThoughts.severity as SymptomSeverity));
    if (tp.disorganizedThinking?.present)
      signals.push(makeSignal('speechDisorganized', true, tp.disorganizedThinking.severity as SymptomSeverity));
  }

  // COGNITION
  if (payload.cognition) {
    const cog = payload.cognition;
    if (cog.memory === 'moderate' || cog.memory === 'severe')
      signals.push(makeSignal('memoryImpairment', true, cog.memory === 'severe' ? 4 : 3));
    if (cog.memory === 'mild') signals.push(makeSignal('memoryImpairment', true, 2));
    if (cog.attention === 'reduced') signals.push(makeSignal('attentionReduced', true, 2));
    if (cog.attention === 'severely_reduced') signals.push(makeSignal('attentionReduced', true, 3));
    if (cog.concentration === 'reduced') signals.push(makeSignal('concentrationReduced', true, 2));
    if (cog.concentration === 'severely_reduced') signals.push(makeSignal('concentrationReduced', true, 3));
    const ori = cog.orientation;
    if (ori && (ori.time === 'disoriented' || ori.place === 'disoriented' || ori.person === 'disoriented'))
      signals.push(makeSignal('disoriented', true, 3));
  }

  // BEHAVIOR
  if (payload.behavior) {
    const beh = payload.behavior;
    if (beh.activityLevel === 'reduced') signals.push(makeSignal('activityReduced', true, 2));
    if (beh.activityLevel === 'increased') signals.push(makeSignal('activityIncreased', true, 2));
    if (beh.aggressiveBehavior?.present)
      signals.push(symptomToSignal('aggressiveBehavior', {
        present: true, severity: beh.aggressiveBehavior.severity as SymptomSeverity,
        duration: '1_3_months', frequency: (beh.aggressiveBehavior.frequency || 'weekly') as SymptomFrequency, notes: '',
      }));
    if (beh.socialWithdrawal?.present)
      signals.push(symptomToSignal('socialWithdrawal', {
        present: true, severity: beh.socialWithdrawal.severity as SymptomSeverity,
        duration: (beh.socialWithdrawal.duration || '1_3_months') as SymptomDuration, frequency: 'daily', notes: '',
      }));
    if (beh.hygiene === 'poor') signals.push(makeSignal('poorHygiene', true, 2));
    if (beh.cooperation === 'uncooperative') signals.push(makeSignal('uncooperative', true, 2));
  }

  // NEURODEVELOPMENTAL
  if (payload.neurodevelopmental) {
    const nd = payload.neurodevelopmental;
    signals.push(symptomToSignal('socialReciprocityDeficits', nd.socialReciprocityDeficits));
    signals.push(symptomToSignal('restrictedRepetitiveBehaviors', nd.restrictedRepetitiveBehaviors));
    signals.push(symptomToSignal('sensoryAtypicalities', nd.sensoryAtypicalities));
    signals.push(symptomToSignal('intellectualDeficits', nd.intellectualDeficits));
    signals.push(symptomToSignal('adaptiveFunctioningDeficits', nd.adaptiveFunctioningDeficits));
    signals.push(symptomToSignal('motorTics', nd.motorTics));
    signals.push(symptomToSignal('vocalTics', nd.vocalTics));
  }

  // TRAUMA (for PTSD detection)
  if (payload.trauma) {
    const t = payload.trauma as any;
    const traumaTypes = ['physicalAbuse','emotionalAbuse','sexualAbuse','domesticViolence','majorLifeTrauma','bullying','neglect'];
    traumaTypes.forEach(type => {
      if (t[type]?.present) signals.push(makeSignal(`trauma_${type}`, true, 2));
    });
  }

  // RISK
  if (payload.risk) {
    const r = payload.risk;
    if (r.suicidalThoughts === 'active' || r.suicidalThoughts === 'passive')
      signals.push(makeSignal('suicidalThoughts', true, r.suicidalThoughts === 'active' ? 4 : 3, '1_3_months', 'daily'));
    if (r.selfHarm)
      signals.push(makeSignal('selfHarm', true, 3, '1_3_months', 'weekly'));
    if (r.violenceRisk === 'high' || r.violenceRisk === 'moderate')
      signals.push(makeSignal('violenceRisk', true, r.violenceRisk === 'high' ? 4 : 3));
  }

  // SUBSTANCE USE
  if (payload.substanceUse) {
    const su = payload.substanceUse;
    if (su.alcohol?.status === 'daily' || su.alcohol?.status === 'weekly')
      signals.push(makeSignal('alcoholCurrent', true, su.alcohol.status === 'daily' ? 3 : 2, '6_12_months', su.alcohol.status === 'daily' ? 'daily' : 'weekly'));
    if (su.cannabis?.status === 'current')
      signals.push(makeSignal('cannabisCurrent', true, 2));
    if (su.opioids?.status === 'current')
      signals.push(makeSignal('opioidsCurrent', true, 3));
    if (su.cocaine?.status === 'current')
      signals.push(makeSignal('cocaineCurrent', true, 3));
  }

  // FUNCTIONAL
  if (payload.functional) {
    const f = payload.functional;
    if (f.work === 'severe' || f.work === 'unable') signals.push(makeSignal('functionalWorkImpaired', true, 3));
    if (f.school === 'severe' || f.school === 'unable') signals.push(makeSignal('functionalSchoolImpaired', true, 3));
    if (f.family === 'severe') signals.push(makeSignal('functionalFamilyImpaired', true, 3));
    if (f.social === 'severely_reduced' || f.social === 'nearly_absent') signals.push(makeSignal('functionalSocialImpaired', true, 3));
  }

  // TRAUMA (for PTSD detection)
  if (payload.trauma) {
    const t = payload.trauma as any;
    const traumaTypes = ['physicalAbuse','emotionalAbuse','sexualAbuse','domesticViolence','majorLifeTrauma','bullying','neglect'];
    traumaTypes.forEach(type => {
      if (t[type]?.present) signals.push(makeSignal(`trauma_${type}`, true, 2));
    });
  }

  return signals;
}

function getDiagnosisTier(code: string): 1 | 2 {
  // Tier 1: Substance-related (6C... except 6C5/Gaming/Gambling) and Neurocognitive/Organic (6D...)
  if (code.startsWith('6D') || (code.startsWith('6C') && !code.startsWith('6C5'))) {
    return 1;
  }
  return 2;
}

function evaluateDiagnosis(diag: DiagnosisDefinition, presentMap: Map<string, SymptomData>): DiagnosticResult | null {
  const exclusionHit = diag.exclusions.filter(e => presentMap.has(e));
  const softExclusionHit = (diag.softExclusions ?? []).filter(e => presentMap.has(e));
  const contradictory = diag.contradictory.filter(c => presentMap.has(c));

  // We want to process the diagnosis if ANY symptom matches, to show why it failed
  let reqMatched = diag.required.filter(r => presentMap.has(r));
  if (diag.requiredGroups && diag.requiredGroups.length > 0) {
     const groupMatches = [...new Set(diag.requiredGroups.flatMap(g => g.filter(s => presentMap.has(s))))];
     // Combine both for score calculation
     reqMatched = [...new Set([...reqMatched, ...groupMatches])];
  }
  
  const supMatched = diag.supporting.filter(s => presentMap.has(s));
  
  // Only completely skip if literally nothing matched
  if (reqMatched.length === 0 && supMatched.length === 0 && exclusionHit.length === 0) {
    return null;
  }

  // Duration analysis
  const allMatched = [...new Set([...reqMatched, ...supMatched])];
  let maxDays = 0;
  allMatched.forEach(sym => {
    const d = presentMap.get(sym)!;
    const days = getDurationDays(d.duration);
    if (days > maxDays) maxDays = days;
  });
  
  // Scale duration score, but cap max 10
  const durationRatio = diag.minDurationDays > 0 ? Math.min(1, maxDays / diag.minDurationDays) : 1;
  const durationScore = diag.minDurationDays > 0 ? durationRatio * 10 : 10;
  const durationMet = maxDays >= diag.minDurationDays || diag.minDurationDays <= 1;
  const durationNote = durationMet
    ? `✓ Duration sufficient (${durationLabel(maxDays)} vs ${diag.durationLabel} required)`
    : `✗ Duration insufficient (${durationLabel(maxDays)} vs ${diag.durationLabel} required)`;

  // Severity analysis
  let sumSev = 0;
  allMatched.forEach(sym => {
    sumSev += presentMap.get(sym)!.severity;
  });
  const avgSev = allMatched.length > 0 ? sumSev / allMatched.length : 0;
  
  let maxSev: SymptomSeverity = 0;
  allMatched.forEach(sym => {
    if (presentMap.get(sym)!.severity > maxSev) maxSev = presentMap.get(sym)!.severity as SymptomSeverity;
  });
  const severityMet = maxSev >= diag.minSeverity;
  const sevLabel = SEVERITY_OPTIONS.find(o => o.value === maxSev)?.label ?? 'Unknown';
  const severityNote = severityMet
    ? `✓ Severity adequate (${sevLabel} vs ${diag.severityLabel} required)`
    : `✗ Severity insufficient (${sevLabel} vs ${diag.severityLabel} required)`;
    
  const sevRatio = Math.min(1, avgSev / (diag.minSeverity || 1));
  const severityScore = sevRatio * 10;

  // Frequency analysis
  let sumFreq = 0;
  allMatched.forEach(sym => {
    sumFreq += getFrequencyWeight(presentMap.get(sym)!.frequency);
  });
  const avgFreq = allMatched.length > 0 ? sumFreq / allMatched.length : 0;
  const frequencyScore = avgFreq * 5;

  // Score calculation
  let rawScore = 0;
  const contributions: DiagnosticResult['symptomContributions'] = [];

  // Required Score (Max 60)
  let requiredScore = 0;
  if (diag.minRequired > 0) {
    if (reqMatched.length >= diag.minRequired) {
      const extraMatched = reqMatched.length - diag.minRequired;
      const extraPoints = extraMatched * 10;
      requiredScore = Math.min(60, 40 + extraPoints);
    } else {
      requiredScore = 0;
    }
  } else {
    requiredScore = reqMatched.length > 0 ? 60 : 0;
  }
  
  // Supporting Score (Max 10)
  let supportingScore = 0;
  if (diag.minSupporting > 0) {
    supportingScore = Math.min(10, (supMatched.length / diag.minSupporting) * 10);
  } else {
    supportingScore = Math.min(10, supMatched.length * 5); // 5 points per supporting if no min
  }

  // Functional impairment (Max 10)
  let functionalScore = 0;
  const funcSignals = ['functionalWorkImpaired','functionalSchoolImpaired','functionalFamilyImpaired','functionalSocialImpaired'];
  const funcMatched = funcSignals.filter(f => presentMap.has(f));
  functionalScore = Math.min(10, funcMatched.length * 5); // 5 points per impairment

  // Penalties
  let penaltyScore = 0;
  const penaltiesApplied: string[] = [];
  
  exclusionHit.forEach(sym => {
    penaltyScore += 100; // Disqualifying
    penaltiesApplied.push(`Disqualifying Exclusion: ${sym}`);
  });
  softExclusionHit.forEach(sym => {
    penaltyScore += 20; // Moderate
    penaltiesApplied.push(`Soft Exclusion Penalty: ${sym} (-20)`);
  });
  contradictory.forEach(sym => {
    penaltyScore += 40; // Major
    penaltiesApplied.push(`Contradictory Symptom Penalty: ${sym} (-40)`);
  });
  
  // HARD LOGIC GATES
  let pct = 0;
  if (reqMatched.length < diag.minRequired) {
    pct = 0;
    penaltiesApplied.push(`Gate Failed: Missing minimum required criteria.`);
  } else if (exclusionHit.length > 0) {
    pct = 0;
  } else {
    pct = requiredScore + supportingScore + durationScore + severityScore + frequencyScore + functionalScore - penaltyScore;
  }

  // Duration cap
  let cappedByDuration = false;
  if (!durationMet && pct > 40) {
    pct = 40;
    cappedByDuration = true;
    penaltiesApplied.push(`Gate Failed: Duration insufficient. Score capped at 40%.`);
  }

  let cappedByFunctional = false;

  const score = Math.max(0, Math.min(100, Math.round(pct)));
  
  // Confidence labels
  let confidence: DiagnosticResult['confidence'] = 'Very Unlikely';
  if (score >= 85) confidence = 'Very Strong Match';
  else if (score >= 70) confidence = 'Strong Match';
  else if (score >= 50) confidence = 'Probable';
  else if (score >= 25) confidence = 'Possible';
  
  const eligibleForConfirmation = 
    reqMatched.length >= diag.minRequired && 
    durationMet && 
    severityMet && 
    exclusionHit.length === 0;

  return {
    code: diag.code,
    name: diag.name,
    score,
    rawScore: Math.round(rawScore * 10) / 10,
    confidence,
    eligibleForConfirmation,
    breakdown: {
      requiredScore: Math.round(requiredScore),
      supportingScore: Math.round(supportingScore),
      durationScore: Math.round(durationScore),
      severityScore: Math.round(severityScore),
      frequencyScore: Math.round(frequencyScore),
      functionalScore: Math.round(functionalScore),
      penaltyScore: Math.round(penaltyScore),
      missingRequired: diag.required.filter(r => !presentMap.has(r)),
      missingSupporting: diag.supporting.filter(s => !presentMap.has(s)),
      penaltiesApplied,
    },
    matchedRequired: reqMatched,
    matchedSupporting: supMatched,
    missingRequired: diag.required.filter(r => !presentMap.has(r)),
    missingSupporting: diag.supporting.filter(s => !presentMap.has(s)).slice(0, 6),
    contradictory,
    description: diag.description,
    differential: diag.differential,
    durationMet,
    durationNote,
    severityMet,
    severityNote,
    symptomContributions: contributions,
    cappedByDuration,
    cappedByFunctional,
    dsm5Code: diag.dsm5Code,
    dsm5Name: diag.dsm5Name,
    specifiers: diag.specifiers,
  };
}

export function runDiagnosticEngine(payload: AssessmentPayload): DiagnosticResult[] {
  const signals = extractSignals(payload);

  // Build lookup: signal name → data (best/highest severity)
  const presentMap = new Map<string, SymptomData>();
  signals.forEach(sig => {
    if (!sig.data.present || sig.data.severity === 0) return;
    const existing = presentMap.get(sig.name);
    if (!existing || sig.data.severity > existing.severity) presentMap.set(sig.name, sig.data);
  });

  const tier1Results: DiagnosticResult[] = [];
  const tier2Results: DiagnosticResult[] = [];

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

function durationLabel(days: number): string {
  if (days === 0) return 'unspecified';
  if (days < 1) return '<1 day';
  if (days < 7) return `${Math.round(days)} days`;
  if (days < 30) return `${Math.round(days / 7)} weeks`;
  if (days < 365) return `${Math.round(days / 30)} months`;
  return `${(days / 365).toFixed(1)} years`;
}

export { DIAGNOSES as ICD11_RULES };
