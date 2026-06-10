import fs from 'fs';

const BATCH_3_ICD11 = {
  '6C25': {
    disorderName: 'Cocaine-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of cocaine, including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Cocaine use causing significant impairment, distress, dependence, or intoxication/withdrawal'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category for cocaine disorders.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C26': {
    disorderName: 'Stimulant-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of stimulants (e.g., amphetamine, methamphetamine), including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Stimulant use causing significant impairment, distress, dependence, or intoxication/withdrawal'],
    boundaryWithNormality: 'Use of prescribed stimulants for ADHD exactly as directed is not a disorder.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C27': {
    disorderName: 'Caffeine-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of caffeine, primarily intoxication and withdrawal. Note: Caffeine dependence is not recognized as a disorder in ICD-11.',
    essentialFeatures: ['Caffeine use causing clinically significant intoxication or withdrawal syndromes'],
    boundaryWithNormality: 'Regular caffeine use without significant distress or withdrawal impairment is normative.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C28': {
    disorderName: 'Hallucinogen-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of hallucinogens (e.g., LSD, psilocybin).',
    essentialFeatures: ['Hallucinogen use causing significant impairment, distress, or intoxication'],
    boundaryWithNormality: 'Culturally sanctioned use in specific contexts may not qualify if no impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C29': {
    disorderName: 'Nicotine-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of nicotine, primarily dependence and withdrawal.',
    essentialFeatures: ['Nicotine use causing dependence or withdrawal'],
    boundaryWithNormality: 'Infrequent use without dependence or withdrawal may not meet criteria.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C2A': {
    disorderName: 'Volatile inhalant-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of volatile inhalants (e.g., glue, solvents).',
    essentialFeatures: ['Inhalant use causing significant impairment, distress, dependence, or intoxication'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'High risk of brain damage or sudden death.', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C2B': {
    disorderName: 'MDMA-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of MDMA (ecstasy) or related drugs.',
    essentialFeatures: ['MDMA use causing significant impairment, distress, or intoxication'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C2C': {
    disorderName: 'Dissociative drug-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of dissociative drugs (e.g., PCP, ketamine).',
    essentialFeatures: ['Dissociative drug use causing significant impairment, distress, or intoxication'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C2D': {
    disorderName: 'Multiple specified substances',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of multiple specified psychoactive substances, where no single substance dominates the clinical presentation.',
    essentialFeatures: ['Use of multiple substances causing significant impairment'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C2E': {
    disorderName: 'Other specified psychoactive substance',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'Disorders resulting from the use of other specified psychoactive substances not classified elsewhere.',
    essentialFeatures: ['Use of a specified substance causing significant impairment'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_SUBSTANCE_BATCH3 = [
  {
    code: '6C25', name: 'Cocaine-related disorder',
    dsm5Code: '304.20', dsm5Name: 'Stimulant Use Disorder (Cocaine)',
    description: 'Disorders resulting from the use of cocaine.',
    required: ['cocaineCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C26', name: 'Stimulant-related disorder',
    dsm5Code: '304.40', dsm5Name: 'Stimulant Use Disorder',
    description: 'Disorders resulting from the use of stimulants.',
    required: ['stimulantsCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C27', name: 'Caffeine-related disorder',
    dsm5Code: 'N/A', dsm5Name: 'Caffeine-Related Disorders',
    description: 'Disorders resulting from the use of caffeine.',
    required: ['caffeineCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C28', name: 'Hallucinogen-related disorder',
    dsm5Code: '304.50', dsm5Name: 'Hallucinogen Use Disorder',
    description: 'Disorders resulting from the use of hallucinogens.',
    required: ['hallucinogensCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C29', name: 'Nicotine-related disorder',
    dsm5Code: '305.1', dsm5Name: 'Tobacco Use Disorder',
    description: 'Disorders resulting from the use of nicotine.',
    required: ['tobaccoCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C2A', name: 'Volatile inhalant-related disorder',
    dsm5Code: '304.60', dsm5Name: 'Inhalant Use Disorder',
    description: 'Disorders resulting from the use of volatile inhalants.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C2B', name: 'MDMA-related disorder',
    dsm5Code: '304.40', dsm5Name: 'Other Hallucinogen Use Disorder',
    description: 'Disorders resulting from the use of MDMA.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C2C', name: 'Dissociative drug-related disorder',
    dsm5Code: '304.90', dsm5Name: 'Other Hallucinogen Use Disorder (Phencyclidine)',
    description: 'Disorders resulting from the use of dissociative drugs.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C2D', name: 'Multiple specified substances',
    dsm5Code: '304.90', dsm5Name: 'Other (or Unknown) Substance Use Disorder',
    description: 'Disorders resulting from the use of multiple specified psychoactive substances.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C2E', name: 'Other specified psychoactive substance',
    dsm5Code: '304.90', dsm5Name: 'Other (or Unknown) Substance Use Disorder',
    description: 'Disorders resulting from the use of other specified psychoactive substances.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_3_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2)
      .replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 3');
}

function updateSubstance() {
  const file = 'src/data/diagnoses/substance.ts';
  let content = fs.readFileSync(file, 'utf8');
  
  const entries = DIAGNOSES_SUBSTANCE_BATCH3.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  
  content = content.replace('];', `,\n${entries}\n];`);
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated substance.ts for Batch 3');
}

updateIcd11Knowledge();
updateSubstance();
