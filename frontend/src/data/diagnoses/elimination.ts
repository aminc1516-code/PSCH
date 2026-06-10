import { DiagnosisDefinition } from '../../types';

export const ELIMINATION_DIAGNOSES: DiagnosisDefinition[] = [
  {
  code: '6D70',
  name: 'Enuresis',
  dsm5Code: '307.6',
  dsm5Name: 'Enuresis',
  description: 'Repeated voiding of urine into clothes or bed.',
  required: [
    'repeatedVoiding',
    'ageAppropriate'
  ],
  supporting: [],
  exclusions: [
    'medicalCondition'
  ],
  contradictory: [],
  minRequired: 2,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: '≥2 times/week for 3 months',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: [
    'Nocturnal only',
    'Diurnal only',
    'Nocturnal and diurnal'
  ]
},
  {
  code: '6D71',
  name: 'Encopresis',
  dsm5Code: '307.7',
  dsm5Name: 'Encopresis',
  description: 'Repeated passage of faeces into inappropriate places.',
  required: [
    'repeatedPassageOfFaeces',
    'ageAppropriate'
  ],
  supporting: [
    'constipation'
  ],
  exclusions: [
    'medicalCondition'
  ],
  contradictory: [],
  minRequired: 2,
  minSupporting: 0,
  minDurationDays: 90,
  durationLabel: '≥1 event/month for 3 months',
  minSeverity: 1,
  severityLabel: 'Mild',
  differential: [],
  specifiers: [
    'With constipation',
    'Without constipation'
  ]
}
];
