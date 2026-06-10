import fs from 'fs';

const BATCH_2_ICD11 = {
  '6C20': {
    disorderName: 'Disorder due to substance use',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A range of disorders resulting from the use of psychoactive substances, including intoxication, harmful use, dependence, and withdrawal.',
    essentialFeatures: ['Substance use causing significant harm, dependence, or intoxication/withdrawal'],
    boundaryWithNormality: 'Occasional substance use is not a disorder unless it causes significant harm, distress, or meets criteria for dependence/intoxication.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C20.0': {
    disorderName: 'Alcohol dependence',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A disorder of regulation of alcohol use arising from repeated or continuous use of alcohol. The characteristic feature is a strong internal drive to use alcohol, manifested by impaired ability to control use, increasing priority given to use over other activities, and persistence of use despite harm or negative consequences.',
    essentialFeatures: ['Impaired control over alcohol use', 'Increasing priority given to alcohol', 'Physiological features of dependence (tolerance, withdrawal)'],
    boundaryWithNormality: 'Distinguished from non-dependent hazardous drinking by the loss of control and physiological adaptations.',
    diagnosticRequirements: {
      required: ['Impaired control', 'Priority given to alcohol use', 'Physiological dependence or continued use despite harm'],
      supporting: ['Tolerance', 'Withdrawal symptoms upon cessation', 'Craving'],
      exclusions: [],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 365,
      durationLabel: 'Pattern over 12 months, or continuous over 1 month',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6C20.1', name: 'Harmful pattern of alcohol use', distinction: 'Does not meet criteria for dependence (lack of loss of control/physiological dependence)' }
    ],
    associatedFeatures: ['Depression', 'Anxiety', 'Liver disease', 'Social and occupational impairment'],
    severitySpecifiers: [{ level: 'Mild', description: 'Few symptoms beyond required' }, { level: 'Moderate', description: 'Significant impairment' }, { level: 'Severe', description: 'Pervasive impairment and medical complications' }],
    courseSpecifiers: ['Currently using', 'In early remission', 'In sustained remission'],
    developmentalPresentation: 'Often develops over years; accelerated course possible in some.',
    culturalConsiderations: 'Prevalence varies widely based on cultural acceptance of alcohol.',
    genderRelatedFeatures: 'More common in males, but females may develop medical complications faster.',
    ageRelatedFeatures: 'Can present from adolescence through late life.',
    functionalImpact: 'Severe disruption of family, work, and health.',
    clinicalNotes: 'Screen for medical complications and withdrawal risk before detoxification.',
    relatedDisorders: ['6C20.1', '6A70'],
    references: ['ICD-11 MMS']
  },
  '6C20.1': {
    disorderName: 'Harmful pattern of alcohol use',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A pattern of alcohol use that has caused clinically significant damage to a person’s physical or mental health, or has resulted in behaviour leading to harm to the health of others.',
    essentialFeatures: ['Pattern of alcohol use', 'Clinically significant physical or mental harm to self or others'],
    boundaryWithNormality: 'Requires actual harm, not just risk of harm.',
    diagnosticRequirements: {
      required: ['Alcohol use', 'Evidence of harm'],
      supporting: ['Negative social consequences', 'Health decline'],
      exclusions: ['Alcohol dependence'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 365,
      durationLabel: 'Pattern over 12 months, or continuous over 1 month',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6C20.0', name: 'Alcohol dependence', distinction: 'Lacks loss of control and physiological dependence' }
    ],
    associatedFeatures: ['Injuries', 'Relationship problems'],
    severitySpecifiers: [], courseSpecifiers: ['Episodic', 'Continuous'], developmentalPresentation: 'Variable', culturalConsiderations: 'Varies by culture', genderRelatedFeatures: 'More common in males', ageRelatedFeatures: 'Variable', functionalImpact: 'Significant physical or mental harm', clinicalNotes: 'Brief interventions are often effective.', relatedDisorders: ['6C20.0'], references: ['ICD-11 MMS']
  },
  '6C20.2': {
    disorderName: 'Alcohol intoxication',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A clinically significant transient condition developing during or shortly after the consumption of alcohol, characterised by disturbances in level of consciousness, cognition, perception, affect, or behaviour.',
    essentialFeatures: ['Recent consumption of alcohol', 'Clinically significant maladaptive behavioural or psychological changes'],
    boundaryWithNormality: 'Must cause clinically significant disturbance beyond mild social effects.',
    diagnosticRequirements: {
      required: ['Recent alcohol consumption', 'Behavioural/psychological changes'],
      supporting: ['Slurred speech', 'Incoordination', 'Unsteady gait', 'Nystagmus', 'Impairment in attention or memory', 'Stupor or coma'],
      exclusions: ['Due to another medical condition'],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 1,
      durationLabel: 'Transient',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [{ level: 'Uncomplicated', description: '' }, { level: 'With delirium', description: '' }], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Risk of injury or accidents', clinicalNotes: 'Monitor airway and breathing in severe cases.', relatedDisorders: ['6C20.0'], references: ['ICD-11 MMS']
  },
  '6C20.3': {
    disorderName: 'Alcohol withdrawal',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A cluster of symptoms, behaviours and/or physiological features that occur upon cessation or reduction of use of alcohol in individuals who have developed dependence or have used alcohol heavily for a prolonged period.',
    essentialFeatures: ['Cessation or reduction of heavy, prolonged alcohol use', 'Specific withdrawal symptoms'],
    boundaryWithNormality: 'Simple hangover does not meet criteria; requires a clinical withdrawal syndrome.',
    diagnosticRequirements: {
      required: ['Cessation/reduction of alcohol'],
      supporting: ['Autonomic hyperactivity (e.g., sweating, tachycardia)', 'Increased hand tremor', 'Insomnia', 'Nausea or vomiting', 'Transient visual, tactile, or auditory hallucinations or illusions', 'Psychomotor agitation', 'Anxiety', 'Generalized tonic-clonic seizures'],
      exclusions: ['Symptoms not due to another condition'],
      minRequired: 1,
      minSupporting: 2,
      minDurationDays: 1,
      durationLabel: 'Acute',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [{ level: 'Uncomplicated', description: '' }, { level: 'With perceptual disturbances', description: '' }, { level: 'With seizures', description: '' }, { level: 'With delirium', description: '' }], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Can be life-threatening', clinicalNotes: 'Medical management often required (e.g., benzodiazepines).', relatedDisorders: ['6C20.0'], references: ['ICD-11 MMS']
  },
  '6C21': {
    disorderName: 'Cannabis-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A range of disorders resulting from the use of cannabis, including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Cannabis use causing significant impairment, distress, or withdrawal/intoxication'],
    boundaryWithNormality: 'Occasional use without harm or dependence is not a disorder.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category for cannabis disorders.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C22': {
    disorderName: 'Synthetic cannabinoid-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A range of disorders resulting from the use of synthetic cannabinoids, including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Synthetic cannabinoid use causing significant impairment or distress'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Can have more severe psychiatric and physical side effects than natural cannabis.', clinicalNotes: 'Toxicity can be severe and unpredictable.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C23': {
    disorderName: 'Opioid-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A range of disorders resulting from the use of opioids, including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Opioid use causing significant impairment, distress, dependence, or intoxication/withdrawal'],
    boundaryWithNormality: 'Use of prescribed opioids exactly as directed without loss of control or harm is not a disorder, even if physiological tolerance/withdrawal develops.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'High risk of fatal overdose.', clinicalNotes: 'Parent category for opioid disorders.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C24': {
    disorderName: 'Sedative or hypnotic-related disorder',
    category: 'Disorders due to substance use or addictive behaviours',
    description: 'A range of disorders resulting from the use of sedatives, hypnotics, or anxiolytics (e.g., benzodiazepines), including dependence, harmful use, intoxication, and withdrawal.',
    essentialFeatures: ['Sedative/hypnotic use causing significant impairment, distress, dependence, or intoxication/withdrawal'],
    boundaryWithNormality: 'Use of prescribed medications exactly as directed without loss of control or harm is not a disorder.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category for sedative/hypnotic disorders. Withdrawal can be life-threatening.', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_SUBSTANCE_BATCH2 = [
  {
    code: '6C20', name: 'Disorder due to substance use',
    dsm5Code: 'N/A', dsm5Name: 'Substance-Related Disorders',
    description: 'A range of disorders resulting from the use of psychoactive substances.',
    required: ['substanceUse'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C20.0', name: 'Alcohol dependence',
    dsm5Code: '303.90', dsm5Name: 'Alcohol Use Disorder, Moderate/Severe',
    description: 'A disorder of regulation of alcohol use arising from repeated or continuous use of alcohol, with impaired control and physiological features.',
    required: ['alcoholCurrent'], supporting: ['lossOfControl', 'tolerance', 'withdrawal', 'socialWithdrawal', 'functionalWorkImpaired'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern ≥12 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C20.1'], specifiers: ['Currently using', 'In early remission', 'In sustained remission']
  },
  {
    code: '6C20.1', name: 'Harmful pattern of alcohol use',
    dsm5Code: '303.90', dsm5Name: 'Alcohol Use Disorder, Mild',
    description: 'A pattern of alcohol use that has caused clinically significant damage to a person’s physical or mental health.',
    required: ['alcoholCurrent'], supporting: ['socialWithdrawal', 'functionalWorkImpaired'],
    exclusions: ['6C20.0'], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 365, durationLabel: 'Pattern ≥12 months', minSeverity: 1, severityLabel: 'Mild', differential: ['6C20.0'], specifiers: []
  },
  {
    code: '6C20.2', name: 'Alcohol intoxication',
    dsm5Code: '291.89', dsm5Name: 'Alcohol Intoxication',
    description: 'Transient condition developing during or shortly after the consumption of alcohol, with disturbances in consciousness, cognition, or behaviour.',
    required: ['alcoholCurrent'], supporting: ['slurredSpeech', 'incoordination'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 1, durationLabel: 'Transient', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: []
  },
  {
    code: '6C20.3', name: 'Alcohol withdrawal',
    dsm5Code: '291.81', dsm5Name: 'Alcohol Withdrawal',
    description: 'Symptoms occurring upon cessation or reduction of heavy, prolonged alcohol use.',
    required: ['alcoholCurrent'], supporting: ['tremor', 'insomnia', 'nausea', 'anxiety'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 1, durationLabel: 'Acute', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6C21', name: 'Cannabis-related disorder',
    dsm5Code: '304.30', dsm5Name: 'Cannabis-Related Disorders',
    description: 'Disorders resulting from the use of cannabis.',
    required: ['cannabisCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C22', name: 'Synthetic cannabinoid-related disorder',
    dsm5Code: '304.30', dsm5Name: 'Other Hallucinogen Use Disorder',
    description: 'Disorders resulting from the use of synthetic cannabinoids.',
    required: ['cannabisCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C23', name: 'Opioid-related disorder',
    dsm5Code: '304.00', dsm5Name: 'Opioid-Related Disorders',
    description: 'Disorders resulting from the use of opioids.',
    required: ['opioidsCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C24', name: 'Sedative or hypnotic-related disorder',
    dsm5Code: '304.10', dsm5Name: 'Sedative, Hypnotic, or Anxiolytic-Related Disorders',
    description: 'Disorders resulting from the use of sedatives, hypnotics, or anxiolytics.',
    required: ['sedativesCurrent'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_2_ICD11)) {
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
  console.log('Updated icd11Knowledge.ts for Batch 2');
}

function updateSubstance() {
  const file = 'src/data/diagnoses/substance.ts';
  let content = fs.readFileSync(file, 'utf8');
  
  const entries = DIAGNOSES_SUBSTANCE_BATCH2.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  
  content = content.replace('];', `,\n${entries}\n];`);
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated substance.ts for Batch 2');
}

updateIcd11Knowledge();
updateSubstance();
