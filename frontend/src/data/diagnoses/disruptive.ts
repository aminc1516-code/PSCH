import { DiagnosisDefinition } from '../../types';

export const DISRUPTIVE_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6C90.0', name: 'Oppositional Defiant Disorder',
    dsm5Code: '313.81', dsm5Name: 'Oppositional Defiant Disorder',
    description: 'A pattern of angry/irritable mood, argumentative/defiant behaviour, or vindictiveness lasting at least 6 months, exhibited during interaction with at least one individual who is not a sibling.',
    required: ['irritability', 'aggressiveBehavior'],
    supporting: ['restlessness', 'moodSwings', 'activityIncreased'],
    exclusions: ['auditoryHallucinations', 'delusions'],
    contradictory: [],
    minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C91', '6A60', '6A80', '6A70'],
    specifiers: ['Mild', 'Moderate', 'Severe'],
  },
  {
    code: '6C91.0', name: 'Conduct Disorder',
    dsm5Code: '312.89', dsm5Name: 'Conduct Disorder',
    description: 'A repetitive and persistent pattern of behaviour in which the basic rights of others or major age-appropriate societal norms or rules are violated.',
    required: ['aggressiveBehavior'],
    supporting: ['irritability', 'impulsivity', 'socialWithdrawal', 'substanceCraving'],
    exclusions: ['auditoryHallucinations', 'delusions'],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 365, durationLabel: '≥12 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C90.0', '6A60', '6A80'],
    specifiers: ['Childhood onset type', 'Adolescent onset type', 'With limited prosocial emotions'],
  },
  {
  code: '6C90',
  name: 'Oppositional defiant disorder',
  dsm5Code: '313.81',
  dsm5Name: 'Oppositional Defiant Disorder',
  description: 'A persistent pattern of markedly defiant, disobedient, provocative or spiteful behaviour.',
  required: [
    'defiantBehavior'
  ],
  supporting: [
    'irritability',
    'angryMood',
    'argumentative',
    'vindictiveness'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 2,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [
    '6C91',
    '6A60'
  ],
  specifiers: [
    'Mild',
    'Moderate',
    'Severe',
    'With chronic irritability-anger'
  ]
},
  {
  code: '6C91',
  name: 'Conduct-dissocial disorder',
  dsm5Code: '312.8',
  dsm5Name: 'Conduct Disorder',
  description: 'A repetitive and persistent pattern of behaviour in which the basic rights of others or major societal norms are violated.',
  required: [
    'conductViolations'
  ],
  supporting: [
    'aggression',
    'destructionOfProperty',
    'deceitfulness',
    'ruleViolations'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 2,
  minDurationDays: 365,
  durationLabel: 'Pattern over 12 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [
    '6C90'
  ],
  specifiers: []
},
  {
  code: '6C91.1',
  name: 'Adolescent-onset conduct disorder',
  dsm5Code: '312.82',
  dsm5Name: 'Conduct Disorder, Adolescent-Onset Type',
  description: 'Conduct disorder with onset at or after age 10 years.',
  required: [
    'conductViolations'
  ],
  supporting: [
    'aggression',
    'destructionOfProperty',
    'deceitfulness',
    'ruleViolations'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 2,
  minDurationDays: 365,
  durationLabel: 'Pattern over 12 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: [
    'Mild',
    'Moderate',
    'Severe'
  ]
},
  {
  code: '6C91.2',
  name: 'Conduct disorder, unspecified onset',
  dsm5Code: '312.89',
  dsm5Name: 'Conduct Disorder, Unspecified Onset',
  description: 'Conduct disorder where age of onset is unknown.',
  required: [
    'conductViolations'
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
  code: '6C92',
  name: 'Conduct-dissocial disorder with limited prosocial emotions',
  dsm5Code: '312.8',
  dsm5Name: 'Conduct Disorder, With limited prosocial emotions',
  description: 'Conduct disorder characterised by a persistent lack of empathy, guilt, or remorse.',
  required: [
    'conductViolations',
    'limitedProsocialEmotions'
  ],
  supporting: [
    'lackOfRemorse',
    'callousness',
    'unconcernedAboutPerformance'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 2,
  minSupporting: 2,
  minDurationDays: 365,
  durationLabel: 'Pattern over 12 months',
  minSeverity: 3,
  severityLabel: 'Severe',
  differential: [],
  specifiers: []
},
  {
  code: '6C9Y',
  name: 'Other specified disruptive behaviour disorder',
  dsm5Code: '313.89',
  dsm5Name: 'Other Specified Disruptive Behavior Disorder',
  description: 'Disruptive behaviour disorder not meeting full criteria for a specific disorder.',
  required: [
    'disruptiveBehavior'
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
  code: '6C9Z',
  name: 'Disruptive behaviour disorder, unspecified',
  dsm5Code: '313.9',
  dsm5Name: 'Unspecified Disruptive Behavior Disorder',
  description: 'Disruptive behaviour disorder not meeting full criteria, reason unspecified.',
  required: [
    'disruptiveBehavior'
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
