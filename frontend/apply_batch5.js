import fs from 'fs';

const BATCH_5_ICD11 = {
  '6C90': {
    disorderName: 'Oppositional defiant disorder',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'A persistent pattern of markedly defiant, disobedient, provocative or spiteful behaviour that occurs more frequently than is typically observed in individuals of comparable age and developmental level.',
    essentialFeatures: ['Persistent defiant or disobedient behaviour', 'More frequent/severe than typical for age'],
    boundaryWithNormality: 'Must cause clinically significant impairment or distress and be outside the normal range of oppositional behaviour for the child\'s developmental stage.',
    diagnosticRequirements: {
      required: ['Defiant/provocative behaviour'],
      supporting: ['Losing temper', 'Arguing with adults', 'Deliberately annoying others', 'Blaming others for mistakes', 'Being touchy or easily annoyed', 'Being angry or resentful'],
      exclusions: ['Behaviour occurs exclusively during a mood or psychotic disorder'],
      minRequired: 4,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: '≥6 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6C91', name: 'Conduct-dissocial disorder', distinction: 'CD involves more severe violations of others rights or societal norms' }
    ],
    associatedFeatures: ['ADHD', 'Learning disorders', 'Substance use'],
    severitySpecifiers: [{ level: 'Mild', description: 'Symptoms confined to one setting' }, { level: 'Moderate', description: 'Symptoms in two settings' }, { level: 'Severe', description: 'Symptoms in three or more settings' }],
    courseSpecifiers: ['With chronic irritability-anger'],
    developmentalPresentation: 'Symptoms usually appear during preschool years.',
    culturalConsiderations: 'Assess what is considered normative opposition in the child\'s culture.',
    genderRelatedFeatures: 'More common in males before puberty.',
    ageRelatedFeatures: 'Rarely diagnosed after early adolescence.',
    functionalImpact: 'Significant impairment in family and school functioning.',
    clinicalNotes: 'Parent management training is a first-line treatment.',
    relatedDisorders: ['6C91', '6A60'],
    references: ['ICD-11 MMS']
  },
  '6C91': {
    disorderName: 'Conduct-dissocial disorder',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'A repetitive and persistent pattern of behaviour in which the basic rights of others or major age-appropriate societal norms or rules are violated.',
    essentialFeatures: ['Persistent violation of others rights or societal norms', 'Significant impairment in functioning'],
    boundaryWithNormality: 'Isolated acts of antisocial behaviour do not qualify; must be a persistent pattern.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C91.0': {
    disorderName: 'Childhood-onset conduct disorder',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'A pattern of conduct disorder where at least one symptom characteristic of conduct disorder was present prior to age 10 years.',
    essentialFeatures: ['Violation of rights/norms', 'Onset before age 10'],
    boundaryWithNormality: 'Requires a persistent pattern, not isolated acts.',
    diagnosticRequirements: {
      required: ['Onset before age 10', 'Violation of rights/norms'],
      supporting: ['Aggression to people and animals', 'Destruction of property', 'Deceitfulness or theft', 'Serious violations of rules'],
      exclusions: [],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 365,
      durationLabel: 'Pattern over 12 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['ADHD', 'Lower verbal IQ', 'Peer rejection'], severitySpecifiers: ['Mild', 'Moderate', 'Severe'], courseSpecifiers: [], developmentalPresentation: 'Typically more aggressive and more likely to persist into adulthood than adolescent-onset.', culturalConsiderations: 'Consider environmental context (e.g., high-crime areas).', genderRelatedFeatures: 'Much more common in males.', ageRelatedFeatures: 'Diagnosed prior to age 10.', functionalImpact: 'High risk for adult antisocial personality disorder and criminal behaviour.', clinicalNotes: 'Early intervention is critical.', relatedDisorders: ['6C90'], references: ['ICD-11 MMS']
  },
  '6C91.1': {
    disorderName: 'Adolescent-onset conduct disorder',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'A pattern of conduct disorder where no symptoms characteristic of conduct disorder were present prior to age 10 years.',
    essentialFeatures: ['Violation of rights/norms', 'Onset at or after age 10'],
    boundaryWithNormality: 'Requires a persistent pattern, not isolated acts.',
    diagnosticRequirements: {
      required: ['Onset after age 10', 'Violation of rights/norms'],
      supporting: ['Aggression', 'Destruction of property', 'Deceitfulness', 'Rule violations'],
      exclusions: [],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 365,
      durationLabel: 'Pattern over 12 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Peer influence', 'Substance use'], severitySpecifiers: ['Mild', 'Moderate', 'Severe'], courseSpecifiers: [], developmentalPresentation: 'Individuals are less likely to display aggressive behaviours and have more normative peer relationships compared to childhood-onset.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More balanced male-to-female ratio than childhood-onset.', ageRelatedFeatures: 'Diagnosed after age 10.', functionalImpact: 'Often remits by adulthood, though some risk remains.', clinicalNotes: 'Peer group interventions can be effective or sometimes iatrogenic if grouping antisocial youth together.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C91.2': {
    disorderName: 'Conduct disorder, unspecified onset',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'A pattern of conduct disorder where the criteria for the disorder are met, but there is not enough information available to determine whether the onset was before or after age 10 years.',
    essentialFeatures: ['Violation of rights/norms', 'Onset age unknown'],
    boundaryWithNormality: 'Requires a persistent pattern, not isolated acts.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C92': {
    disorderName: 'Conduct-dissocial disorder with limited prosocial emotions',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'Conduct-dissocial disorder characterised by a persistent lack of empathy, guilt, or remorse; superficial or deficient affect; and a lack of concern about performance in important activities.',
    essentialFeatures: ['Meets criteria for conduct disorder', 'Persistent lack of prosocial emotions (callous-unemotional traits)'],
    boundaryWithNormality: 'Callous traits must be persistent over multiple settings and relationships.',
    diagnosticRequirements: {
      required: ['Meets criteria for conduct disorder', 'Limited prosocial emotions'],
      supporting: ['Lack of remorse or guilt', 'Callous-lack of empathy', 'Unconcerned about performance', 'Shallow or deficient affect'],
      exclusions: [],
      minRequired: 2,
      minSupporting: 2,
      minDurationDays: 365,
      durationLabel: 'Pattern over 12 months',
      minSeverity: 3,
      severityLabel: 'Severe'
    },
    differentialDiagnoses: [], associatedFeatures: ['High risk for psychopathy in adulthood', 'Severe aggression'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Trait-like presentation visible early.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe disruption of social functioning; poor response to typical parenting/behavioural interventions.', clinicalNotes: 'Requires specialised interventions focusing on reward rather than punishment.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C9Y': {
    disorderName: 'Other specified disruptive behaviour disorder',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'Symptoms of a disruptive behaviour disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder.',
    essentialFeatures: ['Disruptive behaviour causing impairment'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C9Z': {
    disorderName: 'Disruptive behaviour disorder, unspecified',
    category: 'Disruptive behaviour or dissocial disorders',
    description: 'Symptoms of a disruptive behaviour disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder, reason unspecified.',
    essentialFeatures: ['Disruptive behaviour causing impairment'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_DISRUPTIVE = [
  {
    code: '6C90', name: 'Oppositional defiant disorder',
    dsm5Code: '313.81', dsm5Name: 'Oppositional Defiant Disorder',
    description: 'A persistent pattern of markedly defiant, disobedient, provocative or spiteful behaviour.',
    required: ['defiantBehavior'], supporting: ['irritability', 'angryMood', 'argumentative', 'vindictiveness'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C91', '6A60'], specifiers: ['Mild', 'Moderate', 'Severe', 'With chronic irritability-anger']
  },
  {
    code: '6C91', name: 'Conduct-dissocial disorder',
    dsm5Code: '312.8', dsm5Name: 'Conduct Disorder',
    description: 'A repetitive and persistent pattern of behaviour in which the basic rights of others or major societal norms are violated.',
    required: ['conductViolations'], supporting: ['aggression', 'destructionOfProperty', 'deceitfulness', 'ruleViolations'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern over 12 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C90'], specifiers: []
  },
  {
    code: '6C91.0', name: 'Childhood-onset conduct disorder',
    dsm5Code: '312.81', dsm5Name: 'Conduct Disorder, Childhood-Onset Type',
    description: 'Conduct disorder with onset prior to age 10 years.',
    required: ['conductViolations'], supporting: ['aggression', 'destructionOfProperty', 'deceitfulness', 'ruleViolations'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern over 12 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: ['Mild', 'Moderate', 'Severe']
  },
  {
    code: '6C91.1', name: 'Adolescent-onset conduct disorder',
    dsm5Code: '312.82', dsm5Name: 'Conduct Disorder, Adolescent-Onset Type',
    description: 'Conduct disorder with onset at or after age 10 years.',
    required: ['conductViolations'], supporting: ['aggression', 'destructionOfProperty', 'deceitfulness', 'ruleViolations'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern over 12 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: ['Mild', 'Moderate', 'Severe']
  },
  {
    code: '6C91.2', name: 'Conduct disorder, unspecified onset',
    dsm5Code: '312.89', dsm5Name: 'Conduct Disorder, Unspecified Onset',
    description: 'Conduct disorder where age of onset is unknown.',
    required: ['conductViolations'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C92', name: 'Conduct-dissocial disorder with limited prosocial emotions',
    dsm5Code: '312.8', dsm5Name: 'Conduct Disorder, With limited prosocial emotions',
    description: 'Conduct disorder characterised by a persistent lack of empathy, guilt, or remorse.',
    required: ['conductViolations', 'limitedProsocialEmotions'], supporting: ['lackOfRemorse', 'callousness', 'unconcernedAboutPerformance'],
    exclusions: [], contradictory: [], minRequired: 2, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern over 12 months', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: []
  },
  {
    code: '6C9Y', name: 'Other specified disruptive behaviour disorder',
    dsm5Code: '313.89', dsm5Name: 'Other Specified Disruptive Behavior Disorder',
    description: 'Disruptive behaviour disorder not meeting full criteria for a specific disorder.',
    required: ['disruptiveBehavior'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C9Z', name: 'Disruptive behaviour disorder, unspecified',
    dsm5Code: '313.9', dsm5Name: 'Unspecified Disruptive Behavior Disorder',
    description: 'Disruptive behaviour disorder not meeting full criteria, reason unspecified.',
    required: ['disruptiveBehavior'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_5_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 5');
}

function updateDisruptive() {
  const file = 'src/data/diagnoses/disruptive.ts';
  let content = fs.readFileSync(file, 'utf8');
  const entries = DIAGNOSES_DISRUPTIVE.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  content = content.replace('];', `,\n${entries}\n];`);
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated disruptive.ts for Batch 5');
}

updateIcd11Knowledge();
updateDisruptive();
