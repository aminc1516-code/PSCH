// ─── Auth ───────────────────────────────────────────────────────
export interface User {
  id: string; username: string; email: string;
  firstName: string; lastName: string;
  role: 'psychiatrist' | 'admin'; language: 'en' | 'fr' | 'ar';
}

// ─── Patient ────────────────────────────────────────────────────
export interface Patient {
  _id: string; patientId: string; firstName: string; lastName: string;
  dateOfBirth: string; gender: 'male' | 'female' | 'other';
  nationalId?: string; phone?: string; email?: string; address?: string;
  emergencyContact?: { name: string; relationship: string; phone: string };
  referralSource?: string; isActive: boolean; notes?: string;
  maritalStatus?: 'single' | 'married' | 'divorced' | 'widowed' | 'other' | '';
  livingArrangement?: string;
  medicalHistory?: string;
  employmentIssues?: string;
  createdAt: string; updatedAt: string;
}

// ─── Standardized Symptom Enums ─────────────────────────────────
export type SymptomDuration =
  | '' | 'less_than_1_day' | '1_7_days' | '1_2_weeks' | '2_4_weeks'
  | '1_3_months' | '3_6_months' | '6_12_months' | 'more_than_1_year';

export type SymptomFrequency =
  | '' | 'once' | 'rarely' | 'several_per_month' | 'weekly'
  | 'several_per_week' | 'daily' | 'multiple_per_day' | 'constantly';

export type SymptomSeverity = 0 | 1 | 2 | 3 | 4;
// 0=Absent, 1=Mild, 2=Moderate, 3=Severe, 4=Very Severe

export const DURATION_OPTIONS: { value: SymptomDuration; label: string; days: number }[] = [
  { value: '', label: '— Select —', days: 0 },
  { value: 'less_than_1_day', label: 'Less than 1 day', days: 0.5 },
  { value: '1_7_days', label: '1–7 days', days: 4 },
  { value: '1_2_weeks', label: '1–2 weeks', days: 10 },
  { value: '2_4_weeks', label: '2–4 weeks', days: 21 },
  { value: '1_3_months', label: '1–3 months', days: 60 },
  { value: '3_6_months', label: '3–6 months', days: 135 },
  { value: '6_12_months', label: '6–12 months', days: 270 },
  { value: 'more_than_1_year', label: 'More than 1 year', days: 400 },
];

export const FREQUENCY_OPTIONS: { value: SymptomFrequency; label: string; weight: number }[] = [
  { value: '', label: '— Select —', weight: 0 },
  { value: 'once', label: 'Once', weight: 0.1 },
  { value: 'rarely', label: 'Rarely', weight: 0.2 },
  { value: 'several_per_month', label: 'Several times per month', weight: 0.4 },
  { value: 'weekly', label: 'Weekly', weight: 0.5 },
  { value: 'several_per_week', label: 'Several times per week', weight: 0.7 },
  { value: 'daily', label: 'Daily', weight: 0.85 },
  { value: 'multiple_per_day', label: 'Multiple times per day', weight: 0.95 },
  { value: 'constantly', label: 'Constantly', weight: 1.0 },
];

export const SEVERITY_OPTIONS: { value: SymptomSeverity; label: string; color: string; weight: number }[] = [
  { value: 0, label: 'Absent',    color: '#475569', weight: 0 },
  { value: 1, label: 'Mild',      color: '#10b981', weight: 0.25 },
  { value: 2, label: 'Moderate',  color: '#f59e0b', weight: 0.5 },
  { value: 3, label: 'Severe',    color: '#f97316', weight: 0.8 },
  { value: 4, label: 'Very Severe', color: '#ef4444', weight: 1.0 },
];

export interface SymptomData {
  present: boolean;
  severity: SymptomSeverity;
  duration: SymptomDuration;
  frequency: SymptomFrequency;
  notes: string;
}

// ─── Assessment Sections (5-21) ─────────────────────────────────

export interface ChiefComplaintData {
  complaints: string[]; // Multi-select array
  notes: string;
}

export interface MoodData {
  depressedMood: SymptomData;
  anhedonia: SymptomData;
  irritability: SymptomData;
  moodSwings: SymptomData;
  euphoria: SymptomData;
  hopelessness: SymptomData;
  excessiveGuilt: SymptomData;
}

export interface AnxietyData {
  excessiveWorry: SymptomData;
  restlessness: SymptomData;
  fear: SymptomData;
  muscleTension: SymptomData;
  socialAnxiety: SymptomData;
  panicAttacks: {
    present: boolean;
    frequency: SymptomFrequency;
    firstAttackDate: string;
    lastAttackDate: string;
  };
}

export interface SleepData {
  duration: 'less_than_3' | '3_5' | '5_7' | '7_9' | 'more_than_9' | '';
  problems: {
    difficultyFallingAsleep: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    frequentAwakening: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    earlyAwakening: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    nightmares: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    restlessSleep: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    excessiveSleeping: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    daytimeSleepiness: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
  };
  quality: 'very_poor' | 'poor' | 'fair' | 'good' | 'excellent' | '';
}

export interface AppetiteData {
  appetite: 'normal' | 'increased' | 'decreased' | '';
  weightChange: 'none' | 'gain' | 'loss' | '';
  behaviors: {
    overeating: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    bingeEating: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    restrictiveEating: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    foodAvoidance: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    pica?: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
    compensatoryBehaviors?: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration };
  };
}

export interface PsychoticData {
  auditoryHallucinations: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration; distressLevel: SymptomSeverity };
  visualHallucinations: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration; distressLevel: SymptomSeverity };
  tactileHallucinations: { present: boolean; frequency: SymptomFrequency; duration: SymptomDuration; distressLevel: SymptomSeverity };
  delusions: {
    present: boolean;
    frequency: SymptomFrequency;
    duration: SymptomDuration;
    types: ('paranoid' | 'grandiose' | 'religious' | 'somatic' | 'mixed')[];
  };
  // Phase 3: Schizotypal & Delusional spectrum signals
  eccentricBehavior?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  magicalThinking?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  ideasOfReference?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  suspiciousness?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  constrictedAffect?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  paranoidIdeation?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
}

export interface OCDData {
  obsessions: {
    present: boolean; severity: SymptomSeverity; frequency: SymptomFrequency; duration: SymptomDuration;
    types: ('contamination' | 'harm' | 'religious' | 'sexual' | 'other')[];
  };
  compulsions: {
    present: boolean; severity: SymptomSeverity; frequency: SymptomFrequency; duration: SymptomDuration;
    types: ('washing' | 'checking' | 'counting' | 'repeating' | 'ordering' | 'other')[];
  };
}

export interface SpeechData {
  rate: 'very_slow' | 'slow' | 'normal' | 'fast' | 'pressured' | '';
  volume: 'quiet' | 'normal' | 'loud' | '';
  organization: 'logical' | 'circumstantial' | 'tangential' | 'disorganized' | '';
  coherence: 'coherent' | 'mildly_disorganized' | 'severely_disorganized' | '';
}

export interface ThoughtProcessData {
  thoughtBlocking: { present: boolean; frequency: SymptomFrequency };
  flightOfIdeas: { present: boolean; severity: SymptomSeverity };
  racingThoughts: { present: boolean; severity: SymptomSeverity };
  disorganizedThinking: { present: boolean; severity: SymptomSeverity };
}

export interface CognitionData {
  memory: 'normal' | 'mild' | 'moderate' | 'severe' | '';
  attention: 'normal' | 'reduced' | 'severely_reduced' | '';
  concentration: 'normal' | 'reduced' | 'severely_reduced' | '';
  orientation: {
    time: 'oriented' | 'disoriented' | '';
    place: 'oriented' | 'disoriented' | '';
    person: 'oriented' | 'disoriented' | '';
  };
}

export interface BehaviorData {
  eyeContact: 'normal' | 'reduced' | 'avoidant' | '';
  hygiene: 'good' | 'fair' | 'poor' | '';
  activityLevel: 'reduced' | 'normal' | 'increased' | '';
  cooperation: 'cooperative' | 'partially' | 'uncooperative' | '';
  aggressiveBehavior: { present: boolean; severity: SymptomSeverity; frequency: SymptomFrequency };
  socialWithdrawal: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration };
  impulseControl?: {
    pyromania: { present: boolean; severity: SymptomSeverity; frequency: SymptomFrequency };
    kleptomania: { present: boolean; severity: SymptomSeverity; frequency: SymptomFrequency };
  };
}

export interface RiskAssessmentData {
  suicidalThoughts: 'none' | 'passive' | 'active' | '';
  suicidePlan: boolean;
  suicideMeans: boolean;
  previousAttempts: boolean;
  suicideRiskLevel: 'low' | 'moderate' | 'high' | 'immediate' | '';
  selfHarm: boolean;
  violenceRisk: 'low' | 'moderate' | 'high' | '';
}

// ─── Diagnosis Definition ──────────────────────────────────────────────
export interface DiagnosisDefinition {
  code: string;
  name: string;
  description: string;
  required: string[];
  requiredGroups?: string[][];
  supporting: string[];
  exclusions: string[];
  contradictory: string[];
  softExclusions?: string[];
  minRequired: number;
  minSupporting: number;
  minDurationDays: number;
  durationLabel: string;
  minSeverity: SymptomSeverity;
  severityLabel: string;
  differential: string[];
  dsm5Code?: string;
  dsm5Name?: string;
  specifiers?: string[];
}

export interface SubstanceUseData {
  tobacco: { status: 'never' | 'former' | 'current' | ''; frequency: string; duration: string };
  alcohol: { status: 'never' | 'occasional' | 'weekly' | 'daily' | ''; frequency: string; duration: string };
  cannabis: { status: 'never' | 'past' | 'current' | ''; frequency: string; duration: string };
  cocaine: { status: 'never' | 'past' | 'current' | ''; frequency: string; duration: string };
  opioids: { status: 'never' | 'past' | 'current' | ''; frequency: string; duration: string };
  other: { text: string; frequency: string; duration: string };
  gaming: {
    hoursPerDay: '<1' | '1-3' | '3-5' | '5-8' | '8+' | '';
    lossOfControl: boolean;
    schoolWorkImpact: boolean;
    relationshipImpact: boolean;
    duration: string;
  };
  gambling: {
    status: 'never' | 'occasional' | 'frequent' | 'problematic' | '';
    lossOfControl: boolean;
    financialProblems: boolean;
    relationshipProblems: boolean;
    duration: string;
  };
}

export interface FunctionalData {
  school: 'not_applicable' | 'no_impairment' | 'mild' | 'moderate' | 'severe' | 'unable' | '';
  work: 'not_applicable' | 'no_impairment' | 'mild' | 'moderate' | 'severe' | 'unable' | '';
  family: 'normal' | 'mild' | 'moderate' | 'severe' | '';
  social: 'normal' | 'reduced' | 'severely_reduced' | 'nearly_absent' | '';
  dailyLiving: 'independent' | 'mild_assistance' | 'significant_assistance' | 'dependent' | '';
}

export interface TraumaEntry {
  present: boolean;
  ageAtOccurrence: string;
  duration: string;
  notes: string;
}

export interface TraumaData {
  physicalAbuse: TraumaEntry;
  emotionalAbuse: TraumaEntry;
  sexualAbuse: TraumaEntry;
  bullying: TraumaEntry;
  neglect: TraumaEntry;
  domesticViolence: TraumaEntry;
  majorLifeTrauma: TraumaEntry;
  affectDysregulation?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  negativeSelfConcept?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  interpersonalDifficulties?: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
}

export interface DissociativeData {
  identityDisruption: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  dissociativeAmnesia: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  depersonalizationDerealization: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
}

export interface FamilyHistoryData {
  father: string[];
  mother: string[];
  brothers: string[];
  sisters: string[];
  grandparents: string[];
  other: string[];
}

export interface ClinicalNotesData {
  generalImpression: string;
  importantObservations: string;
  diagnosticHypotheses: string;
  additionalInformation: string;
}

// ─── Assessment ─────────────────────────────────────────────────
export type RiskLevel = 'none' | 'low' | 'moderate' | 'high' | 'critical';
export type AssessmentStatus = 'draft' | 'completed' | 'reviewed';
export type DiagnosticConfidence = 'Very Unlikely' | 'Possible' | 'Probable' | 'Strong Match' | 'Very Strong Match';

export interface DiagnosticBreakdown {
  requiredScore: number;
  supportingScore: number;
  durationScore: number;
  severityScore: number;
  frequencyScore: number;
  functionalScore: number;
  penaltyScore: number;
  missingRequired: string[];
  missingSupporting: string[];
  penaltiesApplied: string[];
}

export interface DiagnosticResult {
  code: string;
  name: string;
  score: number; // Final %
  rawScore: number; // Pre-cap score if applicable
  confidence: DiagnosticConfidence;
  eligibleForConfirmation: boolean;
  breakdown: DiagnosticBreakdown;
  warning?: string;
  
  matchedRequired: string[];
  matchedSupporting: string[];
  missingRequired: string[];
  missingSupporting: string[];
  contradictory: string[];
  description: string;
  differential: string[];
  durationMet: boolean;
  durationNote: string;
  severityMet: boolean;
  severityNote: string;
  symptomContributions: { symptom: string; contribution: number; reason: string }[];
  cappedByDuration: boolean;
  cappedByFunctional: boolean;
  
  // DSM-5 crosswalk
  dsm5Code?: string;
  dsm5Name?: string;
  specifiers?: string[];
}

export interface ConfirmedDiagnosis {
  code: string; name: string; score: number;
  confirmedAt: string; confirmedBy: string; notes?: string;
}

export interface Assessment {
  _id: string;
  patient: Patient | string;
  psychiatrist: string;
  sessionDate: string;
  sessionNumber: number;
  
  // Section 5
  chiefComplaint: ChiefComplaintData;
  // Section 6-17
  mood: MoodData;
  anxiety: AnxietyData;
  sleep: SleepData;
  appetite: AppetiteData;
  psychotic: PsychoticData;
  ocd: OCDData;
  speech: SpeechData;
  thoughtProcess: ThoughtProcessData;
  cognition: CognitionData;
  behavior: BehaviorData;
  risk: RiskAssessmentData;
  substanceUse: SubstanceUseData;
  // Section 18
  functional: FunctionalData;
  // Section 19
  trauma: TraumaData;
  // Section 20
  familyHistory: FamilyHistoryData;
  // Section 21
  clinicalNotes: ClinicalNotesData;
  // Extra Domains
  neurodevelopmental: NeurodevelopmentalData;
  dissociative?: DissociativeData;

  diagnosticResults: DiagnosticResult[];
  confirmedDiagnosis?: ConfirmedDiagnosis;
  medications: string;
  followUpRecommendations: string;
  followUpDate?: string;
  
  riskLevel: RiskLevel;
  status: AssessmentStatus;
  createdAt: string;
  updatedAt: string;
}

// ─── ICD-11 Full Knowledge Base ──────────────────────────────────
export interface ICD11KnowledgeEntry {
  icdCode: string;
  disorderName: string;
  category: string;
  description: string;
  essentialFeatures: string[];
  boundaryWithNormality: string;
  diagnosticRequirements: {
    required: string[];
    supporting: string[];
    exclusions: string[];
    minRequired: number;
    minSupporting: number;
    minDurationDays: number;
    durationLabel: string;
    minSeverity: SymptomSeverity;
    severityLabel: string;
  };
  differentialDiagnoses: { code: string; name: string; distinction: string }[];
  associatedFeatures: string[];
  severitySpecifiers: any[];
  courseSpecifiers: string[];
  developmentalPresentation: string;
  culturalConsiderations: string;
  genderRelatedFeatures: string;
  ageRelatedFeatures: string;
  functionalImpact: string;
  clinicalNotes: string;
  relatedDisorders: string[];
  references: string[];
}

// ─── Progress ───────────────────────────────────────────────────
export interface ProgressSession {
  id: string; date: string; sessionNumber: number;
  riskLevel: RiskLevel; confirmedDiagnosis?: ConfirmedDiagnosis;
  diagnosticResults?: DiagnosticResult[];
}

export interface SymptomChange {
  symptom: string;
  status: 'improved' | 'worsened' | 'new' | 'resolved' | 'unchanged';
  previousSeverity: SymptomSeverity;
  currentSeverity: SymptomSeverity;
}

export interface DiagnosisTrend {
  code: string; name: string;
  previousScore: number; currentScore: number; change: number;
}

export interface ProgressData {
  sessions: ProgressSession[];
  symptomTrends: Record<string, number[]>;
  symptomChanges?: SymptomChange[];
  diagnosisTrends?: DiagnosisTrend[];
}

// ─── i18n ───────────────────────────────────────────────────────
export type Lang = 'en' | 'fr' | 'ar';

export interface Translations {
  appName: string; appTagline: string;
  login: string; logout: string; username: string; password: string;
  nav: { dashboard?: string; assessment: string; history: string; diagnostics: string; reports: string; settings: string; patients: string; progress: string; icd11: string; library: string };
  patient: {
    title: string; id: string; name: string; dob: string; gender: string; male: string; female: string; other: string;
    chiefComplaint: string; referral: string; newPatient: string; search: string;
    maritalStatus?: string; livingArrangement?: string; medicalHistory?: string; employmentIssues?: string;
  };
  assessment: {
    title: string; save: string; present: string; absent: string; severity: string;
    duration: string; frequency: string; notes: string; categories: Record<string, string>;
    newSession: string; draft: string; completed: string; reviewed: string;
    selectDuration: string; selectFrequency: string; notesPlaceholder: string;
    symptomsPresent: string; highRiskAlert: string; highRiskMsg: string;
    noPatient: string; noPatientMsg: string; goToPatients: string;
  };
  severity: { absent: string; mild: string; moderate: string; severe: string; verySevere: string };
  duration: Record<string, string>;
  frequency: Record<string, string>;
  diag: {
    title: string; matched: string; missing: string; contradictory: string; confidence: string;
    differential: string; confirm: string; confirmed: string; runEngine: string; score: string;
    possible: string; noMatch: string; exclusionNote: string; durationReq: string;
    severityReq: string; viewDetails: string; compareCriteria: string; allDiagnoses: string;
    dsm5: string; dsm5Code: string; dsm5Name: string; specifiers: string;
    icd11section: string; dsm5section: string; analysisTab: string; crosswalkTab: string;
    icd11Results: string; dsm5Results: string; icd11subtitle: string; dsm5subtitle: string;
    noIcd11: string; noDsm5: string; topMatch: string; durationCapped: string;
    symContrib: string; keyDiff: string; changeDiag: string;
    runEngineFirst: string; recordedSymptoms: string;
  };
  history: { title: string; noHistory: string; viewAssessment: string; session: string };
  reports: { title: string; generate: string; medications: string; followUp: string; diagnosis: string; findings: string; followUpDate: string; clinicalNotes: string };
  progress: { title: string; symptomEvolution: string; noData: string; sessions: string; improved: string; worsened: string; newSymptom: string; resolved: string; diagnosisTrends: string };
  settings: {
    title: string; profile: string; language: string; theme: string; save: string;
    firstName: string; lastName: string; email: string; username2: string; role: string;
    sysInfo: string; profileSaved: string; profileFailed: string;
  };
  risk: { none: string; low: string; moderate: string; high: string; critical: string };
  common: { save: string; cancel: string; delete: string; edit: string; loading: string; error: string; success: string; confirm: string; back: string; next: string; close: string; search: string; new: string; unsaved: string };
}

// ─── Phase 2: Neurodevelopmental ───────────────────────────────────────
export interface NeurodevelopmentalData {
  // Autism Spectrum Disorder (6A02)
  socialReciprocityDeficits: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  restrictedRepetitiveBehaviors: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  sensoryAtypicalities: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  
  // Intellectual Developmental Disorder (6A00)
  intellectualDeficits: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  adaptiveFunctioningDeficits: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  
  // Tic Disorders (8A05.x)
  motorTics: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
  vocalTics: { present: boolean; severity: SymptomSeverity; duration: SymptomDuration; frequency: SymptomFrequency; notes: string };
}
