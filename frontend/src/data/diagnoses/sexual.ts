import { DiagnosisDefinition } from '../../types';

export const SEXUAL_DIAGNOSES: DiagnosisDefinition[] = [
  {
  code: '6E40',
  name: 'Premature ejaculation',
  dsm5Code: '302.75',
  dsm5Name: 'Premature (Early) Ejaculation',
  description: 'Early ejaculation causing distress.',
  required: [
    'prematureEjaculation'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: []
},
  {
  code: '6E41',
  name: 'Delayed ejaculation',
  dsm5Code: '302.74',
  dsm5Name: 'Delayed Ejaculation',
  description: 'Delayed or absent ejaculation causing distress.',
  required: [
    'delayedEjaculation'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: []
},
  {
  code: '6E42',
  name: 'Erectile dysfunction',
  dsm5Code: '302.72',
  dsm5Name: 'Erectile Disorder',
  description: 'Difficulty obtaining/maintaining erection causing distress.',
  required: [
    'erectileDysfunction'
  ],
  supporting: [],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: []
}
];
