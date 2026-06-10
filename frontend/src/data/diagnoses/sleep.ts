import { DiagnosisDefinition } from '../../types';

export const SLEEP_DIAGNOSES: DiagnosisDefinition[] = [
  {
  code: '6D80',
  name: 'Sleep-wake disorder',
  dsm5Code: 'N/A',
  dsm5Name: 'Sleep-Wake Disorders',
  description: 'Conditions characterised by difficulties initiating or maintaining sleep, or excessive sleepiness.',
  required: [
    'sleepDisturbance'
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
  code: '6D80.0',
  name: 'Insomnia disorder',
  dsm5Code: '780.52',
  dsm5Name: 'Insomnia Disorder',
  description: 'Difficulty initiating or maintaining sleep.',
  required: [
    'insomnia'
  ],
  supporting: [
    'fatigue',
    'moodDisturbance',
    'concentrationReduced'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 1,
  minDurationDays: 90,
  durationLabel: '≥3 nights/week for ≥3 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D80.1',
  name: 'Hypersomnolence disorder',
  dsm5Code: '780.54',
  dsm5Name: 'Hypersomnolence Disorder',
  description: 'Excessive daytime sleepiness.',
  required: [
    'hypersomnolence'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: '≥3 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D80.2',
  name: 'Circadian rhythm sleep-wake disorder',
  dsm5Code: '307.45',
  dsm5Name: 'Circadian Rhythm Sleep-Wake Disorders',
  description: 'Misalignment between circadian rhythm and environment.',
  required: [
    'circadianMisalignment'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: 'Persistent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D81',
  name: 'Parasomnia',
  dsm5Code: 'N/A',
  dsm5Name: 'Parasomnias',
  description: 'Abnormal events during sleep.',
  required: [
    'parasomniaEvents'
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
  code: '6D81.0',
  name: 'Nightmare disorder',
  dsm5Code: '307.47',
  dsm5Name: 'Nightmare Disorder',
  description: 'Recurrent dysphoric dreams.',
  required: [
    'nightmares'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Recurrent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D81.1',
  name: 'Sleep terror disorder',
  dsm5Code: '307.46',
  dsm5Name: 'Sleep Terror Disorder',
  description: 'Abrupt terror arousals from sleep.',
  required: [
    'sleepTerrors'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Recurrent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D81.2',
  name: 'Sleepwalking disorder',
  dsm5Code: '307.46',
  dsm5Name: 'Sleepwalking',
  description: 'Repeated episodes of sleepwalking.',
  required: [
    'sleepwalking'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Recurrent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D82',
  name: 'Sleep-related movement disorder',
  dsm5Code: 'N/A',
  dsm5Name: 'Sleep-related movement disorder',
  description: 'Movements that disturb sleep.',
  required: [
    'sleepMovements'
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
  code: '6D82.0',
  name: 'Restless legs syndrome',
  dsm5Code: '333.94',
  dsm5Name: 'Restless Legs Syndrome',
  description: 'Urge to move legs, worse at rest/evening.',
  required: [
    'urgeToMoveLegs'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: '≥3 times/week for 3 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D82.1',
  name: 'Sleep bruxism',
  dsm5Code: 'G47.63',
  dsm5Name: 'Sleep Bruxism',
  description: 'Tooth grinding during sleep.',
  required: [
    'bruxism'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Recurrent',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: []
},
  {
  code: '6D82.2',
  name: 'Periodic limb movement disorder',
  dsm5Code: 'G47.61',
  dsm5Name: 'Periodic Limb Movement Disorder',
  description: 'Periodic limb movements disturbing sleep.',
  required: [
    'periodicLimbMovements'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Recurrent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D83',
  name: 'Narcolepsy',
  dsm5Code: '347.00',
  dsm5Name: 'Narcolepsy',
  description: 'Irrepressible need to sleep.',
  required: [
    'narcolepsySymptoms'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: '≥3 months',
  minSeverity: 3,
  severityLabel: 'Severe',
  differential: [],
  specifiers: []
},
  {
  code: '6D84',
  name: 'Breathing-related sleep disorder',
  dsm5Code: 'N/A',
  dsm5Name: 'Breathing-Related Sleep Disorders',
  description: 'Sleep disruption due to breathing issues.',
  required: [
    'sleepBreathingIssues'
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
  code: '6D84.0',
  name: 'Obstructive sleep apnoea',
  dsm5Code: '327.23',
  dsm5Name: 'Obstructive Sleep Apnea Hypopnea',
  description: 'Repeated episodes of upper airway obstruction during sleep.',
  required: [
    'obstructiveApnoea'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Persistent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D84.1',
  name: 'Central sleep apnoea',
  dsm5Code: '327.21',
  dsm5Name: 'Central Sleep Apnea',
  description: 'Repeated episodes of central apnoea.',
  required: [
    'centralApnoea'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Persistent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D84.2',
  name: 'Sleep-related hypoventilation',
  dsm5Code: '327.24',
  dsm5Name: 'Sleep-Related Hypoventilation',
  description: 'Episodes of decreased respiration during sleep.',
  required: [
    'hypoventilation'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 30,
  durationLabel: 'Persistent',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [],
  specifiers: []
},
  {
  code: '6D8Y',
  name: 'Other specified sleep-wake disorder',
  dsm5Code: '780.59',
  dsm5Name: 'Other Specified Sleep-Wake Disorder',
  description: 'Other specified sleep-wake disorder.',
  required: [
    'sleepDisturbance'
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
  code: '6D8Z',
  name: 'Sleep-wake disorder, unspecified',
  dsm5Code: '780.59',
  dsm5Name: 'Unspecified Sleep-Wake Disorder',
  description: 'Unspecified sleep-wake disorder.',
  required: [
    'sleepDisturbance'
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
