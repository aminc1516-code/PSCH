import { DiagnosisDefinition } from '../../types';

export const IMPULSE_DISRUPTIVE_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6C70', name: 'Intermittent Explosive Disorder',
    dsm5Code: '312.34', dsm5Name: 'Intermittent Explosive Disorder',
    description: 'Recurrent behavioural outbursts representing failure to control aggressive impulses, grossly out of proportion to the provocation. ≥3 months.',
    required: ['aggressiveBehavior', 'irritability'],
    supporting: [
      'moodSwings', 'restlessness', 'concentrationReduced', 'depressedMood',
      'excessiveGuilt', 'socialWithdrawal'
    ],
    exclusions: ['delusions', 'auditoryHallucinations'],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 90, durationLabel: '≥3 months',
    minSeverity: 3, severityLabel: 'Severe',
    differential: ['6D10', '6A80', '6A8Y'],
    specifiers: [],
  },
  {
    code: '6C71', name: 'Oppositional Defiant Disorder',
    dsm5Code: '313.81', dsm5Name: 'Oppositional Defiant Disorder',
    description: 'A pattern of angry/irritable mood, argumentative/defiant behaviour, and vindictiveness lasting ≥6 months. At least 4 symptoms from these categories.',
    required: ['irritability', 'aggressiveBehavior'],
    supporting: [
      'moodSwings', 'socialWithdrawal', 'concentrationReduced',
      'restlessness', 'depressedMood'
    ],
    exclusions: ['delusions', 'auditoryHallucinations'],
    contradictory: [],
    minRequired: 2, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C70', '6A8Y', '6A60'],
    specifiers: ['Mild', 'Moderate', 'Severe'],
  },
  {
    code: '6C72', name: 'Conduct Disorder',
    dsm5Code: '312.xx', dsm5Name: 'Conduct Disorder',
    description: 'Repetitive and persistent pattern of behaviour in which the basic rights of others or major age-appropriate societal norms are violated. ≥12 months with ≥1 criterion in the past 6 months.',
    required: ['aggressiveBehavior'],
    supporting: [
      'irritability', 'socialWithdrawal', 'moodSwings', 'concentrationReduced',
      'restlessness', 'selfHarm', 'activityIncreased'
    ],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: '≥12 months pattern',
    minSeverity: 3, severityLabel: 'Severe',
    differential: ['6C71', '6D10', '6A80'],
    specifiers: ['Childhood-onset type', 'Adolescent-onset type', 'With limited prosocial emotions'],
  },
  {
    code: '6C73', name: 'Pyromania',
    dsm5Code: '312.33', dsm5Name: 'Pyromania',
    description: 'Deliberate and purposeful fire setting on more than one occasion. Tension or affective arousal before the act, fascination with fire and its contexts.',
    required: ['compulsions'],
    supporting: [
      'aggressiveBehavior', 'restlessness', 'irritability', 'moodSwings'
    ],
    exclusions: ['delusions', 'intellectualDeficits'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: 'Recurrent episodes',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C72', '6C70', '6B20'],
    specifiers: [],
  },
  {
    code: '6C74', name: 'Kleptomania',
    dsm5Code: '312.32', dsm5Name: 'Kleptomania',
    description: 'Recurrent failure to resist impulses to steal objects not needed for personal use or monetary value. Increasing tension before and pleasure/relief at the time of committing the theft.',
    required: ['compulsions'],
    supporting: [
      'excessiveGuilt', 'depressedMood', 'excessiveWorry', 'socialWithdrawal'
    ],
    exclusions: ['delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: 'Recurrent episodes',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C72', '6B20', '6D10'],
    specifiers: [],
  },
  {
  code: '6C70.0',
  name: 'Pyromania',
  dsm5Code: '312.33',
  dsm5Name: 'Pyromania',
  description: 'Multiple acts of, or attempts at, setting fire to property without apparent motive.',
  required: [
    'fireSetting'
  ],
  supporting: [
    'preoccupationWithFire',
    'tensionBeforeAct'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 1,
  minDurationDays: 0,
  durationLabel: 'Multiple episodes',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6C70.1',
  name: 'Kleptomania',
  dsm5Code: '312.32',
  dsm5Name: 'Kleptomania',
  description: 'Recurrent failure to resist impulses to steal objects that are not needed.',
  required: [
    'stealing'
  ],
  supporting: [
    'tensionBeforeAct',
    'guiltAfterAct'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 1,
  minDurationDays: 0,
  durationLabel: 'Recurrent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6C70.2',
  name: 'Compulsive sexual behaviour disorder',
  dsm5Code: 'N/A',
  dsm5Name: 'Compulsive sexual behaviour disorder',
  description: 'Persistent pattern of failure to control intense, repetitive sexual impulses or urges.',
  required: [
    'compulsiveSexualBehavior'
  ],
  supporting: [
    'neglectOfOtherActivities',
    'distressAboutBehavior'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 1,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6C7Y',
  name: 'Other specified impulse control disorder',
  dsm5Code: '312.89',
  dsm5Name: 'Other Specified Disruptive, Impulse-Control, and Conduct Disorder',
  description: 'Symptoms of an impulse control disorder that cause distress but do not meet full criteria.',
  required: [
    'impulseControlProblem'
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
  code: '6C7Z',
  name: 'Impulse control disorder, unspecified',
  dsm5Code: '312.9',
  dsm5Name: 'Unspecified Disruptive, Impulse-Control, and Conduct Disorder',
  description: 'Symptoms of an impulse control disorder that cause distress but do not meet full criteria, reason unspecified.',
  required: [
    'impulseControlProblem'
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
}
];
