import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  User, Lang, Assessment, Patient, DiagnosticResult, ConfirmedDiagnosis,
  ChiefComplaintData, MoodData, AnxietyData, SleepData, AppetiteData,
  PsychoticData, OCDData, SpeechData, ThoughtProcessData, CognitionData,
  BehaviorData, RiskAssessmentData, SubstanceUseData, FunctionalData,
  TraumaData, FamilyHistoryData, ClinicalNotesData, SymptomData,
  NeurodevelopmentalData, DissociativeData,
} from '../types';

// ─── Auth Store ──────────────────────────────────────────────────
interface AuthStore {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, accessToken: string, refreshToken: string) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      setAuth: (user, accessToken, refreshToken) =>
        set({ user, accessToken, refreshToken, isAuthenticated: true }),
      clearAuth: () =>
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false }),
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    { name: 'psychcds-auth' }
  )
);

// ─── UI / Language Store ─────────────────────────────────────────
interface UIStore {
  lang: Lang;
  sidebarOpen: boolean;
  activeTab: string;
  setLang: (lang: Lang) => void;
  setSidebarOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      lang: 'en',
      sidebarOpen: true,
      activeTab: 'patients',
      setLang: (lang) => set({ lang }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setActiveTab: (tab) => set({ activeTab: tab }),
    }),
    { name: 'psychcds-ui' }
  )
);

// ─── Default Data Factories ──────────────────────────────────────

const defaultSymptom = (): SymptomData => ({
  present: false, severity: 0, duration: '', frequency: '', notes: '',
});

const defaultMood = (): MoodData => ({
  depressedMood: defaultSymptom(),
  anhedonia: defaultSymptom(),
  irritability: defaultSymptom(),
  moodSwings: defaultSymptom(),
  euphoria: defaultSymptom(),
  hopelessness: defaultSymptom(),
  excessiveGuilt: defaultSymptom(),
});

const defaultAnxiety = (): AnxietyData => ({
  excessiveWorry: defaultSymptom(),
  restlessness: defaultSymptom(),
  fear: defaultSymptom(),
  muscleTension: defaultSymptom(),
  socialAnxiety: defaultSymptom(),
  panicAttacks: { present: false, frequency: '', firstAttackDate: '', lastAttackDate: '' },
});

const defaultSleep = (): SleepData => ({
  duration: '',
  problems: {
    difficultyFallingAsleep: { present: false, frequency: '', duration: '' },
    frequentAwakening: { present: false, frequency: '', duration: '' },
    earlyAwakening: { present: false, frequency: '', duration: '' },
    nightmares: { present: false, frequency: '', duration: '' },
    restlessSleep: { present: false, frequency: '', duration: '' },
    excessiveSleeping: { present: false, frequency: '', duration: '' },
    daytimeSleepiness: { present: false, frequency: '', duration: '' },
  },
  quality: '',
});

const defaultAppetite = (): AppetiteData => ({
  appetite: '',
  weightChange: '',
  behaviors: {
    overeating: { present: false, frequency: '', duration: '' },
    bingeEating: { present: false, frequency: '', duration: '' },
    restrictiveEating: { present: false, frequency: '', duration: '' },
    foodAvoidance: { present: false, frequency: '', duration: '' },
    pica: { present: false, frequency: '', duration: '' },
    compensatoryBehaviors: { present: false, frequency: '', duration: '' },
  },
});

const defaultPsychotic = (): PsychoticData => ({
  auditoryHallucinations: { present: false, frequency: '', duration: '', distressLevel: 0 },
  visualHallucinations: { present: false, frequency: '', duration: '', distressLevel: 0 },
  tactileHallucinations: { present: false, frequency: '', duration: '', distressLevel: 0 },
  delusions: { present: false, frequency: '', duration: '', types: [] },
});

const defaultOCD = (): OCDData => ({
  obsessions: { present: false, severity: 0, frequency: '', duration: '', types: [] },
  compulsions: { present: false, severity: 0, frequency: '', duration: '', types: [] },
});

const defaultSpeech = (): SpeechData => ({
  rate: '', volume: '', organization: '', coherence: '',
});

const defaultThoughtProcess = (): ThoughtProcessData => ({
  thoughtBlocking: { present: false, frequency: '' },
  flightOfIdeas: { present: false, severity: 0 },
  racingThoughts: { present: false, severity: 0 },
  disorganizedThinking: { present: false, severity: 0 },
});

const defaultCognition = (): CognitionData => ({
  memory: '', attention: '', concentration: '',
  orientation: { time: '', place: '', person: '' },
});

const defaultBehavior = (): BehaviorData => ({
  eyeContact: '', hygiene: '', activityLevel: '', cooperation: '',
  aggressiveBehavior: { present: false, severity: 0, frequency: '' },
  socialWithdrawal: { present: false, severity: 0, duration: '' },
  impulseControl: {
    pyromania: { present: false, severity: 0, frequency: '' },
    kleptomania: { present: false, severity: 0, frequency: '' },
  },
});

const defaultRisk = (): RiskAssessmentData => ({
  suicidalThoughts: '',
  suicidePlan: false,
  suicideMeans: false,
  previousAttempts: false,
  suicideRiskLevel: '',
  selfHarm: false,
  violenceRisk: '',
});

const defaultSubstanceUse = (): SubstanceUseData => ({
  tobacco: { status: '', frequency: '', duration: '' },
  alcohol: { status: '', frequency: '', duration: '' },
  cannabis: { status: '', frequency: '', duration: '' },
  cocaine: { status: '', frequency: '', duration: '' },
  opioids: { status: '', frequency: '', duration: '' },
  other: { text: '', frequency: '', duration: '' },
  gaming: { hoursPerDay: '', lossOfControl: false, schoolWorkImpact: false, relationshipImpact: false, duration: '' },
  gambling: { status: '', lossOfControl: false, financialProblems: false, relationshipProblems: false, duration: '' },
});

const defaultFunctional = (): FunctionalData => ({
  school: '', work: '', family: '', social: '', dailyLiving: '',
});

const defaultTraumaEntry = () => ({
  present: false, ageAtOccurrence: '', duration: '', notes: '',
});

const defaultTrauma = (): TraumaData => ({
  physicalAbuse: defaultTraumaEntry(),
  emotionalAbuse: defaultTraumaEntry(),
  sexualAbuse: defaultTraumaEntry(),
  bullying: defaultTraumaEntry(),
  neglect: defaultTraumaEntry(),
  domesticViolence: defaultTraumaEntry(),
  majorLifeTrauma: defaultTraumaEntry(),
  affectDysregulation: defaultSymptom(),
  negativeSelfConcept: defaultSymptom(),
  interpersonalDifficulties: defaultSymptom(),
});

const defaultFamilyHistory = (): FamilyHistoryData => ({
  father: [], mother: [], brothers: [], sisters: [], grandparents: [], other: [],
});

const defaultClinicalNotes = (): ClinicalNotesData => ({
  generalImpression: '',
  importantObservations: '',
  diagnosticHypotheses: '',
  additionalInformation: '',
});

const defaultNeurodevelopmental = (): NeurodevelopmentalData => ({
  socialReciprocityDeficits: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  restrictedRepetitiveBehaviors: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  sensoryAtypicalities: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  intellectualDeficits: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  adaptiveFunctioningDeficits: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  motorTics: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  vocalTics: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
});

const defaultDissociative = (): DissociativeData => ({
  identityDisruption: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  dissociativeAmnesia: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  depersonalizationDerealization: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
});

// ─── Assessment Session Store ────────────────────────────────────
interface AssessmentStore {
  currentPatient: Patient | null;
  currentAssessment: Assessment | null;
  isDirty: boolean;
  engineRan: boolean;

  // Form sections
  chiefComplaint: ChiefComplaintData;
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
  functional: FunctionalData;
  trauma: TraumaData;
  familyHistory: FamilyHistoryData;
  clinicalNotes: ClinicalNotesData;
  neurodevelopmental: NeurodevelopmentalData;
  dissociative: DissociativeData;

  // Results
  diagnosticResults: DiagnosticResult[];
  confirmedDiagnosis: ConfirmedDiagnosis | null;
  medications: string;
  followUp: string;
  followUpDate: string;

  // Actions
  setCurrentPatient: (patient: Patient | null) => void;
  setCurrentAssessment: (assessment: Assessment | null) => void;
  setChiefComplaint: (data: Partial<ChiefComplaintData>) => void;
  setMood: (data: Partial<MoodData>) => void;
  updateMoodSymptom: (key: keyof MoodData, data: Partial<SymptomData>) => void;
  setAnxiety: (data: Partial<AnxietyData>) => void;
  updateAnxietySymptom: (key: keyof Omit<AnxietyData,'panicAttacks'>, data: Partial<SymptomData>) => void;
  updatePanicAttacks: (data: Partial<AnxietyData['panicAttacks']>) => void;
  setSleep: (data: Partial<SleepData>) => void;
  updateSleepProblem: (key: keyof SleepData['problems'], data: Partial<{present:boolean;frequency:string;duration:string}>) => void;
  setAppetite: (data: Partial<AppetiteData>) => void;
  updateEatingBehavior: (key: keyof AppetiteData['behaviors'], data: Partial<{present:boolean;frequency:string;duration:string}>) => void;
  setPsychotic: (data: Partial<PsychoticData>) => void;
  setOCD: (data: Partial<OCDData>) => void;
  setSpeech: (data: Partial<SpeechData>) => void;
  setThoughtProcess: (data: Partial<ThoughtProcessData>) => void;
  setCognition: (data: Partial<CognitionData>) => void;
  setBehavior: (data: Partial<BehaviorData>) => void;
  setRisk: (data: Partial<RiskAssessmentData>) => void;
  setSubstanceUse: (data: Partial<SubstanceUseData>) => void;
  setFunctional: (data: Partial<FunctionalData>) => void;
  setTrauma: (data: Partial<TraumaData>) => void;
  setFamilyHistory: (data: Partial<FamilyHistoryData>) => void;
  setClinicalNotesData: (data: Partial<ClinicalNotesData>) => void;
  setNeurodevelopmental: (data: Partial<NeurodevelopmentalData>) => void;
  updateNeurodevelopmentalSymptom: (key: keyof NeurodevelopmentalData, data: Partial<SymptomData>) => void;
  setDissociative: (data: Partial<DissociativeData>) => void;
  updateDissociativeSymptom: (key: keyof DissociativeData, data: Partial<SymptomData>) => void;
  setDiagnosticResults: (results: DiagnosticResult[]) => void;
  setConfirmedDiagnosis: (diag: ConfirmedDiagnosis | null) => void;
  setMedications: (v: string) => void;
  setFollowUp: (v: string) => void;
  setFollowUpDate: (v: string) => void;
  setEngineRan: (v: boolean) => void;
  resetSession: () => void;
  loadFromAssessment: (assessment: Assessment) => void;
  getAssessmentPayload: () => Omit<Assessment, '_id'|'patient'|'psychiatrist'|'sessionDate'|'sessionNumber'|'createdAt'|'updatedAt'|'riskLevel'|'status'>;
}

const defaultState = {
  currentPatient: null,
  currentAssessment: null,
  isDirty: false,
  engineRan: false,
  chiefComplaint: { complaints: [], notes: '' },
  mood: defaultMood(),
  anxiety: defaultAnxiety(),
  sleep: defaultSleep(),
  appetite: defaultAppetite(),
  psychotic: defaultPsychotic(),
  ocd: defaultOCD(),
  speech: defaultSpeech(),
  thoughtProcess: defaultThoughtProcess(),
  cognition: defaultCognition(),
  behavior: defaultBehavior(),
  risk: defaultRisk(),
  substanceUse: defaultSubstanceUse(),
  functional: defaultFunctional(),
  trauma: defaultTrauma(),
  familyHistory: defaultFamilyHistory(),
  clinicalNotes: defaultClinicalNotes(),
  neurodevelopmental: defaultNeurodevelopmental(),
  dissociative: defaultDissociative(),
  diagnosticResults: [],
  confirmedDiagnosis: null,
  medications: '',
  followUp: '',
  followUpDate: '',
};

export const useAssessmentStore = create<AssessmentStore>()((set, get) => ({
  ...defaultState,

  setCurrentPatient: (patient) => set({ currentPatient: patient }),
  setCurrentAssessment: (assessment) => set({ currentAssessment: assessment }),

  setChiefComplaint: (data) =>
    set((s) => ({ chiefComplaint: { ...s.chiefComplaint, ...data }, isDirty: true })),

  setMood: (data) =>
    set((s) => ({ mood: { ...s.mood, ...data }, isDirty: true })),

  updateMoodSymptom: (key, data) =>
    set((s) => ({
      mood: { ...s.mood, [key]: { ...s.mood[key], ...data } },
      isDirty: true,
    })),

  setAnxiety: (data) =>
    set((s) => ({ anxiety: { ...s.anxiety, ...data }, isDirty: true })),

  updateAnxietySymptom: (key, data) =>
    set((s) => ({
      anxiety: { ...s.anxiety, [key]: { ...(s.anxiety[key] as SymptomData), ...data } },
      isDirty: true,
    })),

  updatePanicAttacks: (data) =>
    set((s) => ({
      anxiety: { ...s.anxiety, panicAttacks: { ...s.anxiety.panicAttacks, ...data } },
      isDirty: true,
    })),

  setSleep: (data) =>
    set((s) => ({ sleep: { ...s.sleep, ...data }, isDirty: true })),

  updateSleepProblem: (key, data) =>
    set((s) => ({
      sleep: { ...s.sleep, problems: { ...s.sleep.problems, [key]: { ...s.sleep.problems[key], ...data } } },
      isDirty: true,
    })),

  setAppetite: (data) =>
    set((s) => ({ appetite: { ...s.appetite, ...data }, isDirty: true })),

  updateEatingBehavior: (key, data) =>
    set((s) => ({
      appetite: { ...s.appetite, behaviors: { ...s.appetite.behaviors, [key]: { ...s.appetite.behaviors[key], ...data } } },
      isDirty: true,
    })),

  setPsychotic: (data) =>
    set((s) => ({ psychotic: { ...s.psychotic, ...data }, isDirty: true })),

  setOCD: (data) =>
    set((s) => ({ ocd: { ...s.ocd, ...data }, isDirty: true })),

  setSpeech: (data) =>
    set((s) => ({ speech: { ...s.speech, ...data }, isDirty: true })),

  setThoughtProcess: (data) =>
    set((s) => ({ thoughtProcess: { ...s.thoughtProcess, ...data }, isDirty: true })),

  setCognition: (data) =>
    set((s) => ({ cognition: { ...s.cognition, ...data }, isDirty: true })),

  setBehavior: (data) =>
    set((s) => ({ behavior: { ...s.behavior, ...data }, isDirty: true })),

  setRisk: (data) =>
    set((s) => ({ risk: { ...s.risk, ...data }, isDirty: true })),

  setSubstanceUse: (data) =>
    set((s) => ({ substanceUse: { ...s.substanceUse, ...data }, isDirty: true })),

  setFunctional: (data) =>
    set((s) => ({ functional: { ...s.functional, ...data }, isDirty: true })),

  setTrauma: (data) =>
    set((s) => ({ trauma: { ...s.trauma, ...data }, isDirty: true })),

  setFamilyHistory: (data) =>
    set((s) => ({ familyHistory: { ...s.familyHistory, ...data }, isDirty: true })),

  setClinicalNotesData: (data) =>
    set((state) => ({ clinicalNotes: { ...state.clinicalNotes, ...data }, isDirty: true })),

  setNeurodevelopmental: (data) =>
    set((state) => ({ neurodevelopmental: { ...state.neurodevelopmental, ...data }, isDirty: true })),

  updateNeurodevelopmentalSymptom: (key, data) =>
    set((state) => ({
      neurodevelopmental: {
        ...state.neurodevelopmental,
        [key]: { ...(state.neurodevelopmental[key] as any), ...data },
      },
      isDirty: true,
    })),

  setDissociative: (data) =>
    set((state) => ({ dissociative: { ...state.dissociative, ...data }, isDirty: true })),

  updateDissociativeSymptom: (key, data) =>
    set((state) => ({
      dissociative: {
        ...state.dissociative,
        [key]: { ...(state.dissociative[key] as any), ...data },
      },
      isDirty: true,
    })),

  setDiagnosticResults: (results) => set({ diagnosticResults: results, isDirty: true }),
  setConfirmedDiagnosis: (diag) => set({ confirmedDiagnosis: diag }),
  setMedications: (v) => set({ medications: v, isDirty: true }),
  setFollowUp: (v) => set({ followUp: v, isDirty: true }),
  setFollowUpDate: (v) => set({ followUpDate: v, isDirty: true }),
  setEngineRan: (v) => set({ engineRan: v }),

  resetSession: () => set({ ...defaultState }),

  loadFromAssessment: (assessment) =>
    set({
      currentAssessment: assessment,
      chiefComplaint: assessment.chiefComplaint || { complaints: [], notes: '' },
      mood: assessment.mood || defaultMood(),
      anxiety: assessment.anxiety || defaultAnxiety(),
      sleep: assessment.sleep || defaultSleep(),
      appetite: assessment.appetite || defaultAppetite(),
      psychotic: assessment.psychotic || defaultPsychotic(),
      ocd: assessment.ocd || defaultOCD(),
      speech: assessment.speech || defaultSpeech(),
      thoughtProcess: assessment.thoughtProcess || defaultThoughtProcess(),
      cognition: assessment.cognition || defaultCognition(),
      behavior: assessment.behavior || defaultBehavior(),
      risk: assessment.risk || defaultRisk(),
      substanceUse: assessment.substanceUse || defaultSubstanceUse(),
      functional: assessment.functional || defaultFunctional(),
      trauma: assessment.trauma || defaultTrauma(),
      familyHistory: assessment.familyHistory || defaultFamilyHistory(),
      clinicalNotes: assessment.clinicalNotes || defaultClinicalNotes(),
      neurodevelopmental: assessment.neurodevelopmental || defaultNeurodevelopmental(),
      dissociative: assessment.dissociative || defaultDissociative(),
      diagnosticResults: assessment.diagnosticResults || [],
      confirmedDiagnosis: assessment.confirmedDiagnosis || null,
      medications: assessment.medications || '',
      followUp: assessment.followUpRecommendations || '',
      followUpDate: assessment.followUpDate || '',
      isDirty: false,
      engineRan: (assessment.diagnosticResults || []).length > 0,
    }),

  getAssessmentPayload: () => {
    const s = get();
    return {
      chiefComplaint: s.chiefComplaint,
      mood: s.mood,
      anxiety: s.anxiety,
      sleep: s.sleep,
      appetite: s.appetite,
      psychotic: s.psychotic,
      ocd: s.ocd,
      speech: s.speech,
      thoughtProcess: s.thoughtProcess,
      cognition: s.cognition,
      behavior: get().behavior,
      risk: get().risk,
      substanceUse: get().substanceUse,
      functional: get().functional,
      trauma: get().trauma,
      familyHistory: get().familyHistory,
      clinicalNotes: get().clinicalNotes,
      neurodevelopmental: get().neurodevelopmental,
      dissociative: get().dissociative,
      diagnosticResults: get().diagnosticResults,
      confirmedDiagnosis: s.confirmedDiagnosis || undefined,
      medications: s.medications,
      followUpRecommendations: s.followUp,
      followUpDate: s.followUpDate || undefined,
    };
  },
}));
