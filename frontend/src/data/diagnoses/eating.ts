import { DiagnosisDefinition } from '../../types';

export const EATING_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6B80',
    name: 'Anorexia Nervosa',
    dsm5Code: '307.1',
    dsm5Name: 'Anorexia Nervosa',
    description: 'Restriction of energy intake relative to requirements, leading to significantly low body weight. Intense fear of gaining weight or persistent behaviour interfering with weight gain, plus disturbance in body image.',
    required: [
      'restrictiveEating',
      'fear'
    ],
    supporting: [
      'foodAvoidance',
      'weightLoss',
      'excessiveWorry',
      'socialWithdrawal',
      'activityIncreased',
      'depressedMood',
      'obsessions',
      'concentrationReduced',
      'irritability',
      'difficultyFallingAsleep'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 2,
    minSupporting: 2,
    minDurationDays: 90,
    durationLabel: '≥3 months pattern',
    minSeverity: 3,
    severityLabel: 'Severe',
    differential: [
      '6B81',
      '6B82',
      '6B83'
    ],
    specifiers: [
      'Restricting type',
      'Binge-eating/purging type',
      'With significantly low body weight'
    ]
  },
  {
    code: '6B81',
    name: 'Bulimia Nervosa',
    dsm5Code: '307.51',
    dsm5Name: 'Bulimia Nervosa',
    description: 'Recurrent episodes of binge eating (≥1/week for ≥1 month) with compensatory behaviours to prevent weight gain. Self-evaluation unduly influenced by body shape/weight.',
    required: [
      'bingeEating'
    ],
    supporting: [
      'excessiveWorry',
      'depressedMood',
      'socialWithdrawal',
      'obsessions',
      'selfHarm',
      'irritability',
      'moodSwings',
      'restrictiveEating'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 2,
    minDurationDays: 30,
    durationLabel: '≥1 episode/week for ≥1 month',
    minSeverity: 2,
    severityLabel: 'Moderate',
    differential: [
      '6B80',
      '6B82',
      '6B83'
    ],
    specifiers: [
      'In partial remission',
      'In full remission'
    ]
  },
  {
    code: '6B82',
    name: 'Binge Eating Disorder',
    dsm5Code: '307.51',
    dsm5Name: 'Binge Eating Disorder',
    description: 'Recurrent episodes of binge eating (≥1/week for ≥1 month) with marked distress. No regular compensatory behaviours.',
    required: [
      'bingeEating'
    ],
    supporting: [
      'depressedMood',
      'excessiveGuilt',
      'excessiveWorry',
      'socialWithdrawal',
      'weightGain',
      'moodSwings',
      'irritability'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 2,
    minDurationDays: 30,
    durationLabel: '≥1 episode/week for ≥1 month',
    minSeverity: 2,
    severityLabel: 'Moderate',
    differential: [
      '6B81',
      '6B80',
      '6A70'
    ],
    specifiers: [
      'Mild',
      'Moderate',
      'Severe'
    ]
  },
  {
    code: '6B83',
    name: 'Avoidant/Restrictive Food Intake Disorder (ARFID)',
    dsm5Code: '307.59',
    dsm5Name: 'Avoidant/Restrictive Food Intake Disorder',
    description: 'An eating/feeding disturbance leading to failure to meet nutritional needs. Not better explained by AN/BN.',
    required: [
      'foodAvoidance',
      'restrictiveEating'
    ],
    supporting: [
      'weightLoss',
      'socialWithdrawal',
      'sensoryAtypicalities',
      'excessiveWorry',
      'fear',
      'concentrationReduced'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 1,
    minDurationDays: 30,
    durationLabel: '≥1 month of avoidance pattern',
    minSeverity: 2,
    severityLabel: 'Moderate',
    differential: [
      '6B80',
      '6B82',
      '6A02'
    ],
    specifiers: []
  },
  {
    code: '6B84',
    name: 'Pica',
    dsm5Code: '307.52',
    dsm5Name: 'Pica',
    description: 'Persistent eating of non-nutritive, non-food substances for ≥1 month that is inappropriate to the developmental level.',
    required: [
      'compulsions'
    ],
    supporting: [
      'intellectualDeficits',
      'adaptiveFunctioningDeficits',
      'socialWithdrawal',
      'concentrationReduced'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: '≥1 month',
    minSeverity: 2,
    severityLabel: 'Moderate',
    differential: [
      '6B83',
      '6A02',
      '6A00'
    ],
    specifiers: []
  },
  {
    code: '6B85',
    name: 'Rumination-Regurgitation Disorder',
    dsm5Code: '307.53',
    dsm5Name: 'Rumination Disorder',
    description: 'Repeated regurgitation of food for ≥1 month. Food may be re-chewed, re-swallowed, or spit out.',
    required: [
      'compulsions'
    ],
    supporting: [
      'weightLoss',
      'socialWithdrawal',
      'intellectualDeficits'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: '≥1 month',
    minSeverity: 2,
    severityLabel: 'Moderate',
    differential: [
      '6B83',
      '6B80'
    ],
    specifiers: []
  },
  {
    code: '6B8Y',
    name: 'Other specified feeding or eating disorder',
    dsm5Code: '307.59',
    dsm5Name: 'Other Specified Feeding or Eating Disorder',
    description: 'Symptoms of eating disorder that cause distress but do not meet full criteria.',
    required: [
      'restrictiveEating'
    ],
    supporting: [],
    exclusions: [],
    contradictory: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: 'Variable',
    minSeverity: 1,
    severityLabel: 'Variable',
    differential: [],
    specifiers: []
  },
  {
    code: '6B8Z',
    name: 'Feeding or eating disorder, unspecified',
    dsm5Code: '307.50',
    dsm5Name: 'Unspecified Feeding or Eating Disorder',
    description: 'Symptoms of eating disorder that cause distress but do not meet full criteria, reason unspecified.',
    required: [],
    supporting: [],
    exclusions: [],
    contradictory: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: 'Variable',
    minSeverity: 1,
    severityLabel: 'Variable',
    differential: [],
    specifiers: []
  }
];
