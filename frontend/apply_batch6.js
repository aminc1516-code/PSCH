import fs from 'fs';

const BATCH_6_ICD11 = {
  '6D10': {
    disorderName: 'Personality disorder',
    category: 'Personality disorders and related traits',
    description: 'Characterised by problems in functioning of aspects of the self and/or interpersonal dysfunction that have persisted over an extended period of time (e.g., 2 years or more). The disturbance is manifest in patterns of cognition, emotional experience, emotional expression, and behaviour that are maladaptive.',
    essentialFeatures: ['Long-standing problems in self-functioning (e.g., identity, self-worth, self-direction)', 'Long-standing problems in interpersonal functioning (e.g., ability to develop and maintain close relationships, conflict)', 'Patterns are maladaptive and relatively inflexible'],
    boundaryWithNormality: 'Distinguished from normal personality variations by the presence of significant impairment in personal, family, social, educational, occupational or other important areas of functioning.',
    diagnosticRequirements: {
      required: ['Self dysfunction', 'Interpersonal dysfunction', 'Persistent pattern (≥2 years)', 'Significant impairment'],
      supporting: ['Rigid/inflexible responses to stress', 'Emotional dysregulation'],
      exclusions: ['Disturbance exclusively due to severe mental or neurocognitive disorder'],
      minRequired: 4,
      minSupporting: 0,
      minDurationDays: 730,
      durationLabel: '≥2 years',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety', 'Substance use', 'Self-harm'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Typically apparent by late adolescence or early adulthood, but can be diagnosed in adolescence if unusually severe.', culturalConsiderations: 'Traits must be evaluated relative to cultural norms.', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Traits often become less severe or change presentation in late adulthood.', functionalImpact: 'Variable depending on severity.', clinicalNotes: 'ICD-11 dimensional approach replaces previous categorical types (e.g., Avoidant, Dependent).', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D10.0': {
    disorderName: 'Mild personality disorder',
    category: 'Personality disorders and related traits',
    description: 'Personality disorder of mild severity, causing some distress or impairment in social, occupational, or other important areas of functioning, but the individual is generally able to maintain most roles and relationships.',
    essentialFeatures: ['Meets criteria for Personality Disorder', 'Mild severity of dysfunction'],
    boundaryWithNormality: 'Impairment is noticeable but not pervasive.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Mild to moderate.', clinicalNotes: '', relatedDisorders: ['6D10'], references: ['ICD-11 MMS']
  },
  '6D10.1': {
    disorderName: 'Moderate personality disorder',
    category: 'Personality disorders and related traits',
    description: 'Personality disorder of moderate severity, with marked problems in self and interpersonal functioning that are pervasive across multiple contexts and lead to significant impairment in multiple life areas.',
    essentialFeatures: ['Meets criteria for Personality Disorder', 'Moderate severity of dysfunction'],
    boundaryWithNormality: 'Impairment is pervasive and significant.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Significant.', clinicalNotes: '', relatedDisorders: ['6D10'], references: ['ICD-11 MMS']
  },
  '6D10.2': {
    disorderName: 'Severe personality disorder',
    category: 'Personality disorders and related traits',
    description: 'Personality disorder of severe severity, with severe problems in self and interpersonal functioning that are highly pervasive, inflexible, and lead to severe impairment across almost all life areas.',
    essentialFeatures: ['Meets criteria for Personality Disorder', 'Severe severity of dysfunction', 'Risk of harm to self or others may be present'],
    boundaryWithNormality: 'Extreme impairment, often requiring extensive support.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Pervasive and severe.', clinicalNotes: '', relatedDisorders: ['6D10'], references: ['ICD-11 MMS']
  },
  '6D10.Z': {
    disorderName: 'Personality disorder, unspecified severity',
    category: 'Personality disorders and related traits',
    description: 'Meets criteria for personality disorder, but severity is unspecified.',
    essentialFeatures: ['Meets criteria for Personality Disorder'],
    boundaryWithNormality: 'Clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: ['6D10'], references: ['ICD-11 MMS']
  },
  '6D11': {
    disorderName: 'Prominent personality traits or patterns',
    category: 'Personality disorders and related traits',
    description: 'Trait domain qualifiers that can be used to describe the specific clinical features of a personality disorder.',
    essentialFeatures: ['Trait domain specifiers for Personality Disorder'],
    boundaryWithNormality: 'Used as specifiers.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category for traits.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.0': {
    disorderName: 'Negative affectivity',
    category: 'Personality disorders and related traits',
    description: 'A tendency to experience a broad range of negative emotions with a frequency and intensity out of proportion to the situation (e.g., anxiety, anger, vulnerability, depression).',
    essentialFeatures: ['Frequent and intense negative emotions', 'Emotional lability', 'Poor emotion regulation'],
    boundaryWithNormality: 'Significantly more intense/frequent than normative.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Trait specifier.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.1': {
    disorderName: 'Detachment',
    category: 'Personality disorders and related traits',
    description: 'A tendency to maintain interpersonal distance (social detachment) and emotional distance (emotional detachment).',
    essentialFeatures: ['Social detachment (avoidance of social interactions, lack of friendships)', 'Emotional detachment (limited emotional expression, restricted affect)'],
    boundaryWithNormality: 'Distinct from introversion by the marked impairment in interpersonal functioning.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Trait specifier.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.2': {
    disorderName: 'Dissociality',
    category: 'Personality disorders and related traits',
    description: 'A disregard for the rights and feelings of others, encompassing both self-centeredness and lack of empathy.',
    essentialFeatures: ['Callousness, lack of empathy', 'Ruthlessness, manipulation, or exploitation', 'Hostility or aggression'],
    boundaryWithNormality: 'Markedly beyond normative self-interest.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Trait specifier.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.3': {
    disorderName: 'Disinhibition',
    category: 'Personality disorders and related traits',
    description: 'A tendency to act rashly based on immediate internal or external stimuli, without consideration of potential negative consequences.',
    essentialFeatures: ['Impulsivity', 'Distractibility', 'Irresponsibility', 'Recklessness'],
    boundaryWithNormality: 'Markedly beyond normative impulsivity.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Trait specifier.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.4': {
    disorderName: 'Anankastia',
    category: 'Personality disorders and related traits',
    description: 'A narrow focus on one’s rigid standard of perfection and of right and wrong, and on controlling one’s own and others’ behaviour to ensure conformity to these standards.',
    essentialFeatures: ['Perfectionism', 'Rigidity', 'Stubbornness', 'Controlling behaviour', 'Preoccupation with rules/details'],
    boundaryWithNormality: 'Markedly beyond normative conscientiousness.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Trait specifier.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D11.5': {
    disorderName: 'Borderline pattern',
    category: 'Personality disorders and related traits',
    description: 'A pattern of instability of interpersonal relationships, self-image, and affects, and marked impulsivity.',
    essentialFeatures: ['Frantic efforts to avoid abandonment', 'Unstable relationships', 'Identity disturbance', 'Impulsivity in self-damaging areas', 'Recurrent suicidal behaviour/self-mutilation', 'Affective instability', 'Chronic feelings of emptiness', 'Inappropriate anger', 'Transient paranoia or dissociation'],
    boundaryWithNormality: 'Pervasive pattern causing severe distress or impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Pattern specifier (retained from DSM-5/ICD-10 to ease transition).', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_PERSONALITY = [
  {
    code: '6D10', name: 'Personality disorder',
    dsm5Code: 'N/A', dsm5Name: 'Personality Disorder',
    description: 'Problems in functioning of aspects of the self and/or interpersonal dysfunction that have persisted over an extended period of time.',
    required: ['selfDysfunction', 'interpersonalDysfunction'], supporting: ['emotionalDysregulation', 'rigidResponses'],
    exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 730, durationLabel: '≥2 years', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D10.0', name: 'Mild personality disorder',
    dsm5Code: 'N/A', dsm5Name: 'Mild Personality Disorder',
    description: 'Personality disorder of mild severity.',
    required: ['selfDysfunction'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 730, durationLabel: '≥2 years', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: []
  },
  {
    code: '6D10.1', name: 'Moderate personality disorder',
    dsm5Code: 'N/A', dsm5Name: 'Moderate Personality Disorder',
    description: 'Personality disorder of moderate severity.',
    required: ['selfDysfunction'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 730, durationLabel: '≥2 years', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D10.2', name: 'Severe personality disorder',
    dsm5Code: 'N/A', dsm5Name: 'Severe Personality Disorder',
    description: 'Personality disorder of severe severity.',
    required: ['selfDysfunction'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 730, durationLabel: '≥2 years', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: []
  },
  {
    code: '6D10.Z', name: 'Personality disorder, unspecified severity',
    dsm5Code: 'N/A', dsm5Name: 'Unspecified Personality Disorder',
    description: 'Personality disorder of unspecified severity.',
    required: ['selfDysfunction'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 730, durationLabel: '≥2 years', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11', name: 'Prominent personality traits',
    dsm5Code: 'N/A', dsm5Name: 'Personality Traits',
    description: 'Trait domain qualifiers for personality disorder.',
    required: [], supporting: [], exclusions: [], contradictory: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.0', name: 'Negative affectivity',
    dsm5Code: 'N/A', dsm5Name: 'Negative affectivity',
    description: 'Tendency to experience a broad range of negative emotions.',
    required: ['negativeAffectivity'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.1', name: 'Detachment',
    dsm5Code: 'N/A', dsm5Name: 'Detachment',
    description: 'Tendency to maintain interpersonal and emotional distance.',
    required: ['detachment'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.2', name: 'Dissociality',
    dsm5Code: 'N/A', dsm5Name: 'Antagonism',
    description: 'Disregard for the rights and feelings of others.',
    required: ['dissociality'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.3', name: 'Disinhibition',
    dsm5Code: 'N/A', dsm5Name: 'Disinhibition',
    description: 'Tendency to act rashly based on immediate internal or external stimuli.',
    required: ['disinhibition'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.4', name: 'Anankastia',
    dsm5Code: 'N/A', dsm5Name: 'Compulsivity',
    description: 'Narrow focus on one’s rigid standard of perfection.',
    required: ['anankastia'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6D11.5', name: 'Borderline pattern',
    dsm5Code: '301.83', dsm5Name: 'Borderline Personality Disorder',
    description: 'Pattern of instability of interpersonal relationships, self-image, and affects, and marked impulsivity.',
    required: ['borderlinePattern'], supporting: ['fearOfAbandonment', 'unstableRelationships', 'identityDisturbance', 'impulsivity', 'selfHarm', 'affectiveInstability'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_6_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 6');
}

function updatePersonality() {
  const file = 'src/data/diagnoses/personality.ts';
  let content = '';
  // The file might not exist yet if they didn't have personality disorders.
  if (fs.existsSync(file)) {
    content = fs.readFileSync(file, 'utf8');
    const entries = DIAGNOSES_PERSONALITY.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
    content = content.replace('];', `,\n${entries}\n];`);
  } else {
    const entries = DIAGNOSES_PERSONALITY.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
    content = `import { DiagnosisDefinition } from '../../types';\n\nexport const PERSONALITY_DIAGNOSES: DiagnosisDefinition[] = [\n${entries}\n];\n`;
  }
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated personality.ts for Batch 6');
  
  // also need to export it in index.ts if new file
  const indexFile = 'src/data/diagnoses/index.ts';
  if (fs.existsSync(indexFile)) {
    let indexContent = fs.readFileSync(indexFile, 'utf8');
    if (!indexContent.includes('PERSONALITY_DIAGNOSES')) {
      indexContent = indexContent.replace(/import \{.*\} from '.*';/g, (match) => {
        return match + "\nimport { PERSONALITY_DIAGNOSES } from './personality';";
      });
      // also push to array
      indexContent = indexContent.replace('];', '  ...PERSONALITY_DIAGNOSES,\n];');
      fs.writeFileSync(indexFile, indexContent, 'utf8');
    }
  }
}

updateIcd11Knowledge();
updatePersonality();
