import fs from 'fs';

const BATCH_9_10_ICD11 = {
  '6D80': {
    disorderName: 'Sleep-wake disorder',
    category: 'Sleep-wake disorders',
    description: 'Conditions characterised by difficulties initiating or maintaining sleep, or excessive sleepiness, which cause clinically significant distress or impairment.',
    essentialFeatures: ['Sleep-related difficulties', 'Causes distress or impairment'],
    boundaryWithNormality: 'Transient sleep issues due to acute stress are normal.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D80.0': {
    disorderName: 'Insomnia disorder',
    category: 'Sleep-wake disorders',
    description: 'A frequent and persistent difficulty initiating or maintaining sleep, or poor quality sleep, that occurs despite adequate opportunity and circumstances for sleep.',
    essentialFeatures: ['Difficulty initiating/maintaining sleep', 'Occurs despite adequate opportunity', 'Causes distress or impairment in daytime functioning'],
    boundaryWithNormality: 'Short-term insomnia is normal under stress. Diagnosis requires chronic pattern.',
    diagnosticRequirements: {
      required: ['Difficulty initiating/maintaining sleep', 'Daytime impairment/distress', 'Adequate opportunity for sleep'],
      supporting: ['Fatigue', 'Mood disturbance', 'Cognitive impairment'],
      exclusions: ['Sleep disturbance due to lack of opportunity'],
      minRequired: 3,
      minSupporting: 0,
      minDurationDays: 90,
      durationLabel: '≥3 nights/week for ≥3 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: ['Depression', 'Anxiety'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Increases with age.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More common in females.', ageRelatedFeatures: 'Variable', functionalImpact: 'Fatigue, poor concentration.', clinicalNotes: 'CBT-I is first-line treatment.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D80.1': {
    disorderName: 'Hypersomnolence disorder',
    category: 'Sleep-wake disorders',
    description: 'Excessive daytime sleepiness or an irrepressible need to sleep during the wake period, or an excessively long main sleep episode, occurring despite adequate sleep opportunity.',
    essentialFeatures: ['Excessive daytime sleepiness', 'Not due to another sleep disorder (e.g., narcolepsy, sleep apnoea)'],
    boundaryWithNormality: 'Must not be due to simple sleep deprivation.',
    diagnosticRequirements: {
      required: ['Excessive sleepiness despite adequate sleep'],
      supporting: ['Difficulty waking up fully (sleep inertia)'],
      exclusions: ['Narcolepsy', 'Obstructive sleep apnoea'],
      minRequired: 1,
      minSupporting: 0,
      minDurationDays: 90,
      durationLabel: '≥3 months',
      minSeverity: 2,
      severityLabel: 'Moderate'
    },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Usually begins in adolescence or early adulthood.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Risk of accidents, occupational issues.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D80.2': {
    disorderName: 'Circadian rhythm sleep-wake disorder',
    category: 'Sleep-wake disorders',
    description: 'A persistent or recurrent pattern of sleep disturbance due primarily to an alteration of the circadian timing system or a misalignment between the endogenous circadian rhythm and the sleep-wake schedule required by an individual’s environment.',
    essentialFeatures: ['Misalignment of sleep-wake schedule', 'Leads to insomnia or excessive sleepiness'],
    boundaryWithNormality: 'Normal jet lag is transient.',
    diagnosticRequirements: { required: ['Circadian misalignment', 'Insomnia/hypersomnolence'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 90, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: ['Delayed sleep phase', 'Advanced sleep phase', 'Irregular sleep-wake rhythm', 'Non-24-hour sleep-wake rhythm', 'Shift work type'], courseSpecifiers: [], developmentalPresentation: 'Delayed phase common in adolescents.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Social/occupational impairment.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D81': {
    disorderName: 'Parasomnia',
    category: 'Sleep-wake disorders',
    description: 'Disorders characterised by abnormal behavioural, experiential, or physiological events occurring in association with sleep, specific sleep stages, or sleep-wake transitions.',
    essentialFeatures: ['Abnormal events during sleep/transitions'],
    boundaryWithNormality: 'Occasional sleep talking or hypnic jerks are normal.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D81.0': {
    disorderName: 'Nightmare disorder',
    category: 'Sleep-wake disorders',
    description: 'Repeated occurrences of extended, extremely dysphoric, and well-remembered dreams that usually involve efforts to avoid threats to survival, security, or physical integrity.',
    essentialFeatures: ['Recurrent, highly dysphoric dreams', 'Upon awakening, individual rapidly becomes oriented and alert'],
    boundaryWithNormality: 'Occasional nightmares are normal.',
    diagnosticRequirements: { required: ['Recurrent nightmares', 'Rapid orientation on awakening'], supporting: [], exclusions: ['Due to a substance or medication'], minRequired: 2, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: ['PTSD'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Common in childhood.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More reported in females.', ageRelatedFeatures: 'Variable', functionalImpact: 'Distress, sleep avoidance.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D81.1': {
    disorderName: 'Sleep terror disorder',
    category: 'Sleep-wake disorders',
    description: 'Recurrent episodes of abrupt terror arousals from sleep, usually beginning with a panicky scream. There is intense fear and signs of autonomic arousal during each episode.',
    essentialFeatures: ['Abrupt terror arousals', 'Relative unresponsiveness to comforting', 'Amnesia for the episode'],
    boundaryWithNormality: 'Must be recurrent and cause significant distress/impairment.',
    diagnosticRequirements: { required: ['Recurrent terror arousals', 'Unresponsiveness', 'Amnesia'], supporting: [], exclusions: [], minRequired: 3, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Common in children; usually resolves by adolescence.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Distress for family.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D81.2': {
    disorderName: 'Sleepwalking disorder',
    category: 'Sleep-wake disorders',
    description: 'Repeated episodes of rising from bed during sleep and walking about.',
    essentialFeatures: ['Recurrent sleepwalking', 'Blank, staring face', 'Relatively unresponsive', 'Amnesia for the episode'],
    boundaryWithNormality: 'Must cause distress or significant risk of harm.',
    diagnosticRequirements: { required: ['Recurrent sleepwalking', 'Unresponsiveness/amnesia'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Common in children.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Risk of injury.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D82': {
    disorderName: 'Sleep-related movement disorder',
    category: 'Sleep-wake disorders',
    description: 'Relatively simple, usually stereotyped movements that disturb sleep or its onset.',
    essentialFeatures: ['Movements during sleep causing disturbance'],
    boundaryWithNormality: 'Must cause disturbance or impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D82.0': {
    disorderName: 'Restless legs syndrome',
    category: 'Sleep-wake disorders',
    description: 'An urge to move the legs, usually accompanied or caused by uncomfortable sensations in the legs, beginning or worsening during rest and partially or totally relieved by movement.',
    essentialFeatures: ['Urge to move legs', 'Worsens during rest/evening', 'Relieved by movement'],
    boundaryWithNormality: 'Normal leg cramps are painful, not an urge to move.',
    diagnosticRequirements: { required: ['Urge to move legs', 'Worse at rest/evening', 'Relieved by movement'], supporting: [], exclusions: [], minRequired: 3, minSupporting: 0, minDurationDays: 90, durationLabel: '≥3 times/week for 3 months', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: ['Iron deficiency'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Increases with age.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More common in females.', ageRelatedFeatures: 'Variable', functionalImpact: 'Sleep onset insomnia.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D82.1': {
    disorderName: 'Sleep bruxism',
    category: 'Sleep-wake disorders',
    description: 'Repeated clenching or grinding of the teeth during sleep.',
    essentialFeatures: ['Tooth grinding/clenching during sleep', 'Causes tooth wear or jaw pain'],
    boundaryWithNormality: 'Occasional grinding is normal.',
    diagnosticRequirements: { required: ['Tooth grinding', 'Clinical consequences (wear, pain, sounds)'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 1, severityLabel: 'Mild' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Common in children and young adults.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Dental damage, TMJ pain.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D82.2': {
    disorderName: 'Periodic limb movement disorder',
    category: 'Sleep-wake disorders',
    description: 'Repeated, highly stereotyped limb movements during sleep that cause clinical sleep disturbance.',
    essentialFeatures: ['Periodic limb movements during sleep', 'Clinical sleep disturbance'],
    boundaryWithNormality: 'Must cause disturbance.',
    diagnosticRequirements: { required: ['PLMS on polysomnography', 'Sleep disturbance'], supporting: [], exclusions: ['Restless legs syndrome'], minRequired: 2, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D83': {
    disorderName: 'Narcolepsy',
    category: 'Sleep-wake disorders',
    description: 'Recurrent periods of an irrepressible need to sleep, lapsing into sleep, or napping occurring within the same day, typically accompanied by cataplexy and/or hypocretin deficiency.',
    essentialFeatures: ['Irrepressible need to sleep/sleep attacks', 'Cataplexy (in Type 1)'],
    boundaryWithNormality: 'Distinct from simple sleep deprivation.',
    diagnosticRequirements: { required: ['Irrepressible sleep need'], supporting: ['Cataplexy', 'Hypnagogic hallucinations', 'Sleep paralysis'], exclusions: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: '≥3 months', minSeverity: 3, severityLabel: 'Severe' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: ['Type 1 (with cataplexy/hypocretin deficiency)', 'Type 2'], courseSpecifiers: [], developmentalPresentation: 'Typically begins in adolescence or early adulthood.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Severe occupational and safety risks.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D84': {
    disorderName: 'Breathing-related sleep disorder',
    category: 'Sleep-wake disorders',
    description: 'Sleep disruption leading to excessive sleepiness or insomnia that is due to a sleep-related breathing condition.',
    essentialFeatures: ['Sleep-related breathing issues', 'Sleepiness or insomnia'],
    boundaryWithNormality: 'Simple snoring without apnoea/hypopnoea or daytime symptoms is not a disorder.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: 'Parent category.', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D84.0': {
    disorderName: 'Obstructive sleep apnoea',
    category: 'Sleep-wake disorders',
    description: 'Repeated episodes of upper airway obstruction during sleep.',
    essentialFeatures: ['Apnoeas/hypopnoeas on polysomnography', 'Daytime sleepiness or unrefreshing sleep'],
    boundaryWithNormality: 'Requires minimum number of events per hour.',
    diagnosticRequirements: { required: ['Apnoeas/hypopnoeas', 'Daytime symptoms OR high AHI'], supporting: ['Loud snoring', 'Witnessed apnoeas'], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: ['Obesity', 'Hypertension'], severitySpecifiers: ['Mild', 'Moderate', 'Severe'], courseSpecifiers: [], developmentalPresentation: 'Increases with age.', culturalConsiderations: 'Variable', genderRelatedFeatures: 'More common in males.', ageRelatedFeatures: 'Variable', functionalImpact: 'Cardiovascular risk, fatigue.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D84.1': {
    disorderName: 'Central sleep apnoea',
    category: 'Sleep-wake disorders',
    description: 'Repeated episodes of apnoea and hypopnoea during sleep caused by variability in respiratory effort, without evidence of airway obstruction.',
    essentialFeatures: ['Central apnoeas on polysomnography'],
    boundaryWithNormality: 'Pathological by definition.',
    diagnosticRequirements: { required: ['Central apnoeas'], supporting: [], exclusions: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: ['Heart failure', 'Opioid use'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Fatigue, poor sleep.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D84.2': {
    disorderName: 'Sleep-related hypoventilation',
    category: 'Sleep-wake disorders',
    description: 'Episodes of decreased respiration associated with elevated CO2 levels during sleep.',
    essentialFeatures: ['Hypoventilation during sleep'],
    boundaryWithNormality: 'Pathological by definition.',
    diagnosticRequirements: { required: ['Hypoventilation'], supporting: [], exclusions: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate' },
    differentialDiagnoses: [], associatedFeatures: ['Obesity', 'Neuromuscular disorders'], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D8Y': {
    disorderName: 'Other specified sleep-wake disorder',
    category: 'Sleep-wake disorders',
    description: 'Symptoms of a sleep-wake disorder causing distress but not meeting full criteria.',
    essentialFeatures: ['Sleep disturbance causing impairment'],
    boundaryWithNormality: 'Requires impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6D8Z': {
    disorderName: 'Sleep-wake disorder, unspecified',
    category: 'Sleep-wake disorders',
    description: 'Unspecified sleep-wake disorder.',
    essentialFeatures: ['Sleep disturbance causing impairment'],
    boundaryWithNormality: 'Requires impairment.',
    diagnosticRequirements: { required: [], supporting: [], exclusions: [], minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: [], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Variable', ageRelatedFeatures: 'Variable', functionalImpact: 'Variable', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6E40': {
    disorderName: 'Premature ejaculation',
    category: 'Sexual dysfunctions',
    description: 'A persistent or recurrent pattern of ejaculation occurring during partnered sexual activity within approximately 1 minute following vaginal penetration or before the individual wishes it.',
    essentialFeatures: ['Early ejaculation', 'Causes distress'],
    boundaryWithNormality: 'Occasional early ejaculation is normal.',
    diagnosticRequirements: { required: ['Early ejaculation', 'Distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild' },
    differentialDiagnoses: [], associatedFeatures: ['Anxiety'], severitySpecifiers: ['Lifelong', 'Acquired', 'Generalized', 'Situational'], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Males only.', ageRelatedFeatures: 'Variable', functionalImpact: 'Relationship distress.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6E41': {
    disorderName: 'Delayed ejaculation',
    category: 'Sexual dysfunctions',
    description: 'A persistent or recurrent inability to achieve ejaculation, or marked delay in achieving ejaculation, during partnered sexual activity.',
    essentialFeatures: ['Delayed or absent ejaculation', 'Causes distress'],
    boundaryWithNormality: 'Occasional delay is normal.',
    diagnosticRequirements: { required: ['Delayed/absent ejaculation', 'Distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: ['Lifelong', 'Acquired', 'Generalized', 'Situational'], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Males only.', ageRelatedFeatures: 'Can increase with age.', functionalImpact: 'Relationship distress.', clinicalNotes: '', relatedDisorders: [], references: ['ICD-11 MMS']
  },
  '6E42': {
    disorderName: 'Erectile dysfunction',
    category: 'Sexual dysfunctions',
    description: 'A persistent or recurrent inability to attain or maintain a penile erection until completion of the sexual activity.',
    essentialFeatures: ['Difficulty obtaining/maintaining erection', 'Causes distress'],
    boundaryWithNormality: 'Occasional difficulty is normal.',
    diagnosticRequirements: { required: ['Erectile difficulty', 'Distress'], supporting: [], exclusions: [], minRequired: 2, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild' },
    differentialDiagnoses: [], associatedFeatures: [], severitySpecifiers: ['Lifelong', 'Acquired', 'Generalized', 'Situational'], courseSpecifiers: [], developmentalPresentation: 'Variable', culturalConsiderations: 'Variable', genderRelatedFeatures: 'Males only.', ageRelatedFeatures: 'Increases with age.', functionalImpact: 'Distress, relationship issues.', clinicalNotes: 'Rule out medical causes.', relatedDisorders: [], references: ['ICD-11 MMS']
  }
};

const DIAGNOSES_SLEEP = [
  { code: '6D80', name: 'Sleep-wake disorder', dsm5Code: 'N/A', dsm5Name: 'Sleep-Wake Disorders', description: 'Conditions characterised by difficulties initiating or maintaining sleep, or excessive sleepiness.', required: ['sleepDisturbance'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] },
  { code: '6D80.0', name: 'Insomnia disorder', dsm5Code: '780.52', dsm5Name: 'Insomnia Disorder', description: 'Difficulty initiating or maintaining sleep.', required: ['insomnia'], supporting: ['fatigue', 'moodDisturbance', 'concentrationReduced'], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 1, minDurationDays: 90, durationLabel: '≥3 nights/week for ≥3 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D80.1', name: 'Hypersomnolence disorder', dsm5Code: '780.54', dsm5Name: 'Hypersomnolence Disorder', description: 'Excessive daytime sleepiness.', required: ['hypersomnolence'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: '≥3 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D80.2', name: 'Circadian rhythm sleep-wake disorder', dsm5Code: '307.45', dsm5Name: 'Circadian Rhythm Sleep-Wake Disorders', description: 'Misalignment between circadian rhythm and environment.', required: ['circadianMisalignment'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D81', name: 'Parasomnia', dsm5Code: 'N/A', dsm5Name: 'Parasomnias', description: 'Abnormal events during sleep.', required: ['parasomniaEvents'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] },
  { code: '6D81.0', name: 'Nightmare disorder', dsm5Code: '307.47', dsm5Name: 'Nightmare Disorder', description: 'Recurrent dysphoric dreams.', required: ['nightmares'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D81.1', name: 'Sleep terror disorder', dsm5Code: '307.46', dsm5Name: 'Sleep Terror Disorder', description: 'Abrupt terror arousals from sleep.', required: ['sleepTerrors'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D81.2', name: 'Sleepwalking disorder', dsm5Code: '307.46', dsm5Name: 'Sleepwalking', description: 'Repeated episodes of sleepwalking.', required: ['sleepwalking'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D82', name: 'Sleep-related movement disorder', dsm5Code: 'N/A', dsm5Name: 'Sleep-related movement disorder', description: 'Movements that disturb sleep.', required: ['sleepMovements'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] },
  { code: '6D82.0', name: 'Restless legs syndrome', dsm5Code: '333.94', dsm5Name: 'Restless Legs Syndrome', description: 'Urge to move legs, worse at rest/evening.', required: ['urgeToMoveLegs'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: '≥3 times/week for 3 months', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D82.1', name: 'Sleep bruxism', dsm5Code: 'G47.63', dsm5Name: 'Sleep Bruxism', description: 'Tooth grinding during sleep.', required: ['bruxism'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: [] },
  { code: '6D82.2', name: 'Periodic limb movement disorder', dsm5Code: 'G47.61', dsm5Name: 'Periodic Limb Movement Disorder', description: 'Periodic limb movements disturbing sleep.', required: ['periodicLimbMovements'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Recurrent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D83', name: 'Narcolepsy', dsm5Code: '347.00', dsm5Name: 'Narcolepsy', description: 'Irrepressible need to sleep.', required: ['narcolepsySymptoms'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 90, durationLabel: '≥3 months', minSeverity: 3, severityLabel: 'Severe', differential: [], specifiers: [] },
  { code: '6D84', name: 'Breathing-related sleep disorder', dsm5Code: 'N/A', dsm5Name: 'Breathing-Related Sleep Disorders', description: 'Sleep disruption due to breathing issues.', required: ['sleepBreathingIssues'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] },
  { code: '6D84.0', name: 'Obstructive sleep apnoea', dsm5Code: '327.23', dsm5Name: 'Obstructive Sleep Apnea Hypopnea', description: 'Repeated episodes of upper airway obstruction during sleep.', required: ['obstructiveApnoea'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D84.1', name: 'Central sleep apnoea', dsm5Code: '327.21', dsm5Name: 'Central Sleep Apnea', description: 'Repeated episodes of central apnoea.', required: ['centralApnoea'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D84.2', name: 'Sleep-related hypoventilation', dsm5Code: '327.24', dsm5Name: 'Sleep-Related Hypoventilation', description: 'Episodes of decreased respiration during sleep.', required: ['hypoventilation'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 30, durationLabel: 'Persistent', minSeverity: 2, severityLabel: 'Moderate', differential: [], specifiers: [] },
  { code: '6D8Y', name: 'Other specified sleep-wake disorder', dsm5Code: '780.59', dsm5Name: 'Other Specified Sleep-Wake Disorder', description: 'Other specified sleep-wake disorder.', required: ['sleepDisturbance'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] },
  { code: '6D8Z', name: 'Sleep-wake disorder, unspecified', dsm5Code: '780.59', dsm5Name: 'Unspecified Sleep-Wake Disorder', description: 'Unspecified sleep-wake disorder.', required: ['sleepDisturbance'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable', minSeverity: 1, severityLabel: 'Variable', differential: [], specifiers: [] }
];

const DIAGNOSES_SEXUAL = [
  { code: '6E40', name: 'Premature ejaculation', dsm5Code: '302.75', dsm5Name: 'Premature (Early) Ejaculation', description: 'Early ejaculation causing distress.', required: ['prematureEjaculation'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: [] },
  { code: '6E41', name: 'Delayed ejaculation', dsm5Code: '302.74', dsm5Name: 'Delayed Ejaculation', description: 'Delayed or absent ejaculation causing distress.', required: ['delayedEjaculation'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: [] },
  { code: '6E42', name: 'Erectile dysfunction', dsm5Code: '302.72', dsm5Name: 'Erectile Disorder', description: 'Difficulty obtaining/maintaining erection causing distress.', required: ['erectileDysfunction'], supporting: [], exclusions: [], contradictory: [], minRequired: 1, minSupporting: 0, minDurationDays: 180, durationLabel: '≥6 months', minSeverity: 1, severityLabel: 'Mild', differential: [], specifiers: [] }
];

function updateIcd11Knowledge() {
  const file = 'src/utils/icd11Knowledge.ts';
  let content = fs.readFileSync(file, 'utf8');

  for (const [code, data] of Object.entries(BATCH_9_10_ICD11)) {
    const regex = new RegExp(`{\\s*icdCode:\\s*'${code}'.*?references:\\s*\\[[^\\]]*\\]\\s*}`, 'gs');
    const newObjectStr = JSON.stringify({ icdCode: code, ...data }, null, 2).replace(/"([^"]+)":/g, '$1:');

    if (regex.test(content)) {
      content = content.replace(regex, newObjectStr);
    } else {
      content = content.replace('];', `, ${newObjectStr}\n];`);
    }
  }

  fs.writeFileSync(file, content, 'utf8');
  console.log('Updated icd11Knowledge.ts for Batch 9 and 10');
}

function updateSleep() {
  const file = 'src/data/diagnoses/sleep.ts';
  const entries = DIAGNOSES_SLEEP.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  const content = `import { DiagnosisDefinition } from '../../types';\n\nexport const SLEEP_DIAGNOSES: DiagnosisDefinition[] = [\n${entries}\n];\n`;
  fs.writeFileSync(file, content, 'utf8');
  console.log('Created sleep.ts for Batch 9');
  
  const indexFile = 'src/data/diagnoses/index.ts';
  if (fs.existsSync(indexFile)) {
    let indexContent = fs.readFileSync(indexFile, 'utf8');
    if (!indexContent.includes('SLEEP_DIAGNOSES')) {
      indexContent = indexContent.replace(/import \{.*\} from '.*';/g, (match) => match + "\nimport { SLEEP_DIAGNOSES } from './sleep';");
      indexContent = indexContent.replace('];', '  ...SLEEP_DIAGNOSES,\n];');
      fs.writeFileSync(indexFile, indexContent, 'utf8');
    }
  }
}

function updateSexual() {
  const file = 'src/data/diagnoses/sexual.ts';
  const entries = DIAGNOSES_SEXUAL.map(d => JSON.stringify(d, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, "'")).join(',\n');
  const content = `import { DiagnosisDefinition } from '../../types';\n\nexport const SEXUAL_DIAGNOSES: DiagnosisDefinition[] = [\n${entries}\n];\n`;
  fs.writeFileSync(file, content, 'utf8');
  console.log('Created sexual.ts for Batch 10');
  
  const indexFile = 'src/data/diagnoses/index.ts';
  if (fs.existsSync(indexFile)) {
    let indexContent = fs.readFileSync(indexFile, 'utf8');
    if (!indexContent.includes('SEXUAL_DIAGNOSES')) {
      indexContent = indexContent.replace(/import \{.*\} from '.*';/g, (match) => match + "\nimport { SEXUAL_DIAGNOSES } from './sexual';");
      indexContent = indexContent.replace('];', '  ...SEXUAL_DIAGNOSES,\n];');
      fs.writeFileSync(indexFile, indexContent, 'utf8');
    }
  }
}

updateIcd11Knowledge();
updateSleep();
updateSexual();
