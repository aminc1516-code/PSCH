import { expect, test, describe } from 'vitest';
import { runDiagnosticEngine, AssessmentPayload } from './diagnosticEngine';

// Minimal empty payload — all fields are optional in AssessmentPayload
const getEmptyPayload = (): AssessmentPayload => ({
  mood: {
    depressedMood:  { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    anhedonia:      { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    irritability:   { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    moodSwings:     { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    euphoria:       { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    hopelessness:   { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    excessiveGuilt: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
  },
  anxiety: {
    excessiveWorry: { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    restlessness:   { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    fear:           { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    muscleTension:  { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    socialAnxiety:  { present: false, severity: 0, duration: '', frequency: '', notes: '' },
    panicAttacks:   { present: false, frequency: '', firstAttackDate: '', lastAttackDate: '' },
  },
  sleep: {
    duration: '',
    quality: '',
    problems: {
      difficultyFallingAsleep: { present: false, frequency: '', duration: '' },
      frequentAwakening:       { present: false, frequency: '', duration: '' },
      earlyAwakening:          { present: false, frequency: '', duration: '' },
      nightmares:              { present: false, frequency: '', duration: '' },
      restlessSleep:           { present: false, frequency: '', duration: '' },
      excessiveSleeping:       { present: false, frequency: '', duration: '' },
      daytimeSleepiness:       { present: false, frequency: '', duration: '' },
    },
  },
  appetite: {
    appetite:     '',
    weightChange: '',
    behaviors: {
      overeating:        { present: false, frequency: '', duration: '' },
      bingeEating:       { present: false, frequency: '', duration: '' },
      restrictiveEating: { present: false, frequency: '', duration: '' },
      foodAvoidance:     { present: false, frequency: '', duration: '' },
    },
  },
  psychotic: {
    auditoryHallucinations: { present: false, frequency: '', duration: '', distressLevel: 0 },
    visualHallucinations:   { present: false, frequency: '', duration: '', distressLevel: 0 },
    tactileHallucinations:  { present: false, frequency: '', duration: '', distressLevel: 0 },
    delusions:              { present: false, frequency: '', duration: '', types: [] },
  },
  ocd: {
    obsessions:  { present: false, severity: 0, frequency: '', duration: '', types: [] },
    compulsions: { present: false, severity: 0, frequency: '', duration: '', types: [] },
  },
  speech: { rate: '', volume: '', organization: '', coherence: '' },
  thoughtProcess: {
    thoughtBlocking:     { present: false, frequency: '' },
    flightOfIdeas:       { present: false, severity: 0 },
    racingThoughts:      { present: false, severity: 0 },
    disorganizedThinking:{ present: false, severity: 0 },
  },
  cognition: {
    memory: '',
    attention: '',
    concentration: '',
    orientation: { time: '', place: '', person: '' },
  },
  behavior: {
    eyeContact:         '',
    hygiene:            '',
    activityLevel:      '',
    cooperation:        '',
    aggressiveBehavior: { present: false, severity: 0, frequency: '' },
    socialWithdrawal:   { present: false, severity: 0, duration: '' },
  },
  risk: {
    suicidalThoughts:  '',
    suicidePlan:       false,
    suicideMeans:      false,
    previousAttempts:  false,
    suicideRiskLevel:  '',
    selfHarm:          false,
    violenceRisk:      '',
  },
  substanceUse: {
    tobacco:  { status: '', frequency: '', duration: '' },
    alcohol:  { status: '', frequency: '', duration: '' },
    cannabis: { status: '', frequency: '', duration: '' },
    cocaine:  { status: '', frequency: '', duration: '' },
    opioids:  { status: '', frequency: '', duration: '' },
    other:    { text: '', frequency: '', duration: '' },
    gaming:   { hoursPerDay: '', lossOfControl: false, schoolWorkImpact: false, relationshipImpact: false, duration: '' },
    gambling: { status: '', lossOfControl: false, financialProblems: false, relationshipProblems: false, duration: '' },
  },
  functional: {
    school:      '',
    work:        '',
    family:      '',
    social:      '',
    dailyLiving: '',
  },
  trauma: {
    physicalAbuse:    { present: false },
    emotionalAbuse:   { present: false },
    sexualAbuse:      { present: false },
    domesticViolence: { present: false },
    majorLifeTrauma:  { present: false },
  },
});

describe('Diagnostic Engine Refactor Validation', () => {
  test('Gate 1: Missing required criteria results in 0% score', () => {
    const payload = getEmptyPayload();
    // Only supporting symptoms, no required (depressedMood / anhedonia)
    payload.mood!.hopelessness   = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.excessiveGuilt = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.sleep!.problems!.difficultyFallingAsleep = { present: true, frequency: 'daily', duration: '2_4_weeks' };

    const results = runDiagnosticEngine(payload);
    const mdd = results.find(r => r.code === '6A70');
    if (mdd) {
      expect(mdd.score).toBe(0);
      expect(mdd.eligibleForConfirmation).toBe(false);
      expect(mdd.breakdown.penaltiesApplied).toContainEqual(
        expect.stringContaining('Missing minimum required criteria')
      );
    }
  });

  test('Gate 2: Duration insufficient caps score at 40%', () => {
    const payload = getEmptyPayload();
    // MDD requires ≥2 weeks; provide only 1–7 days
    payload.mood!.depressedMood  = { present: true, severity: 3, duration: '1_7_days', frequency: 'daily', notes: '' };
    payload.mood!.anhedonia      = { present: true, severity: 3, duration: '1_7_days', frequency: 'daily', notes: '' };
    payload.mood!.excessiveGuilt = { present: true, severity: 3, duration: '1_7_days', frequency: 'daily', notes: '' };
    payload.mood!.hopelessness   = { present: true, severity: 3, duration: '1_7_days', frequency: 'daily', notes: '' };
    payload.sleep!.problems!.difficultyFallingAsleep = { present: true, frequency: 'daily', duration: '1_7_days' };

    const results = runDiagnosticEngine(payload);
    const mdd = results.find(r => r.code === '6A70');
    expect(mdd).toBeDefined();
    if (mdd) {
      expect(mdd.score).toBeLessThanOrEqual(40);
      expect(mdd.eligibleForConfirmation).toBe(false);
      expect(mdd.cappedByDuration).toBe(true);
    }
  });

  test('Full Match: score > 80% and eligible for confirmation', () => {
    const payload = getEmptyPayload();
    payload.mood!.depressedMood  = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.anhedonia      = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.excessiveGuilt = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.hopelessness   = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.sleep!.problems!.difficultyFallingAsleep = { present: true, frequency: 'daily', duration: '2_4_weeks' };
    payload.functional!.work   = 'unable';
    payload.functional!.social = 'severely_reduced';

    const results = runDiagnosticEngine(payload);
    const mdd = results.find(r => r.code === '6A70');
    expect(mdd).toBeDefined();
    if (mdd) {
      expect(mdd.score).toBeGreaterThan(80);
      expect(mdd.eligibleForConfirmation).toBe(true);
    }
  });

  test('Exclusion criteria disqualifies diagnosis (score = 0)', () => {
    const payload = getEmptyPayload();
    payload.mood!.depressedMood  = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.anhedonia      = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.excessiveGuilt = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.hopelessness   = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.sleep!.problems!.difficultyFallingAsleep = { present: true, frequency: 'daily', duration: '2_4_weeks' };
    // flightOfIdeas is a hard exclusion for MDD (6A70)
    payload.thoughtProcess!.flightOfIdeas = { present: true, severity: 4 };

    const results = runDiagnosticEngine(payload);
    const mdd = results.find(r => r.code === '6A70');
    if (mdd) {
      expect(mdd.score).toBe(0);
      expect(mdd.eligibleForConfirmation).toBe(false);
    }
  });

  test('Required Criteria Base + Bonus Scoring (Option B)', () => {
    // 1. Bare Minimum Match
    const payloadMin = getEmptyPayload();
    // MDD minRequired is 1 (either depressedMood or anhedonia)
    payloadMin.mood!.depressedMood = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    
    const resultsMin = runDiagnosticEngine(payloadMin);
    const mddMin = resultsMin.find(r => r.code === '6A70');
    // Base required score = 40. Severity = 10 (if sev ratio=1). Duration = 10. Total around 60.
    expect(mddMin!.score).toBeGreaterThanOrEqual(40);
    expect(mddMin!.score).toBeLessThan(70); 

    // 2. Extra Required Match (Bonus)
    const payloadExtra = getEmptyPayload();
    // Having BOTH depressed mood and anhedonia should trigger the +10 bonus
    payloadExtra.mood!.depressedMood = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payloadExtra.mood!.anhedonia = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };

    const resultsExtra = runDiagnosticEngine(payloadExtra);
    const mddExtra = resultsExtra.find(r => r.code === '6A70');
    
    // The extra required symptom should make the score strictly higher
    expect(mddExtra!.score).toBeGreaterThan(mddMin!.score);
    // Should be exactly 10 points higher based on required score alone
    expect(mddExtra!.breakdown.requiredScore).toBe(mddMin!.breakdown.requiredScore + 10);
  });

  test('Tiered Exclusion: substance-induced warning is appended to mood/anxiety matches', () => {
    const payload = getEmptyPayload();
    // 1. Depressed mood symptoms
    payload.mood!.depressedMood  = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.anhedonia      = { present: true, severity: 4, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.excessiveGuilt = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.mood!.hopelessness   = { present: true, severity: 3, duration: '2_4_weeks', frequency: 'daily', notes: '' };
    payload.sleep!.problems!.difficultyFallingAsleep = { present: true, frequency: 'daily', duration: '2_4_weeks' };

    // 2. Severe alcohol use (which will trigger Alcohol dependence 6C20.0 with high score)
    payload.substanceUse!.alcohol = { status: 'daily', frequency: 'daily', duration: 'more_than_1_year' };
    payload.behavior!.socialWithdrawal = { present: true, severity: 2, duration: 'more_than_1_year' };
    payload.functional!.work = 'unable';

    const results = runDiagnosticEngine(payload);

    // Alcohol dependence should match with high score
    const alcoholMatch = results.find(r => r.code === '6C20.0' || r.code === '6C90');
    expect(alcoholMatch).toBeDefined();
    expect(alcoholMatch!.score).toBeGreaterThanOrEqual(50);

    // Major Depressive Disorder (6A70) should have the warning string
    const mdd = results.find(r => r.code === '6A70');
    expect(mdd).toBeDefined();
    expect(mdd!.warning).toBeDefined();
    expect(mdd!.warning).toContain('Criteria met for substance use/dependence');
    expect(mdd!.warning).toContain(alcoholMatch!.name);
  });
});
