import fs from 'fs';

const BATCH_4_ICD11 = {
  '6C40': {
    disorderName: 'Gambling disorder',
    category: 'Disorders due to addictive behaviours',
    description: 'A pattern of persistent or recurrent gambling behaviour, which may be online or offline, manifested by impaired control over gambling, increasing priority given to gambling over other life interests, and continuation of gambling despite negative consequences.',
    essentialFeatures: ['Impaired control over gambling', 'Increasing priority given to gambling', 'Continuation despite negative consequences'],
    boundaryWithNormality: 'Must cause clinically significant impairment in personal, family, social, educational, occupational or other important areas of functioning.',
    diagnosticRequirements: {
      required: ['Impaired control', 'Increasing priority', 'Continuation despite harm'],
      supporting: ['Chasing losses', 'Lying about gambling', 'Relying on others for money to relieve gambling debt'],
      exclusions: ['Bipolar disorder (manic episode)'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 365,
      durationLabel: 'Pattern normally evident over at least 12 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety', 'Substance use'], severitySpecifiers: ['Predominantly online', 'Predominantly offline'], courseSpecifiers: ['Episodic', 'Continuous'], developmentalPresentation: 'Usually begins in adolescence or early adulthood.', culturalConsiderations: 'Cultural acceptance of gambling varies.', genderRelatedFeatures: 'Historically more common in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe financial, relationship, and legal consequences.', clinicalNotes: 'Assess suicide risk.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C50': {
    disorderName: 'Gaming disorder',
    category: 'Disorders due to addictive behaviours',
    description: 'A pattern of persistent or recurrent gaming behaviour, which may be online or offline, manifested by impaired control over gaming, increasing priority given to gaming over other activities, and continuation of gaming despite negative consequences.',
    essentialFeatures: ['Impaired control over gaming', 'Increasing priority given to gaming', 'Continuation despite negative consequences'],
    boundaryWithNormality: 'Intense gaming is not a disorder unless it causes significant functional impairment and meets criteria for loss of control.',
    diagnosticRequirements: {
      required: ['Impaired control', 'Increasing priority', 'Continuation despite harm'],
      supporting: ['Withdrawal-like symptoms (irritability when not gaming)', 'Tolerance (need for longer sessions)'],
      exclusions: [],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 365,
      durationLabel: 'Pattern normally evident over at least 12 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Sleep deprivation', 'Dietary neglect', 'Depression'], severitySpecifiers: ['Predominantly online', 'Predominantly offline'], courseSpecifiers: ['Episodic', 'Continuous'], developmentalPresentation: 'Commonly arises in adolescence.', culturalConsiderations: 'Highly prevalent globally.', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Younger individuals may have shorter duration requirement if symptoms are severe.', functionalImpact: 'Educational failure, social isolation.', clinicalNotes: 'Family involvement is often required for treatment in adolescents.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C51': {
    disorderName: 'Hazardous gaming',
    category: 'Disorders due to addictive behaviours',
    description: 'A pattern of gaming that appreciably increases the risk of harmful physical or mental health consequences to the individual or to others around them, but does not yet meet full criteria for gaming disorder.',
    essentialFeatures: ['Pattern of gaming that risks significant harm', 'Does not meet full criteria for gaming disorder'],
    boundaryWithNormality: 'Distinguished from normal gaming by the presence of significant risk or emerging negative consequences.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Considered a risk factor or precursor.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C5Y': {
    disorderName: 'Other specified disorder due to addictive behaviours',
    category: 'Disorders due to addictive behaviours',
    description: 'A disorder characterised by a pattern of addictive behaviour other than gambling or gaming, causing clinically significant impairment.',
    essentialFeatures: ['Addictive behaviour causing impairment', 'Not gambling or gaming'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Specify the behaviour (e.g., compulsive buying, internet use).', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C5Z': {
    disorderName: 'Disorder due to addictive behaviours, unspecified',
    category: 'Disorders due to addictive behaviours',
    description: 'Symptoms of an addictive behaviour disorder that cause impairment but do not meet full criteria or lack sufficient information.',
    essentialFeatures: ['Addictive behaviour causing impairment'],
    boundaryWithNormality: 'Must cause clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C70': {
    disorderName: 'Impulse control disorder',
    category: 'Impulse control disorders',
    description: 'A group of disorders characterised by the repeated failure to resist an impulse, drive, or urge to perform an act that is rewarding to the person, despite longer-term harm.',
    essentialFeatures: ['Failure to resist impulses', 'Action provides short-term reward/relief', 'Long-term harm'],
    boundaryWithNormality: 'Requires clinically significant impairment or harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C70.0': {
    disorderName: 'Pyromania',
    category: 'Impulse control disorders',
    description: 'Characterised by multiple acts of, or attempts at, setting fire to property or other objects, without apparent motive (e.g., financial gain, revenge), along with an intense preoccupation with fire and its context.',
    essentialFeatures: ['Multiple acts of fire-setting without motive', 'Preoccupation with fire', 'Tension/arousal before the act and relief/pleasure afterwards'],
    boundaryWithNormality: 'Distinguished from arson by the lack of external motivation (money, revenge, politics).',
    diagnosticRequirements: {
      required: ['Multiple acts of fire-setting', 'Lack of apparent motive', 'Preoccupation with fire', 'Tension before, relief after'],
      supporting: ['Watching fires in local neighbourhood', 'Fascination with fire service equipment'],
      exclusions: ['Conduct disorder', 'Manic episode', 'Substance intoxication'],
      minRequired: 4,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Multiple episodes',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Alcohol use', 'Other impulse control disorders'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'May begin in childhood.', culturalConsiderations: 'None specific.', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe legal and safety consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C70.1': {
    disorderName: 'Kleptomania',
    category: 'Impulse control disorders',
    description: 'Characterised by the recurrent failure to resist impulses to steal objects that are not needed for personal use or for their monetary value.',
    essentialFeatures: ['Recurrent failure to resist stealing objects not needed for use/value', 'Increasing sense of tension before stealing', 'Pleasure, gratification, or relief at the time of committing the theft'],
    boundaryWithNormality: 'Distinguished from ordinary theft by the lack of utility or monetary value of the stolen items and the impulse-driven nature of the act.',
    diagnosticRequirements: {
      required: ['Recurrent failure to resist stealing', 'Objects not needed', 'Tension before, relief during/after'],
      supporting: ['Hoarding or throwing away stolen items', 'Guilt or depression following the act'],
      exclusions: ['Stealing due to anger/vengeance', 'Conduct disorder', 'Antisocial personality disorder', 'Manic episode'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Recurrent',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety', 'Eating disorders'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Often begins in adolescence.', culturalConsiderations: 'None specific.', genderRelatedFeatures: 'More common in females.', ageRelatedFeatures: 'Variable', functionalImpact: 'Legal problems, distress, impaired relationships.', clinicalNotes: 'Individuals often experience significant guilt.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C70.2': {
    disorderName: 'Compulsive sexual behaviour disorder',
    category: 'Impulse control disorders',
    description: 'Characterised by a persistent pattern of failure to control intense, repetitive sexual impulses or urges resulting in repetitive sexual behaviour.',
    essentialFeatures: ['Failure to control intense sexual impulses', 'Sexual behaviour becomes a central focus of life to the neglect of health/care/interests', 'Unsuccessful efforts to reduce the behaviour', 'Continued behaviour despite adverse consequences'],
    boundaryWithNormality: 'Must cause marked distress or significant impairment. High sexual desire alone is not a disorder.',
    diagnosticRequirements: {
      required: ['Failure to control sexual impulses', 'Neglect of other areas of life', 'Unsuccessful efforts to stop', 'Continuation despite harm'],
      supporting: ['Using sexual behaviour to cope with negative mood'],
      exclusions: ['Paraphilic disorders', 'Manic episodes'],
      minRequired: 4,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: '≥6 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety', 'Substance use'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Often begins in late adolescence or early adulthood.', culturalConsiderations: 'Must not be diagnosed solely based on moral distress over sexual behaviour.', genderRelatedFeatures: 'More commonly diagnosed in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe relationship, occupational, and financial consequences.', clinicalNotes: 'Distress related solely to moral judgments about one\'s sexual orientation or preferences is not grounds for this diagnosis.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C71': {
    disorderName: 'Intermittent explosive disorder',
    category: 'Impulse control disorders',
    description: 'Characterised by repeated, brief episodes of verbal or physical aggression or destruction of property that represent a failure to control aggressive impulses, with the intensity of the outburst or degree of aggressiveness being grossly out of proportion to the provocation or precipitating psychosocial stressors.',
    essentialFeatures: ['Recurrent behavioural outbursts representing a failure to control aggressive impulses', 'Outbursts are grossly out of proportion to provocation', 'Outbursts are not premeditated and are not committed to achieve a tangible objective'],
    boundaryWithNormality: 'Normal anger is proportionate and goal-directed. IED involves disproportionate, impulsive rage.',
    diagnosticRequirements: {
      required: ['Recurrent aggressive outbursts', 'Disproportionate to provocation', 'Not premeditated'],
      supporting: ['Rapid onset of outbursts', 'Post-outburst distress/remorse'],
      exclusions: ['Antisocial personality disorder', 'Borderline personality disorder', 'Substance intoxication', 'Conduct disorder'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Recurrent',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety', 'Substance use'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Typically begins in late childhood or adolescence.', culturalConsiderations: 'Assess provocation in cultural context.', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Less common in older adults.', functionalImpact: 'Job loss, school suspension, divorce, legal issues.', clinicalNotes: 'Must cause marked distress or impairment in occupational/interpersonal functioning.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C7Y': {
    disorderName: 'Other specified impulse control disorder',
    category: 'Impulse control disorders',
    description: 'Symptoms of an impulse control disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder.',
    essentialFeatures: ['Impulse control symptoms causing impairment'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C7Z': {
    disorderName: 'Impulse control disorder, unspecified',
    category: 'Impulse control disorders',
    description: 'Symptoms of an impulse control disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder, reason unspecified.',
    essentialFeatures: ['Impulse control symptoms causing impairment'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_ADDICTIVE = [
  {
    code: '6C40', name: 'Gambling disorder',
    dsm5Code: '312.31', dsm5Name: 'Gambling Disorder',
    description: 'Persistent and recurrent problematic gambling behaviour leading to clinically significant impairment or distress.',
    required: ['gamblingProblematic'], supporting: ['gamblingLossOfControl', 'gamblingFinancialProblems', 'gamblingRelationshipProblems', 'restlessness', 'irritability', 'depressedMood', 'excessiveWorry'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern ≥12 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6A80'], specifiers: ['Predominantly online', 'Predominantly offline']
  },
  {
    code: '6C50', name: 'Gaming disorder',
    dsm5Code: 'N/A', dsm5Name: 'Internet Gaming Disorder',
    description: 'Pattern of persistent or recurrent gaming behaviour manifested by impaired control and increasing priority given to gaming.',
    required: ['gamingLossOfControl'], supporting: ['gamingSchoolWorkImpact', 'gamingRelationshipImpact', 'socialWithdrawal', 'difficultyFallingAsleep', 'activityReduced', 'concentrationReduced'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 365, durationLabel: 'Pattern ≥12 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6A70'], specifiers: ['Predominantly online', 'Predominantly offline']
  },
  {
    code: '6C51', name: 'Hazardous gaming',
    dsm5Code: 'N/A', dsm5Name: 'Hazardous gaming',
    description: 'A pattern of gaming that appreciably increases the risk of harmful physical or mental health consequences.',
    required: ['gamingProblematic'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: []
  },
  {
    code: '6C5Y', name: 'Other specified disorder due to addictive behaviours',
    dsm5Code: 'N/A', dsm5Name: 'Other specified disorder due to addictive behaviours',
    description: 'A disorder characterised by a pattern of addictive behaviour other than gambling or gaming.',
    required: ['addictiveBehavior'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C5Z', name: 'Disorder due to addictive behaviours, unspecified',
    dsm5Code: 'N/A', dsm5Name: 'Disorder due to addictive behaviours, unspecified',
    description: 'Symptoms of an addictive behaviour disorder that cause impairment but do not meet full criteria.',
    required: ['addictiveBehavior'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

const DIAGNOSES_IMPULSE = [
  {
    code: '6C70', name: 'Impulse control disorder',
    dsm5Code: 'N/A', dsm5Name: 'Disruptive, Impulse-Control, and Conduct Disorders',
    description: 'Failure to resist an impulse, drive, or urge to perform an act that is rewarding despite harm.',
    required: ['impulseControlProblem'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C70.0', name: 'Pyromania',
    dsm5Code: '312.33', dsm5Name: 'Pyromania',
    description: 'Multiple acts of, or attempts at, setting fire to property without apparent motive.',
    required: ['fireSetting'], supporting: ['preoccupationWithFire', 'tensionBeforeAct'], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 0, durationLabel: 'Multiple episodes', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6C70.1', name: 'Kleptomania',
    dsm5Code: '312.32', dsm5Name: 'Kleptomania',
    description: 'Recurrent failure to resist impulses to steal objects that are not needed.',
    required: ['stealing'], supporting: ['tensionBeforeAct', 'guiltAfterAct'], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 0, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6C70.2', name: 'Compulsive sexual behaviour disorder',
    dsm5Code: 'N/A', dsm5Name: 'Compulsive sexual behaviour disorder',
    description: 'Persistent pattern of failure to control intense, repetitive sexual impulses or urges.',
    required: ['compulsiveSexualBehavior'], supporting: ['neglectOfOtherActivities', 'distressAboutBehavior'], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6C71', name: 'Intermittent explosive disorder',
    dsm5Code: '312.34', dsm5Name: 'Intermittent Explosive Disorder',
    description: 'Repeated, brief episodes of verbal or physical aggression grossly out of proportion to provocation.',
    required: ['aggressiveOutbursts'], supporting: ['distressAboutBehavior', 'rapidOnsetOutbursts'], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 0, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6C7Y', name: 'Other specified impulse control disorder',
    dsm5Code: '312.89', dsm5Name: 'Other Specified Disruptive, Impulse-Control, and Conduct Disorder',
    description: 'Symptoms of an impulse control disorder that cause distress but do not meet full criteria.',
    required: ['impulseControlProblem'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6C7Z', name: 'Impulse control disorder, unspecified',
    dsm5Code: '312.9', dsm5Name: 'Unspecified Disruptive, Impulse-Control, and Conduct Disorder',
    description: 'Symptoms of an impulse control disorder that cause distress but do not meet full criteria, reason unspecified.',
    required: ['impulseControlProblem'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_4_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 4');
}

function updateSubstance() {
  const file = 'src/data/diagnoses/substance.ts';
  let content = fs.readFileSync(file, 'utf8');
  const entries = DIAGNOSES_ADDICTIVE.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  content = content.replace('];', `,\n${entries}\n];`);
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated substance.ts for Batch 4 (Addictive)');
}

function updateImpulse() {
  const file = 'src/data/diagnoses/impulse.ts';
  let content = fs.readFileSync(file, 'utf8');
  // Just rewrite or append. Impulse.ts already exists. Let's append if not present.
  const entries = DIAGNOSES_IMPULSE.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  content = content.replace('];', `,\n${entries}\n];`);
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated impulse.ts for Batch 4');
}

updateIcd11Knowledge();
updateSubstance();
updateImpulse();
