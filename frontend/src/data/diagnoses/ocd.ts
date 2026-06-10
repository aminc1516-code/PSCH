import { DiagnosisDefinition } from '../../types';

export const OCD_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6B24', name: 'Hoarding Disorder',
    dsm5Code: '300.3', dsm5Name: 'Hoarding Disorder',
    description: 'Persistent difficulty discarding or parting with possessions, regardless of their actual value, resulting in accumulation that congests living areas and substantially compromises their intended use.',
    required: ['obsessions', 'compulsions'],
    supporting: [
      'socialWithdrawal', 'excessiveWorry', 'concentrationReduced',
      'activityReduced', 'depressedMood'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6A70', '6B00'],
    specifiers: ['With excessive acquisition', 'With good/fair insight', 'With poor insight'],
  },
  {
    code: '6B25.0', name: 'Trichotillomania (Hair-Pulling Disorder)',
    dsm5Code: '312.39', dsm5Name: 'Trichotillomania (Hair-Pulling Disorder)',
    description: 'Recurrent pulling out of one\'s own hair, resulting in hair loss. Repeated attempts to decrease or stop. Causes clinically significant distress or impairment.',
    required: ['compulsions'],
    supporting: [
      'excessiveWorry', 'socialWithdrawal', 'depressedMood', 'restlessness', 'concentrationReduced'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥1 month of recurrent pulling',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B25.1', '6B21'],
    specifiers: [],
  },
  {
    code: '6B25.1', name: 'Excoriation (Skin-Picking) Disorder',
    dsm5Code: '698.4', dsm5Name: 'Excoriation (Skin-Picking) Disorder',
    description: 'Recurrent skin picking resulting in skin lesions. Repeated attempts to decrease or stop. Causes clinically significant distress or impairment.',
    required: ['compulsions'],
    supporting: [
      'excessiveWorry', 'socialWithdrawal', 'depressedMood', 'restlessness', 'selfHarm'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥1 month of recurrent picking',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B25.0', '6D10'],
    specifiers: [],
  },
  {
    code: '6B23', name: 'Hypochondriasis (Illness Anxiety Disorder)',
    dsm5Code: '300.7', dsm5Name: 'Illness Anxiety Disorder',
    description: 'Preoccupation with having or acquiring a serious illness despite absence of significant somatic symptoms. High health anxiety with excessive health-related behaviours. ≥6 months.',
    required: ['excessiveWorry', 'obsessions'],
    supporting: [
      'fear', 'socialWithdrawal', 'concentrationReduced', 'difficultyFallingAsleep',
      'depressedMood', 'restlessness'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6B20', '6B21', '6B00'],
    specifiers: ['Care-seeking type', 'Care-avoidant type'],
  },
  {
    code: '6B22', name: 'Olfactory Reference Disorder',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: 'Persistent preoccupation with the belief that one emits an offensive body odour or smell that is not noticeable or only slight to others, leading to distress and repetitive behaviours.',
    required: ["olfactoryPreoccupation","distressOrImpairment"],
    supporting: ["excessiveWashing","avoidanceOfSocialSituations","reassuranceSeeking"],
    exclusions: ["delusionOfParasitosisPurelyDelusional"],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 30, durationLabel: 'Persistent',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ["6B20","6B21"],
    specifiers: ["With good/poor insight"]
  },
  {
    code: '6B25', name: 'Body-Focused Repetitive Behaviour Disorder',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: 'Characterised by recurrent and compulsive body-focused behaviours (hair-pulling, skin-picking, nail-biting) causing tissue damage, despite repeated attempts to stop, and associated with significant distress or functional impairment.',
    required: ["bodyFocusedRepetitiveBehaviour","tissueDamageOrSignificantDistress"],
    supporting: ["senseOfReliefOrPleasureDuringBehaviour","failedAttemptsToStop","shame"],
    exclusions: ["betterExplainedByAnotherDisorder"],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 30, durationLabel: 'Persistent',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ["6B20","6B25.0"],
    specifiers: ["With trichotillomania (hair-pulling)","With dermatillomania (skin-picking)","With nail-biting"]
  },
  {
    code: '6B2Y', name: 'Other Specified OCD-Related Disorder',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: 'OCD-spectrum disorder with significant obsessive-compulsive features that cause distress or impairment but do not meet full criteria for any specific OCD-related disorder.',
    required: ["obsessiveOrCompulsiveFeatures"],
    supporting: ["distress","functionalImpairment"],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: 'Persistent',
    minSeverity: 1, severityLabel: 'Mild to Moderate',
    differential: ["6B20"],
    specifiers: []
  },
  {
    code: '6B2Z', name: 'OCD-Related Disorder, Unspecified',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: 'OCD-related disorder where insufficient information is available to make a specific diagnosis.',
    required: ["obsessiveOrCompulsiveFeatures"],
    supporting: [],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 14, durationLabel: 'Variable',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ["6B20"],
    specifiers: []
  }
];
