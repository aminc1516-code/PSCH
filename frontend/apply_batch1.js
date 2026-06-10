import fs from 'fs';

const BATCH_1_ICD11 = {
  '6B80': {
    disorderName: 'Anorexia nervosa',
    category: 'Feeding or eating disorders',
    description: 'Characterised by significantly low body weight for the individual’s height, age and developmental stage that is not due to another medical condition or to the unavailability of food. A commonly associated feature is an intense fear of gaining weight or becoming fat.',
    essentialFeatures: ['Significantly low body weight', 'Persistent pattern of restrictive eating or other behaviours to prevent weight gain', 'Distorted body image or undue influence of body weight on self-evaluation'],
    boundaryWithNormality: 'Dieting or fasting for religious/cultural reasons is not a disorder unless it meets the full criteria for AN and causes significant impairment.',
    diagnosticRequirements: {
      required: ['Significantly low body weight', 'Restrictive eating pattern'],
      supporting: ['Fear of weight gain', 'Body image distortion', 'Amenorrhea', 'Hypothermia', 'Bradycardia'],
      exclusions: ['Weight loss primarily due to a medical condition'],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 90,
      durationLabel: 'Persistent pattern',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6B83', name: 'Avoidant-restrictive food intake disorder', distinction: 'No fear of weight gain or body image distortion in ARFID' },
      { code: '6B81', name: 'Bulimia nervosa', distinction: 'BN involves recurrent binge eating and does not require significantly low weight' }
    ],
    associatedFeatures: ['Depressed mood', 'Obsessive-compulsive features related to food', 'Perfectionism', 'Social withdrawal'],
    severitySpecifiers: [{ level: 'Mild', description: 'BMI ≥ 17' }, { level: 'Moderate', description: 'BMI 16–16.99' }, { level: 'Severe', description: 'BMI < 16' }],
    courseSpecifiers: ['Restricting pattern', 'Binge-eating/purging pattern'],
    developmentalPresentation: 'Onset typically in adolescence. Younger children may present with failure to make expected weight gain rather than weight loss.',
    culturalConsiderations: 'Fear of fatness may not be articulated in all cultures; somatic complaints or fear of stomach upset may be presented instead.',
    genderRelatedFeatures: 'Much more common in females.',
    ageRelatedFeatures: 'Rare onset after age 40.',
    functionalImpact: 'Significant impairment in social, occupational, and physical functioning. High mortality rate.',
    clinicalNotes: 'Medical monitoring of cardiovascular, metabolic, and bone health is essential.',
    relatedDisorders: ['6B81', '6B83'],
    references: ['ICD-11 MMS']
  },
  '6B81': {
    disorderName: 'Bulimia nervosa',
    category: 'Feeding or eating disorders',
    description: 'Frequent, recurrent episodes of binge eating (e.g. once a week or more over a period of at least one month) accompanied by repeated inappropriate compensatory behaviours to prevent weight gain (e.g. self-induced vomiting, misuse of laxatives, fasting, excessive exercise).',
    essentialFeatures: ['Recurrent binge eating', 'Recurrent inappropriate compensatory behaviours', 'Undue influence of body weight/shape on self-evaluation'],
    boundaryWithNormality: 'Occasional overeating does not constitute binge eating; BN requires a sense of loss of control and compensatory behaviours.',
    diagnosticRequirements: {
      required: ['Binge eating', 'Compensatory behaviours'],
      supporting: ['Preoccupation with body shape', 'Depressed mood', 'Guilt after eating'],
      exclusions: ['Meets criteria for Anorexia nervosa'],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 30,
      durationLabel: 'At least once a week for 1 month',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6B80', name: 'Anorexia nervosa', distinction: 'If significantly low weight is present, diagnose AN binge-eating/purging type' },
      { code: '6B82', name: 'Binge eating disorder', distinction: 'BED lacks regular inappropriate compensatory behaviours' }
    ],
    associatedFeatures: ['Impulsivity', 'Substance use', 'Electrolyte imbalances', 'Dental enamel erosion'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Onset typically in late adolescence or early adulthood.',
    culturalConsiderations: 'Prevalence is higher in cultures where thinness is highly valued.',
    genderRelatedFeatures: 'More common in females.',
    ageRelatedFeatures: 'Usually presents in young adults.',
    functionalImpact: 'Social impairment due to secrecy around eating; potential severe medical complications.',
    clinicalNotes: 'Monitor electrolytes (especially potassium) if purging is frequent.',
    relatedDisorders: ['6B80', '6B82'],
    references: ['ICD-11 MMS']
  },
  '6B82': {
    disorderName: 'Binge eating disorder',
    category: 'Feeding or eating disorders',
    description: 'Frequent, recurrent episodes of binge eating (e.g. once a week or more over a period of at least one month) accompanied by negative emotions such as guilt or disgust, but not regularly followed by inappropriate compensatory behaviours.',
    essentialFeatures: ['Recurrent binge eating', 'Marked distress regarding binge eating', 'Absence of regular compensatory behaviours'],
    boundaryWithNormality: 'Distinguished from simple overeating by the sense of lack of control and marked distress.',
    diagnosticRequirements: {
      required: ['Binge eating', 'Distress'],
      supporting: ['Eating much more rapidly than normal', 'Eating until uncomfortably full', 'Eating large amounts when not hungry', 'Eating alone due to embarrassment', 'Feeling disgusted with oneself'],
      exclusions: ['Bulimia nervosa'],
      minRequired: 2,
      minSupporting: 3,
      minDurationDays: 30,
      durationLabel: 'At least once a week for 1 month',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6B81', name: 'Bulimia nervosa', distinction: 'BN involves regular compensatory behaviours' }
    ],
    associatedFeatures: ['Overweight or obesity', 'Depression', 'Anxiety'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Can occur in children but more commonly diagnosed in adults.',
    culturalConsiderations: 'Observed across diverse cultural groups.',
    genderRelatedFeatures: 'More balanced gender ratio compared to AN and BN, though still more common in females.',
    ageRelatedFeatures: 'Can present across the lifespan.',
    functionalImpact: 'Associated with impaired health-related quality of life and increased medical morbidity.',
    clinicalNotes: 'Address both the eating behaviour and associated emotional distress/comorbidities.',
    relatedDisorders: ['6B81'],
    references: ['ICD-11 MMS']
  },
  '6B83': {
    disorderName: 'Avoidant-restrictive food intake disorder',
    category: 'Feeding or eating disorders',
    description: 'Avoidance or restriction of food intake that results in significant weight loss, failure to achieve expected weight gain, or significant nutritional deficiency, not motivated by weight or shape concerns.',
    essentialFeatures: ['Avoidance/restriction of food intake', 'Significant nutritional deficiency or weight loss', 'Absence of body image distortion'],
    boundaryWithNormality: 'Picky eating is common in childhood; ARFID is diagnosed only when it causes significant physical or psychosocial impairment.',
    diagnosticRequirements: {
      required: ['Food avoidance/restriction', 'Nutritional deficiency or weight loss/failure to gain weight'],
      supporting: ['Lack of interest in eating', 'Sensory-based avoidance', 'Fear of aversive consequences of eating'],
      exclusions: ['Anorexia nervosa', 'Bulimia nervosa'],
      minRequired: 2,
      minSupporting: 1,
      minDurationDays: 30,
      durationLabel: 'Persistent',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6B80', name: 'Anorexia nervosa', distinction: 'AN involves fear of weight gain and body image distortion' }
    ],
    associatedFeatures: ['Anxiety disorders', 'Autism spectrum disorder', 'ADHD'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Most commonly presents in infancy or early childhood but can persist or arise in adulthood.',
    culturalConsiderations: 'Cultural food preferences should not be confused with ARFID.',
    genderRelatedFeatures: 'More equal gender distribution than AN/BN.',
    ageRelatedFeatures: 'Often begins in childhood.',
    functionalImpact: 'Can require enteral feeding; significantly impairs family/social meals.',
    clinicalNotes: 'Requires careful medical and nutritional assessment.',
    relatedDisorders: ['6B80'],
    references: ['ICD-11 MMS']
  },
  '6B84': {
    disorderName: 'Pica',
    category: 'Feeding or eating disorders',
    description: 'Persistent eating of non-nutritive, non-food substances for a period of at least one month, inappropriate to the developmental level of the individual.',
    essentialFeatures: ['Eating non-nutritive, non-food substances', 'Behaviour is not culturally supported', 'Inappropriate to developmental level'],
    boundaryWithNormality: 'Mouthing of objects is normal in children under 2 years. Diagnosis usually not made under age 2.',
    diagnosticRequirements: {
      required: ['Eating non-food substances'],
      supporting: ['Associated medical complications (e.g., intestinal obstruction)'],
      exclusions: ['Culturally sanctioned practices'],
      minRequired: 1,
      minSupporting: 0,
      minDurationDays: 30,
      durationLabel: 'At least 1 month',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: ['Intellectual developmental disorders', 'Autism spectrum disorder', 'Iron deficiency anemia'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Most common in childhood.',
    culturalConsiderations: 'Some cultures sanction eating certain substances (e.g., clay); this is not pica.',
    genderRelatedFeatures: 'Can occur in pregnant women.',
    ageRelatedFeatures: 'Minimum mental age of 2 years required for diagnosis.',
    functionalImpact: 'Can lead to severe medical emergencies (poisoning, blockages).',
    clinicalNotes: 'Check for underlying nutritional deficiencies (e.g., zinc, iron).',
    relatedDisorders: [],
    references: ['ICD-11 MMS']
  },
  '6B85': {
    disorderName: 'Rumination-regurgitation disorder',
    category: 'Feeding or eating disorders',
    description: 'Intentional and repeated regurgitation of previously swallowed food, which may be re-chewed and re-swallowed, or deliberately spat out, occurring frequently (at least twice a week) for a period of at least one month.',
    essentialFeatures: ['Repeated regurgitation of food', 'Not due to a gastrointestinal condition', 'Not occurring exclusively during another eating disorder'],
    boundaryWithNormality: 'Distinguished from infant reflux which is involuntary and usually resolves.',
    diagnosticRequirements: {
      required: ['Regurgitation of food'],
      supporting: ['Weight loss or failure to gain weight'],
      exclusions: ['Gastrointestinal medical conditions (e.g., GERD)', 'Anorexia nervosa'],
      minRequired: 1,
      minSupporting: 0,
      minDurationDays: 30,
      durationLabel: 'At least 1 month',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: ['Intellectual developmental disorders'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Can present in infants, children, or adults.',
    culturalConsiderations: 'None specific.',
    genderRelatedFeatures: 'No established differences.',
    ageRelatedFeatures: 'In infants, can remit spontaneously.',
    functionalImpact: 'Can lead to malnutrition or dental problems.',
    clinicalNotes: 'Behavioural interventions (e.g., diaphragmatic breathing) are often effective.',
    relatedDisorders: [],
    references: ['ICD-11 MMS']
  },
  '6B8Y': {
    disorderName: 'Other specified feeding or eating disorder',
    category: 'Feeding or eating disorders',
    description: 'Symptoms characteristic of a feeding or eating disorder that cause clinically significant distress or impairment, but do not meet the full criteria for any specific disorder.',
    essentialFeatures: ['Eating disorder symptoms causing significant impairment', 'Does not meet full criteria for a specific disorder'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Use when specific reasons for not meeting criteria are communicated.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6B8Z': {
    disorderName: 'Feeding or eating disorder, unspecified',
    category: 'Feeding or eating disorders',
    description: 'Symptoms characteristic of a feeding or eating disorder that cause clinically significant distress or impairment, but do not meet the full criteria for any specific disorder, and the clinician chooses not to specify the reason.',
    essentialFeatures: ['Eating disorder symptoms causing significant impairment', 'Specific diagnostic criteria not met or insufficient information available'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Use primarily in emergency settings or when information is incomplete.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6C00': {
    disorderName: 'Bodily distress disorder',
    category: 'Disorders of bodily distress or bodily experience',
    description: 'Characterised by the presence of bodily symptoms that are distressing to the individual, and excessive attention directed toward the symptoms, which may be manifested by repeated contact with health care providers.',
    essentialFeatures: ['Distressing bodily symptoms', 'Excessive attention to symptoms', 'Significant impairment in functioning'],
    boundaryWithNormality: 'Distinguished from normal worry about illness by the persistent, excessive, and impairing nature of the preoccupation.',
    diagnosticRequirements: {
      required: ['Distressing bodily symptoms', 'Excessive attention to symptoms'],
      supporting: ['Repeated medical consultations', 'Avoidance of activities'],
      exclusions: ['Delusional disorders'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 90,
      durationLabel: 'Several months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [
      { code: '6B84', name: 'Hypochondriasis', distinction: 'In hypochondriasis, the focus is on having a disease rather than on the distressing somatic symptoms themselves.' }
    ],
    associatedFeatures: ['Depression', 'Anxiety', 'Frequent medical utilization'],
    severitySpecifiers: [{ level: 'Mild', description: 'Impact is noticeable but functioning is maintained' }, { level: 'Moderate', description: 'Significant interference with daily life' }, { level: 'Severe', description: 'Pervasive impairment' }],
    courseSpecifiers: [],
    developmentalPresentation: 'More commonly diagnosed in adults.',
    culturalConsiderations: 'Somatic presentation of distress is normative in many cultures; ensure the attention to symptoms is excessive within the cultural context.',
    genderRelatedFeatures: 'More common in females.',
    ageRelatedFeatures: 'Often begins in early adulthood.',
    functionalImpact: 'High healthcare utilization, occupational impairment, disability.',
    clinicalNotes: 'Avoid unnecessary medical investigations; focus on functional improvement.',
    relatedDisorders: [],
    references: ['ICD-11 MMS']
  },
  '6C01': {
    disorderName: 'Body integrity dysphoria',
    category: 'Disorders of bodily distress or bodily experience',
    description: 'Characterised by an intense and persistent desire to become physically disabled in a significant way (e.g., major amputation, paraplegia, blindness), with the feeling that the disabled body is their "true" body.',
    essentialFeatures: ['Intense desire for a specific physical disability', 'Feeling of mismatch between actual and desired body', 'Preoccupation causes significant distress or impairment'],
    boundaryWithNormality: 'Unambiguously pathological desire for healthy body parts to be disabled/amputated.',
    diagnosticRequirements: {
      required: ['Desire for disability', 'Significant distress/impairment'],
      supporting: ['Pretending to be disabled', 'Attempts to self-injure to achieve disability'],
      exclusions: ['Psychotic disorders'],
      minRequired: 2,
      minSupporting: 0,
      minDurationDays: 180,
      durationLabel: 'Persistent',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [],
    associatedFeatures: ['Secretive behaviour about the desire', 'Depression related to having a non-disabled body'],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Desire often begins in early childhood or adolescence.',
    culturalConsiderations: 'Extremely rare condition, universally considered pathological.',
    genderRelatedFeatures: 'May be more common in males (based on limited data).',
    ageRelatedFeatures: 'Persistent throughout lifespan if not treated/addressed.',
    functionalImpact: 'High risk of severe self-inflicted injury.',
    clinicalNotes: 'Safety assessment is critical due to risk of self-amputation or purposeful injury.',
    relatedDisorders: [],
    references: ['ICD-11 MMS']
  },
  '6C0Z': {
    disorderName: 'Bodily distress disorder, unspecified',
    category: 'Disorders of bodily distress or bodily experience',
    description: 'Symptoms characteristic of a bodily distress disorder that cause clinically significant distress or impairment, but do not meet the full criteria, or information is insufficient.',
    essentialFeatures: ['Distressing bodily symptoms', 'Significant impairment'],
    boundaryWithNormality: 'Requires clinically significant impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Use when specific reasons for not meeting criteria are communicated.', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_EATING = [
  {
    code: '6B80', name: 'Anorexia Nervosa',
    dsm5Code: '307.1', dsm5Name: 'Anorexia Nervosa',
    description: 'Restriction of energy intake relative to requirements, leading to significantly low body weight. Intense fear of gaining weight or persistent behaviour interfering with weight gain, plus disturbance in body image.',
    required: ['restrictiveEating', 'fear'],
    supporting: ['foodAvoidance', 'weightLoss', 'excessiveWorry', 'socialWithdrawal', 'activityIncreased', 'depressedMood', 'obsessions', 'concentrationReduced', 'irritability', 'difficultyFallingAsleep'],
    exclusions: [], contradictory: [], minRequired: 2, minSupporting: 2, minDurationDays: 90, durationLabel: '≥3 months pattern', minSeverity: 3, severityLabel: 'Severe', differential: ['6B81', '6B82', '6B83'], specifiers: ['Restricting type', 'Binge-eating/purging type', 'With significantly low body weight']
  },
  {
    code: '6B81', name: 'Bulimia Nervosa',
    dsm5Code: '307.51', dsm5Name: 'Bulimia Nervosa',
    description: 'Recurrent episodes of binge eating (≥1/week for ≥1 month) with compensatory behaviours to prevent weight gain. Self-evaluation unduly influenced by body shape/weight.',
    required: ['bingeEating'], supporting: ['excessiveWorry', 'depressedMood', 'socialWithdrawal', 'obsessions', 'selfHarm', 'irritability', 'moodSwings', 'restrictiveEating'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 30, durationLabel: '≥1 episode/week for ≥1 month', minSeverity: 2, severityLabel: 'Moderate', differential: ['6B80', '6B82', '6B83'], specifiers: ['In partial remission', 'In full remission']
  },
  {
    code: '6B82', name: 'Binge Eating Disorder',
    dsm5Code: '307.51', dsm5Name: 'Binge Eating Disorder',
    description: 'Recurrent episodes of binge eating (≥1/week for ≥1 month) with marked distress. No regular compensatory behaviours.',
    required: ['bingeEating'], supporting: ['depressedMood', 'excessiveGuilt', 'excessiveWorry', 'socialWithdrawal', 'weightGain', 'moodSwings', 'irritability'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 30, durationLabel: '≥1 episode/week for ≥1 month', minSeverity: 2, severityLabel: 'Moderate', differential: ['6B81', '6B80', '6A70'], specifiers: ['Mild', 'Moderate', 'Severe']
  },
  {
    code: '6B83', name: 'Avoidant/Restrictive Food Intake Disorder (ARFID)',
    dsm5Code: '307.59', dsm5Name: 'Avoidant/Restrictive Food Intake Disorder',
    description: 'An eating/feeding disturbance leading to failure to meet nutritional needs. Not better explained by AN/BN.',
    required: ['foodAvoidance', 'restrictiveEating'], supporting: ['weightLoss', 'socialWithdrawal', 'sensoryAtypicalities', 'excessiveWorry', 'fear', 'concentrationReduced'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 30, durationLabel: '≥1 month of avoidance pattern', minSeverity: 2, severityLabel: 'Moderate', differential: ['6B80', '6B82', '6A02'], specifiers: []
  },
  {
    code: '6B84', name: 'Pica',
    dsm5Code: '307.52', dsm5Name: 'Pica',
    description: 'Persistent eating of non-nutritive, non-food substances for ≥1 month that is inappropriate to the developmental level.',
    required: ['compulsions'], supporting: ['intellectualDeficits', 'adaptiveFunctioningDeficits', 'socialWithdrawal', 'concentrationReduced'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: '≥1 month', minSeverity: 2, severityLabel: 'Moderate', differential: ['6B83', '6A02', '6A00'], specifiers: []
  },
  {
    code: '6B85', name: 'Rumination-Regurgitation Disorder',
    dsm5Code: '307.53', dsm5Name: 'Rumination Disorder',
    description: 'Repeated regurgitation of food for ≥1 month. Food may be re-chewed, re-swallowed, or spit out.',
    required: ['compulsions'], supporting: ['weightLoss', 'socialWithdrawal', 'intellectualDeficits'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: '≥1 month', minSeverity: 2, severityLabel: 'Moderate', differential: ['6B83', '6B80'], specifiers: []
  },
  {
    code: '6B8Y', name: 'Other specified feeding or eating disorder',
    dsm5Code: '307.59', dsm5Name: 'Other Specified Feeding or Eating Disorder',
    description: 'Symptoms of eating disorder that cause distress but do not meet full criteria.',
    required: ['restrictiveEating'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  },
  {
    code: '6B8Z', name: 'Feeding or eating disorder, unspecified',
    dsm5Code: '307.50', dsm5Name: 'Unspecified Feeding or Eating Disorder',
    description: 'Symptoms of eating disorder that cause distress but do not meet full criteria, reason unspecified.',
    required: [], supporting: [], exclusions: [], contradictory: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

const DIAGNOSES_BODILY = [
  {
    code: '6C00', name: 'Bodily distress disorder',
    dsm5Code: '300.82', dsm5Name: 'Somatic Symptom Disorder',
    description: 'Multiple distressing physical symptoms with excessive attention/thoughts/feelings/behaviours related to the symptoms.',
    required: ['somatic'], supporting: ['excessiveWorry', 'depressedMood', 'fear', 'difficultyFallingAsleep', 'socialWithdrawal', 'activityReduced', 'concentrationReduced'],
    exclusions: ['delusions', 'auditoryHallucinations'], contradictory: [], minRequired: 1, minSupporting: 2, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C21', '6C22', '6B00', '6A70'], specifiers: ['Mild', 'Moderate', 'Severe', 'With predominant pain']
  },
  {
    code: '6C01', name: 'Body integrity dysphoria',
    dsm5Code: 'N/A', dsm5Name: 'Other Specified Somatic Symptom and Related Disorder',
    description: 'Intense desire to become disabled in a specific way.',
    required: ['bodyIntegrityDysphoria'], supporting: ['depressedMood', 'excessiveWorry', 'socialWithdrawal'],
    exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 2, severityLabel: 'Moderate', differential: ['6C20', '6B73', '6D30'], specifiers: []
  },
  {
    code: '6C0Z', name: 'Bodily distress disorder, unspecified',
    dsm5Code: '300.82', dsm5Name: 'Unspecified Somatic Symptom and Related Disorder',
    description: 'Distressing somatic symptoms that do not meet full criteria for any specific bodily distress disorder.',
    required: ['somatic'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: []
  }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_1_ICD11)) {
    // We look for the exact stub we inserted earlier:
    // {
    //   icdCode: '6B80',
    //   disorderName: 'Anorexia nervosa',
    // ...
    //   references: ['ICD-11 MMS 2024']
    // }
    
    // We construct a regex to find the object for this code
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    
    // Stringify the full object
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2)
      // Remove quotes from keys for TS format
      .replace(/"([^"]+)":/g, '$1:');

    // Replace in content
    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      // If not found, just append
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts');
}

function updateEating() {
  const file = 'src/data/diagnoses/eating.ts';
  let content = fs.readFileSync(file, 'utf8');

  // Instead of complex replacement, just overwrite the EATING_DIAGNOSES array 
  // since we have the full data for all of them.
  const arrayStr = JSON.stringify(DIAGNOSES_EATING, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'");
  
  content = `import { DiagnosisDefinition } from '../../types';\n\nexport const EATING_DIAGNOSES: DiagnosisDefinition[] = ${arrayStr};\n`;
  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated eating.ts');
}

function updateBodily() {
  const file = 'src/data/diagnoses/somatoform.ts';
  let content = fs.readFileSync(file, 'utf8');
  
  // We should append the new Bodily diagnoses to the existing SOMATOFORM_DIAGNOSES array
  // We'll just replace the closing bracket '];' with our new entries + '];'
  
  const entries = DIAGNOSES_BODILY.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  
  // wait, what if they are already in the file? 
  // somatoform.ts has 6C20, 6C21, 6C22, 6C23, 6B20, 6B21.
  // The new ones are 6C00, 6C01, 6C0Z. We can just append them.
  if (!content.includes("'6C00'")) {
    content = content.replace('];', `,\n${entries}\n];`);
    fs.writeFileSync(file, content, 'utf8');
    console.log('Updated somatoform.ts');
  } else {
    console.log('somatoform.ts already updated');
  }
}

updateIcd11Knowledge();
updateEating();
updateBodily();
