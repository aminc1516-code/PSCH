import fs from 'fs';

const BATCH_7_ICD11 = {
  '6D30': {
    disorderName: 'Factitious disorder imposed on self',
    category: 'Factitious disorders',
    description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, associated with identified deception. The individual presents themselves to others as ill, impaired, or injured. The deceptive behaviour is evident even in the absence of obvious external rewards.',
    essentialFeatures: ['Falsification of symptoms or induction of injury/disease in oneself', 'Presentation as ill or impaired', 'Absence of obvious external reward (e.g., financial gain)'],
    boundaryWithNormality: 'Distinct from malingering where there is a clear external incentive.',
    diagnosticRequirements: {
      required: ['Falsification/induction of symptoms in self', 'Deceptive behaviour', 'No obvious external reward'],
      supporting: ['Extensive medical history across multiple hospitals', 'Symptoms only occur when observed', 'Eagerness to undergo procedures'],
      exclusions: ['Malingering', 'Delusional disorder'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6C20', name: 'Bodily distress disorder', distinction: 'In BDD, symptoms are not intentionally produced or feigned.' }
    ],
    associatedFeatures: ['Personality disorder traits (especially borderline)', 'Depression', 'Healthcare profession background'],
    severitySpecifiers: ['Single episode', 'Recurrent episodes'],
    courseSpecifiers: [],
    developmentalPresentation: 'Usually begins in early adulthood.',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'More common in females.',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'High risk of iatrogenic complications and severe morbidity.',
    clinicalNotes: 'Can be life-threatening. Confrontation should be handled carefully.',
    relatedDisorders: ['6D31'],
    references: ['ICD-11 MMS']
  },
  '6D31': {
    disorderName: 'Factitious disorder imposed on another',
    category: 'Factitious disorders',
    description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, in another person (the victim). The perpetrator presents the victim to others as ill, impaired, or injured.',
    essentialFeatures: ['Falsification of symptoms or induction of injury/disease in another person', 'Presentation of the victim as ill', 'Absence of obvious external reward for the perpetrator'],
    boundaryWithNormality: 'Considered a form of abuse; clearly pathological.',
    diagnosticRequirements: {
      required: ['Falsification/induction of symptoms in another', 'Deceptive behaviour by perpetrator', 'No obvious external reward'],
      supporting: ['Victims symptoms improve when separated from perpetrator'],
      exclusions: ['Malingering by proxy (e.g., for financial gain)'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 3,
      severityLabel: 'Severe'
    },
    differentialDiagnoses: [], associatedFeatures: ['Perpetrator often has healthcare knowledge'], severitySpecifiers: ['Single episode', 'Recurrent episodes'], courseSpecifiers: [], developmentalPresentation: 'Victims are usually young children, elderly, or disabled individuals.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Perpetrators are predominantly female (often the mother).', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe harm or death to the victim.', clinicalNotes: 'Requires immediate child/adult protection involvement.', relatedDisorders: ['6D30'], references: ['ICD-11 MMS']
  },
  '6D3Z': {
    disorderName: 'Factitious disorders, unspecified',
    category: 'Factitious disorders',
    description: 'Symptoms of a factitious disorder are present, but do not meet full criteria or there is insufficient information.',
    essentialFeatures: ['Falsification of symptoms without external reward'],
    boundaryWithNormality: 'Pathological deception.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32': {
    disorderName: 'Paraphilic disorders',
    category: 'Paraphilic disorders',
    description: 'Conditions characterised by persistent and intense atypical sexual arousal patterns, manifested by sexual thoughts, fantasies, urges, or behaviours, which involve non-consenting individuals, cause significant distress, or entail significant risk of injury or death.',
    essentialFeatures: ['Atypical sexual arousal pattern', 'Involves non-consenting individuals, distress, or risk of harm'],
    boundaryWithNormality: 'Atypical sexual interests (paraphilias) are not disorders unless they cause distress/impairment, involve non-consenting parties, or risk severe harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.0': {
    disorderName: 'Exhibitionistic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving the exposure of one’s genitals to an unsuspecting or non-consenting individual.',
    essentialFeatures: ['Arousal from exposing genitals to non-consenting persons', 'Has acted on these urges or is markedly distressed by them'],
    boundaryWithNormality: 'Consensual exposure within a willing relationship is not a disorder.',
    diagnosticRequirements: {
      required: ['Arousal from exposing to non-consenting person', 'Acting on urges OR marked distress'],
      supporting: [],
      exclusions: [],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: '≥6 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in adolescence or early adulthood.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Almost exclusively diagnosed in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Legal consequences, distress.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.1': {
    disorderName: 'Voyeuristic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving observing an unsuspecting individual who is naked, in the process of disrobing, or engaging in sexual activity.',
    essentialFeatures: ['Arousal from observing unsuspecting/non-consenting persons', 'Has acted on these urges or is markedly distressed by them'],
    boundaryWithNormality: 'Consensual observation (e.g., pornography, willing partners) is not a disorder.',
    diagnosticRequirements: { required: ['Arousal from observing unsuspecting person', 'Acting on urges OR marked distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in adolescence.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Predominantly diagnosed in males.', ageRelatedFeatures: 'Must be at least 18 years old to be diagnosed.', functionalImpact: 'Legal issues.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.2': {
    disorderName: 'Pedophilic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving sexual attraction to prepubescent children (generally age 13 or younger).',
    essentialFeatures: ['Primary or exclusive sexual attraction to prepubescent children', 'Has acted on these urges or is markedly distressed by them'],
    boundaryWithNormality: 'Pathological by definition.',
    diagnosticRequirements: { required: ['Attraction to prepubescent children', 'Acting on urges OR marked distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: ['Exclusive', 'Non-exclusive'], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Predominantly males.', ageRelatedFeatures: 'Individual must be at least 16 and at least 5 years older than the targeted child.', functionalImpact: 'Severe legal and social consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.3': {
    disorderName: 'Coercive sexual sadism disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving the infliction of physical or psychological suffering (e.g., humiliation, terror) on a non-consenting person.',
    essentialFeatures: ['Arousal from inflicting suffering on a non-consenting person', 'Has acted on these urges'],
    boundaryWithNormality: 'Consensual BDSM practices among consenting adults are not a disorder.',
    diagnosticRequirements: { required: ['Arousal from inflicting suffering', 'Involves non-consenting person'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Predominantly males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe harm to victims, legal consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.4': {
    disorderName: 'Frotteuristic disorder',
    category: 'Paraphilic disorders',
    description: 'A persistent, intense atypical sexual arousal pattern involving touching or rubbing against a non-consenting person.',
    essentialFeatures: ['Arousal from touching/rubbing against a non-consenting person', 'Has acted on these urges or is markedly distressed'],
    boundaryWithNormality: 'Accidental contact in crowded places lacks the intentional arousal component.',
    diagnosticRequirements: { required: ['Arousal from rubbing against non-consenting person', 'Acting on urges OR marked distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in adolescence.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Predominantly males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Legal consequences.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.5': {
    disorderName: 'Other specified paraphilic disorder involving non-consenting individuals',
    category: 'Paraphilic disorders',
    description: 'A paraphilic disorder involving non-consenting individuals that does not meet criteria for a specific paraphilic disorder.',
    essentialFeatures: ['Arousal pattern involving non-consenting individuals'],
    boundaryWithNormality: 'Requires non-consent.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.6': {
    disorderName: 'Paraphilic disorder involving solitary behaviour or consenting individuals',
    category: 'Paraphilic disorders',
    description: 'A paraphilic disorder involving solitary behaviour or consenting individuals that causes significant distress or involves significant risk of injury or death (e.g., autoerotic asphyxia).',
    essentialFeatures: ['Atypical arousal pattern', 'Causes significant distress OR risk of severe injury/death'],
    boundaryWithNormality: 'Atypical sexual interests are not a disorder unless they cause distress or risk severe physical harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.Y': {
    disorderName: 'Other specified paraphilic disorder',
    category: 'Paraphilic disorders',
    description: 'Other specified paraphilic disorder not covered by other categories.',
    essentialFeatures: ['Atypical arousal pattern causing distress/harm'],
    boundaryWithNormality: 'Requires distress or harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D32.Z': {
    disorderName: 'Paraphilic disorder, unspecified',
    category: 'Paraphilic disorders',
    description: 'Unspecified paraphilic disorder.',
    essentialFeatures: ['Atypical arousal pattern causing distress/harm'],
    boundaryWithNormality: 'Requires distress or harm.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_FACTITIOUS = [
  {
    code: '6D30', name: 'Factitious disorder imposed on self',
    dsm5Code: '300.19', dsm5Name: 'Factitious Disorder Imposed on Self',
    description: 'Falsification of physical or psychological signs or symptoms, or induction of injury or disease, associated with identified deception.',
    required: ['facticiousSymptoms'], supporting: [],
    exclusions: ['malingering'], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C20'], specifiers: ['Single episode', 'Recurrent episodes']
  },
  {
    code: '6D31', name: 'Factitious disorder imposed on another',
    dsm5Code: '300.19', dsm5Name: 'Factitious Disorder Imposed on Another',
    description: 'Falsification of signs or symptoms in another person.',
    required: ['facticiousSymptomsInAnother'], supporting: [],
    exclusions: ['malingering'], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: ['Single episode', 'Recurrent episodes']
  },
  {
    code: '6D3Z', name: 'Factitious disorders, unspecified',
    dsm5Code: '300.19', dsm5Name: 'Factitious Disorder, Unspecified',
    description: 'Factitious disorder not meeting full criteria.',
    required: ['facticiousSymptoms'], supporting: [],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

const DIAGNOSES_PARAPHILIC = [
  {
    code: '6D32', name: 'Paraphilic disorders',
    dsm5Code: 'N/A', dsm5Name: 'Paraphilic Disorders',
    description: 'Conditions characterised by persistent and intense atypical sexual arousal patterns causing distress or involving non-consenting individuals.',
    required: ['atypicalArousal'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.0', name: 'Exhibitionistic disorder',
    dsm5Code: '302.4', dsm5Name: 'Exhibitionistic Disorder',
    description: 'Arousal from exposing genitals to a non-consenting person.',
    required: ['atypicalArousal', 'nonConsentingExposure'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.1', name: 'Voyeuristic disorder',
    dsm5Code: '302.82', dsm5Name: 'Voyeuristic Disorder',
    description: 'Arousal from observing an unsuspecting person naked or engaged in sexual activity.',
    required: ['atypicalArousal', 'nonConsentingObservation'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.2', name: 'Pedophilic disorder',
    dsm5Code: '302.2', dsm5Name: 'Pedophilic Disorder',
    description: 'Arousal involving sexual attraction to prepubescent children.',
    required: ['atypicalArousal', 'attractionToPrepubescent'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: []
  },
  {
    code: '6D32.3', name: 'Coercive sexual sadism disorder',
    dsm5Code: '302.84', dsm5Name: 'Sexual Sadism Disorder',
    description: 'Arousal from inflicting suffering on a non-consenting person.',
    required: ['atypicalArousal', 'inflictingSufferingNonConsenting'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: []
  },
  {
    code: '6D32.4', name: 'Frotteuristic disorder',
    dsm5Code: '302.89', dsm5Name: 'Frotteuristic Disorder',
    description: 'Arousal from touching or rubbing against a non-consenting person.',
    required: ['atypicalArousal', 'rubbingAgainstNonConsenting'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.5', name: 'Other specified paraphilic disorder involving non-consenting individuals',
    dsm5Code: '302.89', dsm5Name: 'Other Specified Paraphilic Disorder',
    description: 'Paraphilic disorder involving non-consenting individuals not meeting specific criteria.',
    required: ['atypicalArousal', 'involvesNonConsenting'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.6', name: 'Paraphilic disorder involving solitary behaviour or consenting individuals',
    dsm5Code: '302.89', dsm5Name: 'Other Specified Paraphilic Disorder',
    description: 'Paraphilic disorder involving solitary behaviour causing significant distress or risk of harm.',
    required: ['atypicalArousal', 'distressOrRiskOfHarm'], supporting: [], exclusions: [], contradictory: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.Y', name: 'Other specified paraphilic disorder',
    dsm5Code: '302.89', dsm5Name: 'Other Specified Paraphilic Disorder',
    description: 'Other specified paraphilic disorder.',
    required: ['atypicalArousal'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  },
  {
    code: '6D32.Z', name: 'Paraphilic disorder, unspecified',
    dsm5Code: '302.9', dsm5Name: 'Unspecified Paraphilic Disorder',
    description: 'Unspecified paraphilic disorder.',
    required: ['atypicalArousal'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_7_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 7');
}

function updateSomatoform() {
  const file = 'src/data/diagnoses/somatoform.ts';
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const entries = DIAGNOSES_FACTITIOUS.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
    content = content.replace('];', `,\n${entries}\n];`);
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated somatoform.ts with factitious disorders for Batch 7');
  }
}

function updateParaphilic() {
  const file = 'src/data/diagnoses/paraphilic.ts';
  const entries = DIAGNOSES_PARAPHILIC.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  const content = `import { DiagnosisDefinition } from '../../types';\n\nexport const PARAPHILIC_DIAGNOSES: DiagnosisDefinition[] = [\n${entries}\n];\n`;
  fs.writeFileSync(file, content, 'utf8');
  console.log('Created paraphilic.ts for Batch 7');
  
  const indexFile = 'src/data/diagnoses/index.ts';
  if (fs.existsSync(indexFile)) {
    let indexContent = fs.readFileSync(indexFile, 'utf8');
    if (!indexContent.includes('PARAPHILIC_DIAGNOSES')) {
      indexContent = indexContent.replace(/import \{.*\} from '.*';/g, (match) => {
        return match + "\nimport { PARAPHILIC_DIAGNOSES } from './paraphilic';";
      });
      indexContent = indexContent.replace('];', '  ...PARAPHILIC_DIAGNOSES,\n];');
      fs.writeFileSync(indexFile, indexContent, 'utf8');
    }
  }
}

updateIcd11Knowledge();
updateSomatoform();
updateParaphilic();
