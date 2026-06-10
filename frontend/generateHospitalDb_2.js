import fs from 'fs';

const icdAppend = `
  {
    icdCode: '6A02', disorderName: 'Autism Spectrum Disorder', category: 'Neurodevelopmental Disorders',
    description: 'Persistent deficits in social communication/reciprocity and restricted, repetitive patterns of behaviour.',
    essentialFeatures: ['Social reciprocity deficits', 'Restricted repetitive behaviors', 'Early childhood onset'],
    boundaryWithNormality: 'Traits may exist in normal population but ASD requires significant impairment.',
    diagnosticRequirements: { required: ['Social communication deficits', 'Repetitive behaviors'], supporting: ['Sensory atypicalities'], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 365, durationLabel: 'Early childhood', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6A00', name: 'Intellectual Disability', distinction: 'ID lacks specific social/repetitive core' }],
    associatedFeatures: ['Anxiety', 'Intellectual impairment'],
    severitySpecifiers: [{ level: 'Level 1', description: 'Requires support' }, { level: 'Level 2', description: 'Requires substantial support' }, { level: 'Level 3', description: 'Requires very substantial support' }],
    courseSpecifiers: [], developmentalPresentation: 'Apparent in early childhood.', culturalConsiderations: '', genderRelatedFeatures: 'More commonly diagnosed in males.', ageRelatedFeatures: '', functionalImpact: 'Lifelong pervasive impact.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6C90', disorderName: 'Alcohol Use Disorder', category: 'Substance Use Disorders',
    description: 'A problematic pattern of alcohol use leading to clinically significant impairment or distress.',
    essentialFeatures: ['Impaired control', 'Increasing priority given to alcohol', 'Physiological features'],
    boundaryWithNormality: 'Social drinking is normal; AUD involves loss of control and impairment.',
    diagnosticRequirements: { required: ['Current alcohol use'], supporting: ['Tolerance', 'Withdrawal', 'Craving'], exclusions: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: '12 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6C91', name: 'Cannabis Use Disorder', distinction: 'Different substance' }],
    associatedFeatures: ['Depression', 'Anxiety', 'Liver disease'],
    severitySpecifiers: [{ level: 'Mild', description: '2-3 symptoms' }, { level: 'Moderate', description: '4-5 symptoms' }, { level: 'Severe', description: '6 or more symptoms' }],
    courseSpecifiers: ['Early remission', 'Sustained remission'], developmentalPresentation: 'Can begin in teens.', culturalConsiderations: 'Rates vary by cultural norms.', genderRelatedFeatures: 'Historically more common in men.', ageRelatedFeatures: '', functionalImpact: 'Severe social, occupational, physical impact.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D10', disorderName: 'Borderline Personality Disorder', category: 'Personality Disorders',
    description: 'Pervasive instability in interpersonal relationships, self-image, and affects, with marked impulsivity.',
    essentialFeatures: ['Impulsivity', 'Self-harm', 'Fear of abandonment', 'Affective instability'],
    boundaryWithNormality: 'Requires pervasive, enduring pattern since early adulthood causing severe impairment.',
    diagnosticRequirements: { required: ['Impulsivity', 'Self-harm'], supporting: ['Fear of abandonment', 'Mood swings'], exclusions: [], minRequired: 1, minSupporting: 3, minDurationDays: 730, durationLabel: 'Since early adulthood', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [{ code: '6A82', name: 'Bipolar Disorder', distinction: 'BPD is pervasive, not episodic' }],
    associatedFeatures: ['Dissociation', 'Chronic emptiness'],
    severitySpecifiers: [{ level: 'Severe', description: 'High risk of suicide' }],
    courseSpecifiers: [], developmentalPresentation: 'Diagnosed >18 usually.', culturalConsiderations: '', genderRelatedFeatures: 'Predominantly diagnosed in females in clinical settings.', ageRelatedFeatures: 'Symptoms often attenuate with age.', functionalImpact: 'High morbidity and mortality.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6B64', disorderName: 'Dissociative Identity Disorder', category: 'Dissociative Disorders',
    description: 'Disruption of identity characterised by two or more distinct personality states.',
    essentialFeatures: ['Distinct personality states', 'Recurrent amnesia', 'Significant distress'],
    boundaryWithNormality: 'Normal role-playing lacks amnesia and involuntary shifting.',
    diagnosticRequirements: { required: ['Dissociation', 'Amnesia'], supporting: ['Depressed mood', 'Self-harm'], exclusions: [], minRequired: 2, minSupporting: 1, minDurationDays: 180, durationLabel: 'Persistent', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [{ code: '6A20', name: 'Schizophrenia', distinction: 'DID lacks formal thought disorder' }],
    associatedFeatures: ['Severe childhood trauma'],
    severitySpecifiers: [],
    courseSpecifiers: [], developmentalPresentation: 'Usually stems from severe early childhood trauma.', culturalConsiderations: 'May present as possession in some cultures.', genderRelatedFeatures: 'More frequently diagnosed in females.', ageRelatedFeatures: '', functionalImpact: 'Severe impairment.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6C20', disorderName: 'Bodily Distress Disorder', category: 'Disorders of Bodily Distress',
    description: 'Multiple distressing physical symptoms with excessive attention/thoughts/feelings/behaviours.',
    essentialFeatures: ['Somatic symptoms', 'Excessive health anxiety', 'Disproportionate time spent on symptoms'],
    boundaryWithNormality: 'Normal health concern is transient and proportional.',
    diagnosticRequirements: { required: ['Somatic complaints'], supporting: ['Health anxiety', 'Excessive worry'], exclusions: [], minRequired: 1, minSupporting: 2, minDurationDays: 180, durationLabel: '6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6C21', name: 'Illness Anxiety Disorder', distinction: 'IAD lacks prominent somatic symptoms' }],
    associatedFeatures: ['High medical utilization'],
    severitySpecifiers: [{ level: 'Mild', description: 'One symptom' }, { level: 'Moderate', description: 'Multiple symptoms' }, { level: 'Severe', description: 'Severe impairment' }],
    courseSpecifiers: [], developmentalPresentation: 'Any age.', culturalConsiderations: 'Somatic presentation common across cultures.', genderRelatedFeatures: 'More common in females.', ageRelatedFeatures: '', functionalImpact: 'Significant medical burden.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D30', disorderName: 'Exhibitionistic Disorder', category: 'Paraphilic Disorders',
    description: 'Recurrent and intense sexual arousal from the exposure of one\'s genitals to an unsuspecting person.',
    essentialFeatures: ['Arousal from exposure', 'Acted on urges OR significant distress'],
    boundaryWithNormality: 'Consensual exposure is not a paraphilia.',
    diagnosticRequirements: { required: ['Paraphilic arousal'], supporting: ['Guilt', 'Distress'], exclusions: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [], developmentalPresentation: 'Onset usually in adolescence.', culturalConsiderations: '', genderRelatedFeatures: 'Almost exclusively diagnosed in males.', ageRelatedFeatures: '', functionalImpact: 'Legal and social consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6C00', disorderName: 'Enuresis', category: 'Elimination Disorders',
    description: 'Repeated voiding of urine into bed or clothes, involuntary or intentional.',
    essentialFeatures: ['Voiding urine inappropriately', 'Age > 5 years', 'Not due to substance/medical'],
    boundaryWithNormality: 'Normal in early development (<5 years).',
    diagnosticRequirements: { required: ['Enuresis'], supporting: ['Distress'], exclusions: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: '3 months', minSeverity: 1, severityLabel: 'Mild' },
    differentialDiagnoses: [{ code: '6C01', name: 'Encopresis', distinction: 'Faeces vs urine' }],
    associatedFeatures: ['Stigma', 'Social isolation'],
    severitySpecifiers: [],
    courseSpecifiers: ['Nocturnal', 'Diurnal', 'Both'], developmentalPresentation: 'Childhood.', culturalConsiderations: '', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Spontaneous remission common.', functionalImpact: 'Social restriction.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  }
`;

const dsm5Append = `
  { code:'299.00', name:'Autism Spectrum Disorder', chapter:'Neurodevelopmental Disorders', description:'Deficits in social communication and restricted interests.', criteria:['Social deficits', 'Repetitive behavior'], duration:'Early childhood', icd11:'6A02' },
  { code:'303.90', name:'Alcohol Use Disorder', chapter:'Substance-Related and Addictive Disorders', description:'Problematic alcohol use.', criteria:['Impaired control'], duration:'12 months', icd11:'6C90' },
  { code:'301.83', name:'Borderline Personality Disorder', chapter:'Personality Disorders', description:'Instability in relationships, self-image, affects.', criteria:['Impulsivity', 'Self-harm'], duration:'Pervasive', icd11:'6D10' },
  { code:'300.14', name:'Dissociative Identity Disorder', chapter:'Dissociative Disorders', description:'Two or more distinct personality states.', criteria:['Dissociation', 'Amnesia'], duration:'Persistent', icd11:'6B64' },
  { code:'300.82', name:'Somatic Symptom Disorder', chapter:'Somatic Symptom and Related Disorders', description:'Distressing somatic symptoms with abnormal thoughts.', criteria:['Somatic complaints', 'Health anxiety'], duration:'6 months', icd11:'6C20' },
  { code:'302.4', name:'Exhibitionistic Disorder', chapter:'Paraphilic Disorders', description:'Arousal from genital exposure to unsuspecting person.', criteria:['Paraphilic arousal'], duration:'6 months', icd11:'6D30' },
  { code:'307.6', name:'Enuresis', chapter:'Elimination Disorders', description:'Repeated voiding of urine into bed/clothes.', criteria:['Enuresis'], duration:'3 months', icd11:'6C00' }
`;

function appendToKnowledge() {
  const icdFile = 'src/utils/icd11Knowledge.ts';
  let icdContent = fs.readFileSync(icdFile, 'utf8');
  icdContent = icdContent.replace('];', ',' + icdAppend + '\\n];');
  fs.writeFileSync(icdFile, icdContent);

  const dsmFile = 'src/utils/dsm5Knowledge.ts';
  let dsmContent = fs.readFileSync(dsmFile, 'utf8');
  dsmContent = dsmContent.replace('];\\n\\nexport const DSM5_BY_CHAPTER', ',' + dsm5Append + '\\n];\\n\\nexport const DSM5_BY_CHAPTER');
  fs.writeFileSync(dsmFile, dsmContent);

  console.log('Batch 2 Appended.');
}

appendToKnowledge();
