import { DiagnosisDefinition } from '../../types';

export const SOMATOFORM_DIAGNOSES: DiagnosisDefinition[] = [
  {
    code: '6C20', name: 'Bodily Distress Disorder',
    dsm5Code: '300.82', dsm5Name: 'Somatic Symptom Disorder',
    description: 'Multiple distressing physical symptoms with excessive attention/thoughts/feelings/behaviours related to the symptoms. Symptoms may be medically unexplained or represent normal bodily sensations with disproportionate psychosocial response.',
    required: ['somatic'],
    supporting: ['excessiveWorry', 'depressedMood', 'fear', 'difficultyFallingAsleep', 'socialWithdrawal', 'activityReduced', 'concentrationReduced'],
    exclusions: ['delusions', 'auditoryHallucinations'],
    contradictory: [],
    minRequired: 1, minSupporting: 2, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C21', '6C22', '6B00', '6A70'],
    specifiers: ['Mild', 'Moderate', 'Severe', 'With predominant pain'],
  },
  {
    code: '6C21', name: 'Illness Anxiety Disorder (Hypochondriasis)',
    dsm5Code: '300.7', dsm5Name: 'Illness Anxiety Disorder',
    description: 'Preoccupation with having or acquiring a serious illness. Somatic symptoms are not present or only mild. High level of anxiety about health. Excessive health-related behaviours (e.g., checking) or maladaptive avoidance.',
    required: ['healthAnxiety'],
    supporting: ['excessiveWorry', 'fear', 'concentrationReduced', 'socialWithdrawal', 'compulsions'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C20', '6B72', '6B00'],
    specifiers: ['Care-seeking type', 'Care-avoidant type'],
  },
  {
    code: '6C22', name: 'Conversion Disorder (Functional Neurological Symptom Disorder)',
    dsm5Code: '300.11', dsm5Name: 'Conversion Disorder (Functional Neurological Symptom Disorder)',
    description: 'Symptoms of altered voluntary motor or sensory function. Positive evidence that symptoms are incompatible with recognised neurological or medical disease. The disorder causes significant distress or disability.',
    required: ['functionalNeurologicalSymptom'],
    supporting: ['depressedMood', 'excessiveWorry', 'dissociation', 'socialWithdrawal'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 1, durationLabel: 'Variable; often acute',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C20', '6B41', '6B66'],
    specifiers: ['With weakness or paralysis', 'With abnormal movement', 'With swallowing symptoms', 'With speech symptom', 'With attacks or seizures', 'With anaesthesia or sensory loss', 'With mixed symptoms'],
  },
  {
    code: '6C23', name: 'Body Integrity Dysphoria',
    dsm5Code: 'N/A', dsm5Name: 'Other Specified Somatic Symptom and Related Disorder',
    description: 'Intense desire to become disabled in a specific way (e.g., to be amputated or paralysed), sometimes associated with a sense that the unaffected limb does not belong to the body.',
    required: ['bodyIntegrityDysphoria'],
    supporting: ['depressedMood', 'excessiveWorry', 'socialWithdrawal'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C20', '6B73', '6D30'],
  },
  {
    code: '6B20', name: 'Factitious Disorder Imposed on Self',
    dsm5Code: '300.19', dsm5Name: 'Factitious Disorder Imposed on Self',
    description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, in the absence of obvious external rewards.',
    required: ['facticiousSymptoms'],
    supporting: ['depressedMood', 'socialWithdrawal', 'dissociation'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent pattern',
    minSeverity: 2, severityLabel: 'Moderate',
    differential: ['6C20', '6C21', 'malingering'],
    specifiers: ['Single episode', 'Recurrent episodes'],
  },
  {
    code: '6B21', name: 'Factitious Disorder Imposed on Another',
    dsm5Code: '300.19', dsm5Name: 'Factitious Disorder Imposed on Another (Munchausen Syndrome by Proxy)',
    description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, in another person who is under the individual\'s care.',
    required: ['facticiousSymptoms'],
    supporting: ['aggressiveBehavior', 'lackOfEmpathy'],
    exclusions: [],
    contradictory: [],
    minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent pattern',
    minSeverity: 3, severityLabel: 'Severe',
    differential: ['6B20', '6C20'],
  },
  {
  code: '6C00',
  name: 'Bodily distress disorder',
  dsm5Code: '300.82',
  dsm5Name: 'Somatic Symptom Disorder',
  description: 'Multiple distressing physical symptoms with excessive attention/thoughts/feelings/behaviours related to the symptoms.',
  required: [
    'somatic'
  ],
  supporting: [
    'excessiveWorry',
    'depressedMood',
    'fear',
    'difficultyFallingAsleep',
    'socialWithdrawal',
    'activityReduced',
    'concentrationReduced'
  ],
  exclusions: [
    'delusions',
    'auditoryHallucinations'
  ],
  contradictory: [],
  minRequired: 1,
  minSupporting: 2,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [
    '6C21',
    '6C22',
    '6B00',
    '6A70'
  ],
  specifiers: [
    'Mild',
    'Moderate',
    'Severe',
    'With predominant pain'
  ]
},
  {
  code: '6C01',
  name: 'Body integrity dysphoria',
  dsm5Code: 'N/A',
  dsm5Name: 'Other Specified Somatic Symptom and Related Disorder',
  description: 'Intense desire to become disabled in a specific way.',
  required: [
    'bodyIntegrityDysphoria'
  ],
  supporting: [
    'depressedMood',
    'excessiveWorry',
    'socialWithdrawal'
  ],
  exclusions: [],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 180,
  durationLabel: '≥6 months',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [
    '6C20',
    '6B73',
    '6D30'
  ],
  specifiers: []
},
  {
  code: '6C0Z',
  name: 'Bodily distress disorder, unspecified',
  dsm5Code: '300.82',
  dsm5Name: 'Unspecified Somatic Symptom and Related Disorder',
  description: 'Distressing somatic symptoms that do not meet full criteria for any specific bodily distress disorder.',
  required: [
    'somatic'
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
  code: '6D30',
  name: 'Factitious disorder imposed on self',
  dsm5Code: '300.19',
  dsm5Name: 'Factitious Disorder Imposed on Self',
  description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, associated with identified deception.',
  required: [
    'facticiousSymptoms'
  ],
  supporting: [],
  exclusions: [
    'malingering'
  ],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 0,
  durationLabel: 'Variable',
  minSeverity: 2,
  severityLabel: 'Moderate',
  differential: [
    '6C20'
  ],
  specifiers: [
    'Single episode',
    'Recurrent episodes'
  ]
},
  {
  code: '6D31',
  name: 'Factitious disorder imposed on another',
  dsm5Code: '300.19',
  dsm5Name: 'Factitious Disorder Imposed on Another',
  description: 'Falsification of signs or symptoms in another person.',
  required: [
    'facticiousSymptomsInAnother'
  ],
  supporting: [],
  exclusions: [
    'malingering'
  ],
  contradictory: [],
  minRequired: 1,
  minSupporting: 0,
  minDurationDays: 0,
  durationLabel: 'Variable',
  minSeverity: 3,
  severityLabel: 'Severe',
  differential: [],
  specifiers: [
    'Single episode',
    'Recurrent episodes'
  ]
},
  {
  code: '6D3Z',
  name: 'Factitious disorders, unspecified',
  dsm5Code: '300.19',
  dsm5Name: 'Factitious Disorder, Unspecified',
  description: 'Factitious disorder not meeting full criteria.',
  required: [
    'facticiousSymptoms'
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
