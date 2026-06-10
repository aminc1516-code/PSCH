import fs from 'fs';

const BATCH_8_ICD11 = {
  '6D51': {
    disorderName: 'Paraphilic disorder involving solitary behaviour or consenting individuals',
    category: 'Paraphilic disorders',
    description: 'Paraphilic disorder involving solitary behaviour or consenting individuals that causes marked distress or involves significant risk of injury or death.',
    essentialFeatures: ['Atypical sexual arousal pattern', 'Involves solitary behaviour or consenting adults', 'Causes marked distress or significant risk of harm'],
    boundaryWithNormality: 'Consensual atypical interests without distress or significant harm are not a disorder.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D51.0': {
    disorderName: 'Fetishistic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving the use of non-living objects (e.g., shoes, undergarments) or a highly specific focus on non-genital body parts.',
    essentialFeatures: ['Arousal from non-living objects or non-genital body parts', 'Causes marked distress or impairment'],
    boundaryWithNormality: 'Use of fetishes that does not cause distress or impairment is not a disorder.',
    diagnosticRequirements: {
      required: ['Arousal from fetish object/body part', 'Marked distress or impairment'],
      supporting: [],
      exclusions: [],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: '≥6 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in adolescence.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Almost exclusively in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Distress, relationship issues.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D51.1': {
    disorderName: 'Fetishistic transvestic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving cross-dressing.',
    essentialFeatures: ['Arousal from cross-dressing', 'Causes marked distress or impairment'],
    boundaryWithNormality: 'Cross-dressing for gender expression without sexual arousal/distress is not this disorder (see Gender Incongruence).',
    diagnosticRequirements: {
      required: ['Arousal from cross-dressing', 'Marked distress or impairment'],
      supporting: [],
      exclusions: ['Gender incongruence'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: '≥6 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in childhood or adolescence.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Almost exclusively in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Distress, shame.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D51.2': {
    disorderName: 'Other paraphilic disorder involving consenting individuals',
    category: 'Paraphilic disorders',
    description: 'Another specified paraphilic disorder involving solitary behaviour or consenting adults that causes distress or risk of harm.',
    essentialFeatures: ['Atypical arousal pattern', 'Distress or risk of harm'],
    boundaryWithNormality: 'Requires distress or harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D5Y': {
    disorderName: 'Other specified paraphilic disorder',
    category: 'Paraphilic disorders',
    description: 'Symptoms of a paraphilic disorder that cause marked distress or impairment, but do not meet the full criteria for a specific paraphilic disorder.',
    essentialFeatures: ['Atypical arousal pattern causing distress/impairment'],
    boundaryWithNormality: 'Requires distress or impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D5Z': {
    disorderName: 'Paraphilic disorder, unspecified',
    category: 'Paraphilic disorders',
    description: 'Symptoms of a paraphilic disorder are present but insufficient information is available.',
    essentialFeatures: ['Atypical arousal pattern causing distress/impairment'],
    boundaryWithNormality: 'Requires distress or impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D70': {
    disorderName: 'Enuresis',
    category: 'Elimination disorders',
    description: 'Repeated voiding of urine into clothes or bed, whether involuntary or intentional, occurring at an age when continence is expected.',
    essentialFeatures: ['Repeated voiding of urine into inappropriate places', 'Chronological age is at least 5 years (or equivalent developmental level)'],
    boundaryWithNormality: 'Bedwetting is common in early childhood; diagnosis requires developmental age of at least 5 years and specific frequency.',
    diagnosticRequirements: {
      required: ['Repeated enuresis', 'Age ≥ 5'],
      supporting: [],
      exclusions: ['Due to a medical condition (e.g., UTI, diabetes)', 'Due to a substance'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 90,
      durationLabel: '≥2 times/week for 3 months, or clinically significant distress',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [], associatedFeatures: ['Delayed toilet training', 'Psychosocial stress'], severitySpecifiers: ['Nocturnal only', 'Diurnal only', 'Nocturnal and diurnal'], courseSpecifiers: [], developmentalPresentation: 'Typically diagnosed in childhood.', culturalConsiderations: 'Toilet training expectations vary.', genderRelatedFeatures: 'Nocturnal more common in males.', ageRelatedFeatures: 'Often resolves by adolescence.', functionalImpact: 'Social stigma, distress.', clinicalNotes: 'Rule out medical causes first.', relatedDisorders: ['6D71'], references: ['ICD-11 MMS']
  },
  '6D71': {
    disorderName: 'Encopresis',
    category: 'Elimination disorders',
    description: 'Repeated passage of faeces into inappropriate places (e.g., clothing, floor), whether involuntary or intentional, occurring at an age when bowel control is expected.',
    essentialFeatures: ['Repeated passage of faeces into inappropriate places', 'Chronological age is at least 4 years (or equivalent developmental level)'],
    boundaryWithNormality: 'Diagnosis requires developmental age of at least 4 years.',
    diagnosticRequirements: {
      required: ['Repeated encopresis', 'Age ≥ 4'],
      supporting: ['Constipation with overflow incontinence'],
      exclusions: ['Due to a medical condition (other than constipation)', 'Due to a substance'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 90,
      durationLabel: '≥1 event/month for 3 months',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [], associatedFeatures: ['Constipation', 'Oppositional behaviour', 'Painful defecation'], severitySpecifiers: ['With constipation and overflow incontinence', 'Without constipation and overflow incontinence'], courseSpecifiers: [], developmentalPresentation: 'Typically diagnosed in childhood.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Social stigma, distress.', clinicalNotes: 'Most cases involve constipation and require medical/behavioural management combined.', relatedDisorders: ['6D70'], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_PARAPHILIC_BATCH8 = [
  {
    code: '6D51', name: 'Paraphilic disorder involving solitary behaviour or consenting individuals',
    dsm5Code: 'N/A', dsm5Name: 'Other Paraphilic Disorder',
    description: 'Paraphilic disorder involving solitary behaviour or consenting individuals that causes marked distress.',
    required: ['atypicalArousal', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D51.0', name: 'Fetishistic disorder',
    dsm5Code: '302.81', dsm5Name: 'Fetishistic Disorder',
    description: 'Arousal involving the use of non-living objects or a highly specific focus on non-genital body parts.',
    required: ['atypicalArousal', 'fetishFocus', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 3, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D51.1', name: 'Fetishistic transvestic disorder',
    dsm5Code: '302.3', dsm5Name: 'Transvestic Disorder',
    description: 'Arousal involving cross-dressing.',
    required: ['atypicalArousal', 'crossDressingFocus', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 3, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D51.2', name: 'Other paraphilic disorder involving consenting individuals',
    dsm5Code: '302.89', dsm5Name: 'Other Specified Paraphilic Disorder',
    description: 'Other specified paraphilic disorder involving consenting individuals.',
    required: ['atypicalArousal', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D5Y', name: 'Other specified paraphilic disorder',
    dsm5Code: '302.89', dsm5Name: 'Other Specified Paraphilic Disorder',
    description: 'Other specified paraphilic disorder causing distress or impairment.',
    required: ['atypicalArousal', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D5Z', name: 'Paraphilic disorder, unspecified',
    dsm5Code: '302.9', dsm5Name: 'Unspecified Paraphilic Disorder',
    description: 'Unspecified paraphilic disorder causing distress or impairment.',
    required: ['atypicalArousal', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  }
];

const DIAGNOSES_ELIMINATION = [
  {
    code: '6D70', name: 'Enuresis',
    dsm5Code: '307.6', dsm5Name: 'Enuresis',
    description: 'Repeated voiding of urine into clothes or bed.',
    required: ['repeatedVoiding', 'ageAppropriate'], supporting: [],
    exclusions: ['medicalCondition'], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 90, durationLabel: '≥2 times/week for 3 months', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: ['Nocturnal only', 'Diurnal only', 'Nocturnal and diurnal']
  },
  {
    code: '6D71', name: 'Encopresis',
    dsm5Code: '307.7', dsm5Name: 'Encopresis',
    description: 'Repeated passage of faeces into inappropriate places.',
    required: ['repeatedPassageOfFaeces', 'ageAppropriate'], supporting: ['constipation'],
    exclusions: ['medicalCondition'], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 90, durationLabel: '≥1 event/month for 3 months', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: ['With constipation', 'Without constipation']
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_8_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 8');
}

function updateParaphilic() {
  const file = 'src/data/diagnoses/paraphilic.ts';
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const entries = DIAGNOSES_PARAPHILIC_BATCH8.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
    content = content.replace('];', `,\n${entries}\n];`);
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated paraphilic.ts for Batch 8');
  }
}

function updateElimination() {
  const file = 'src/data/diagnoses/elimination.ts';
  const entries = DIAGNOSES_ELIMINATION.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  const content = `import { DiagnosisDefinition } from '../../types';\n\nexport const ELIMINATION_DIAGNOSES: DiagnosisDefinition[] = [\n${entries}\n];\n`;
  fs.writeFileSync(file, content, 'utf8');
  console.log('Created elimination.ts for Batch 8');
  
  const indexFile = 'src/data/diagnoses/index.ts';
  if (fs.existsSync(indexFile)) {
    let indexContent = fs.readFileSync(indexFile, 'utf8');
    if (!indexContent.includes('ELIMINATION_DIAGNOSES')) {
      indexContent = indexContent.replace(/import \{.*\} from '.*';/g, (match) => {
        return match + "\nimport { ELIMINATION_DIAGNOSES } from './elimination';";
      });
      indexContent = indexContent.replace('];', '  ...ELIMINATION_DIAGNOSES,\n];');
      fs.writeFileSync(indexFile, indexContent, 'utf8');
    }
  }
}

updateIcd11Knowledge();
updateParaphilic();
updateElimination();
