import fs from 'fs';

const icdAppend = `
  {
    icdCode: '6D70', disorderName: 'Dementia due to Alzheimer disease', category: 'Neurocognitive Disorders',
    description: 'Insidious onset and gradual progression of cognitive and functional decline.',
    essentialFeatures: ['Memory impairment', 'Disorientation', 'Gradual decline', 'Functional impairment'],
    boundaryWithNormality: 'Normal aging involves mild memory lapses but no functional impairment.',
    diagnosticRequirements: { required: ['Memory impairment'], supporting: ['Disorientation'], exclusions: ['Delirium'], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: 'Gradual', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6D71', name: 'Vascular Dementia', distinction: 'Stepwise decline' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Mild', description: 'Some functional loss' }, { level: 'Moderate', description: 'Requires assistance' }, { level: 'Severe', description: 'Dependent' }],
    courseSpecifiers: [], developmentalPresentation: 'Typically >65 years.', culturalConsiderations: '', genderRelatedFeatures: 'Slight female predominance.', ageRelatedFeatures: 'Risk increases exponentially with age.', functionalImpact: 'Complete eventual loss of independence.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D71', disorderName: 'Vascular Dementia', category: 'Neurocognitive Disorders',
    description: 'Cognitive decline temporally related to one or more cerebrovascular events.',
    essentialFeatures: ['Cognitive decline', 'Cerebrovascular event history', 'Stepwise progression', 'Executive dysfunction'],
    boundaryWithNormality: 'Normal cognitive aging does not feature stepwise decline or severe executive dysfunction.',
    diagnosticRequirements: { required: ['Cognitive decline'], supporting: ['Focal neurological signs'], exclusions: [], minRequired: 1, minSupporting: 1, minDurationDays: 90, durationLabel: 'Post-stroke', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6D70', name: 'Alzheimer Dementia', distinction: 'Gradual decline' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Mild', description: 'Some functional loss' }, { level: 'Moderate', description: 'Requires assistance' }, { level: 'Severe', description: 'Dependent' }],
    courseSpecifiers: [], developmentalPresentation: 'Usually >60 years.', culturalConsiderations: '', genderRelatedFeatures: '', ageRelatedFeatures: '', functionalImpact: 'Significant loss of independence.', clinicalNotes: 'Control of vascular risk factors is critical.', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D80', disorderName: 'Delirium', category: 'Neurocognitive Disorders',
    description: 'Disturbance in attention and awareness that develops acutely and fluctuates.',
    essentialFeatures: ['Acute onset', 'Fluctuating course', 'Inattention', 'Disorganised thinking', 'Altered level of consciousness'],
    boundaryWithNormality: 'Temporary confusion from fatigue resolves with rest; delirium is medically driven.',
    diagnosticRequirements: { required: ['Inattention'], supporting: ['Disorientation', 'Agitation'], exclusions: [], minRequired: 1, minSupporting: 1, minDurationDays: 1, durationLabel: 'Acute', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [{ code: '6D70', name: 'Dementia', distinction: 'Dementia is gradual and non-fluctuating' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Severe', description: 'Medical emergency' }],
    courseSpecifiers: [], developmentalPresentation: 'Any age, but highest risk in elderly.', culturalConsiderations: '', genderRelatedFeatures: '', ageRelatedFeatures: 'High risk >65.', functionalImpact: 'Temporary severe impairment.', clinicalNotes: 'Identify underlying medical cause.', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6C90.0', disorderName: 'Oppositional Defiant Disorder', category: 'Disruptive Behaviour and Dissocial Disorders',
    description: 'Pattern of angry/irritable mood, argumentative/defiant behaviour, or vindictiveness.',
    essentialFeatures: ['Angry/irritable mood', 'Argumentative/defiant behaviour', 'Vindictiveness'],
    boundaryWithNormality: 'Must be more frequent and severe than typically observed in individuals of comparable age.',
    diagnosticRequirements: { required: ['Irritable mood'], supporting: ['Defiance'], exclusions: [], minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6C91.0', name: 'Conduct Disorder', distinction: 'CD includes violation of basic rights of others' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Mild', description: 'One setting' }, { level: 'Moderate', description: 'Two settings' }, { level: 'Severe', description: 'Three or more settings' }],
    courseSpecifiers: [], developmentalPresentation: 'Usually presents in early childhood.', culturalConsiderations: '', genderRelatedFeatures: 'Slightly more common in males before adolescence.', ageRelatedFeatures: '', functionalImpact: 'Social and academic impairment.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6C91.0', disorderName: 'Conduct Disorder', category: 'Disruptive Behaviour and Dissocial Disorders',
    description: 'Repetitive and persistent pattern of behaviour in which the basic rights of others are violated.',
    essentialFeatures: ['Aggression to people/animals', 'Destruction of property', 'Deceitfulness or theft', 'Serious violations of rules'],
    boundaryWithNormality: 'Occasional norm-breaking is normal; CD is pervasive and harmful.',
    diagnosticRequirements: { required: ['Rule breaking'], supporting: ['Aggression'], exclusions: [], minRequired: 1, minSupporting: 1, minDurationDays: 365, durationLabel: '12 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6C90.0', name: 'ODD', distinction: 'ODD is less severe' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Mild', description: 'Minor harm' }, { level: 'Moderate', description: 'Intermediate harm' }, { level: 'Severe', description: 'Considerable harm' }],
    courseSpecifiers: [], developmentalPresentation: 'Childhood or adolescent onset types.', culturalConsiderations: '', genderRelatedFeatures: 'Much more common in males.', ageRelatedFeatures: '', functionalImpact: 'Severe social, academic, and legal consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: 'HA00', disorderName: 'Hypoactive Sexual Desire Dysfunction', category: 'Sexual Dysfunctions',
    description: 'Absence or marked reduction in desire or motivation to engage in sexual activity.',
    essentialFeatures: ['Reduced sexual desire', 'Reduced sexual thoughts/fantasies', 'Distress regarding the lack of desire'],
    boundaryWithNormality: 'Fluctuations in desire are normal; diagnosis requires significant distress.',
    diagnosticRequirements: { required: ['Reduced desire'], supporting: ['Distress'], exclusions: [], minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [{ code: '6A70', name: 'Depressive Episode', distinction: 'Depression includes pervasive anhedonia' }],
    associatedFeatures: [],
    severitySpecifiers: [{ level: 'Mild', description: 'Mild distress' }, { level: 'Moderate', description: 'Moderate distress' }, { level: 'Severe', description: 'Severe distress' }],
    courseSpecifiers: ['Lifelong', 'Acquired'], developmentalPresentation: 'Can occur at any age post-puberty.', culturalConsiderations: '', genderRelatedFeatures: 'More frequently diagnosed in females.', ageRelatedFeatures: 'Prevalence increases with age/menopause.', functionalImpact: 'Relationship distress.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS 2024']
  }
`;

const dsm5Append = `
  { code:'290.0', name:'Major Neurocognitive Disorder due to Alzheimer’s Disease', chapter:'Neurocognitive Disorders', description:'Insidious onset of cognitive decline.', criteria:['Memory impairment'], duration:'Gradual', icd11:'6D70' },
  { code:'290.40', name:'Major Vascular Neurocognitive Disorder', chapter:'Neurocognitive Disorders', description:'Cognitive decline post-stroke.', criteria:['Executive dysfunction'], duration:'Stepwise', icd11:'6D71' },
  { code:'293.0', name:'Delirium', chapter:'Neurocognitive Disorders', description:'Acute confusion.', criteria:['Inattention'], duration:'Acute', icd11:'6D80' },
  { code:'313.81', name:'Oppositional Defiant Disorder', chapter:'Disruptive, Impulse-Control, and Conduct Disorders', description:'Defiant behavior.', criteria:['Irritable mood', 'Defiance'], duration:'6 months', icd11:'6C90.0' },
  { code:'312.89', name:'Conduct Disorder', chapter:'Disruptive, Impulse-Control, and Conduct Disorders', description:'Rule breaking and aggression.', criteria:['Aggression', 'Deceit'], duration:'12 months', icd11:'6C91.0' },
  { code:'302.71', name:'Male Hypoactive Sexual Desire Disorder / Female Sexual Interest/Arousal Disorder', chapter:'Sexual Dysfunctions', description:'Low sexual desire.', criteria:['Low desire'], duration:'6 months', icd11:'HA00' }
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

  console.log('Batch 1 Appended.');
}

appendToKnowledge();
