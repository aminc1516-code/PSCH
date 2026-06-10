import { ICD11KnowledgeEntry } from '../types';

export const ICD11_KNOWLEDGE_BASE: ICD11KnowledgeEntry[] = [
  {
    icdCode: '6A70',
    disorderName: 'Major Depressive Disorder',
    category: 'Mood Disorders',
    description: "Characterised by persistent depressed mood or loss of interest/pleasure in activities for at least two weeks, representing a change from baseline functioning and causing significant distress or functional impairment.",
    essentialFeatures: ["Depressed mood most of the day, nearly every day","Markedly diminished interest or pleasure (anhedonia)","Significant weight change or appetite disturbance","Insomnia or hypersomnia","Psychomotor agitation or retardation","Fatigue or loss of energy","Feelings of worthlessness or excessive guilt","Diminished concentration or indecisiveness","Recurrent thoughts of death or suicidal ideation"],
    boundaryWithNormality: "Normal grief and sadness are expected responses to loss; MDD requires clinically significant distress or impairment persisting ≥2 weeks representing a clear change from baseline.",
    diagnosticRequirements: {
      required: ["Depressed mood","Anhedonia"],
      supporting: ["Insomnia","Hypersomnia","Reduced appetite","Weight loss","Weight gain","Hopelessness","Excessive guilt","Concentration difficulties","Memory problems","Psychomotor retardation","Agitation","Suicidal ideation","Social withdrawal","Fatigue","Emotional instability"],
      exclusions: ["Euphoria","Grandiosity","Flight of ideas"],
      minRequired: 1, minSupporting: 3,
      minDurationDays: 14, durationLabel: '≥2 weeks',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A71","name":"Recurrent Depressive Disorder","distinction":"Requires history of ≥2 separate depressive episodes"},{"code":"6A73","name":"Persistent Depressive Disorder","distinction":"Chronic subthreshold depression ≥2 years"},{"code":"6A81","name":"Bipolar II","distinction":"History of hypomanic episodes"},{"code":"6B41","name":"PTSD","distinction":"Depression in context of trauma with re-experiencing"}],
    associatedFeatures: ["Anxiety","Somatic complaints","Cognitive impairment","Irritability","Social isolation","Sexual dysfunction"],
    severitySpecifiers: [{"level":"Mild","description":"5 symptoms; functions with effort"},{"level":"Moderate","description":"5–7 symptoms; notable functional impairment"},{"level":"Severe","description":"≥7 symptoms; pervasive impairment"},{"level":"Severe with psychotic features","description":"Meets severe criteria plus delusions or hallucinations"}],
    courseSpecifiers: ["Single episode","Recurrent","In full remission","In partial remission","With melancholic features","With atypical features","With peripartum onset","With seasonal pattern"],
    developmentalPresentation: "Children may present with irritability, somatic complaints, school refusal. Older adults may exhibit cognitive symptoms or somatic preoccupation.",
    culturalConsiderations: "May manifest as somatic complaints (fatigue, headache) in some cultures rather than psychological distress.",
    genderRelatedFeatures: "Twice as common in women. Men more often present with irritability or substance use.",
    ageRelatedFeatures: "Peak onset ages 25–44. Late-life presentation often includes vascular and cognitive features.",
    functionalImpact: "Significant impairment in occupational, social, and family functioning; elevated absenteeism and suicide risk.",
    clinicalNotes: "Assess suicidal ideation and intent. Rule out medical causes (hypothyroidism, anaemia). Screen for bipolar history before starting antidepressants. First-line: SSRIs + CBT.",
    relatedDisorders: ["6A71","6A73","6A80","6A81","6B00","6B41"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  }
,
  {
    icdCode: '6A00.0',
    disorderName: 'Mild Disorder of Intellectual Development',
    category: 'Neurodevelopmental Disorders',
    description: "Mild intellectual developmental disorder with IQ typically 50–69, characterised by some difficulties in academic learning but capable of practical work and maintaining good social relationships with appropriate support.",
    essentialFeatures: ["IQ approximately 50–69","Difficulty with abstract thinking and academic learning","Needs support for complex tasks","Communicates adequately in everyday contexts","May live semi-independently with support"],
    boundaryWithNormality: "Distinguished from low-average intelligence by significant adaptive functioning deficits in multiple domains present since the developmental period.",
    diagnosticRequirements: {
      required: ["Intellectual deficits","Adaptive functioning deficits"],
      supporting: ["Attention reduced","Social difficulties","Learning difficulties"],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Onset in developmental period',
      minSeverity: 1, severityLabel: 'Mild',
    },
    differentialDiagnoses: [{"code":"6A00.1","name":"Moderate IDD","distinction":"IQ 35–49 with greater adaptive deficits"},{"code":"6A02","name":"ASD","distinction":"Social communication deficits may co-occur but ASD defined by qualitative social impairment"},{"code":"6A04","name":"Specific Learning Disorder","distinction":"Affects specific academic skill not overall intellectual function"}],
    associatedFeatures: ["Epilepsy risk","Behavioural problems","Emotional difficulties","Mental health comorbidities"],
    severitySpecifiers: [{"level":"Mild","description":"IQ 50–69; some academic difficulties; semi-independent living possible"}],
    courseSpecifiers: ["With or without known aetiology","With behavioural or emotional problems"],
    developmentalPresentation: "May not be apparent until school age when academic demands increase.",
    culturalConsiderations: "Assessment must account for cultural and linguistic background; standardised tests may underestimate ability in minority populations.",
    genderRelatedFeatures: "Slightly more prevalent in males.",
    ageRelatedFeatures: "Stability across life; adaptive demands increase in adulthood.",
    functionalImpact: "Impairs academic achievement; needs support for financial management, healthcare decisions, and complex social navigation.",
    clinicalNotes: "Use standardised IQ and adaptive behaviour assessments. Identify aetiology (genetic, perinatal, environmental). Multidisciplinary support recommended.",
    relatedDisorders: ["6A00","6A00.1","6A02","6A04"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A00.1',
    disorderName: 'Moderate Disorder of Intellectual Development',
    category: 'Neurodevelopmental Disorders',
    description: "Moderate intellectual developmental disorder with IQ typically 35–49. Individuals have limited academic skills but can develop communication and self-care abilities with structured support.",
    essentialFeatures: ["IQ approximately 35–49","Significant delays in language development","Can learn basic self-care skills","Needs substantial daily support","Limited academic achievement"],
    boundaryWithNormality: "Clearly distinguished from mild IDD by substantially greater adaptive deficits requiring ongoing structured supervision.",
    diagnosticRequirements: {
      required: ["Intellectual deficits","Adaptive functioning deficits"],
      supporting: ["Communication difficulties","Attention reduced","Social difficulties"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Onset in developmental period',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A00.0","name":"Mild IDD","distinction":"IQ 50–69 with less adaptive impairment"},{"code":"6A00.2","name":"Severe IDD","distinction":"IQ below 35 with profound adaptive limitations"},{"code":"6A02","name":"ASD","distinction":"ASD can coexist; qualitative social impairment defining feature"}],
    associatedFeatures: ["Epilepsy (more common than in mild IDD)","Behavioural problems","Emotional dysregulation","Increased medical comorbidities"],
    severitySpecifiers: [{"level":"Moderate","description":"IQ 35–49; significant support needs for daily living"}],
    courseSpecifiers: ["With known genetic aetiology","With epilepsy","With challenging behaviour"],
    developmentalPresentation: "Noticeable developmental delays in infancy and toddlerhood; significant language delays early.",
    culturalConsiderations: "Support systems and community integration vary greatly by cultural context.",
    genderRelatedFeatures: "Higher prevalence in males; X-linked causes more common in males.",
    ageRelatedFeatures: "Adaptive skills can continue to improve through adulthood with intervention.",
    functionalImpact: "Cannot live independently without substantial support; limited employment in sheltered settings.",
    clinicalNotes: "Genetic evaluation recommended. Structured daily routines and positive behaviour support essential. Monitor for epilepsy and psychiatric comorbidities.",
    relatedDisorders: ["6A00","6A00.0","6A00.2","6A02"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A00.2',
    disorderName: 'Severe Disorder of Intellectual Development',
    category: 'Neurodevelopmental Disorders',
    description: "Severe intellectual developmental disorder with IQ typically 20–34. Profound limitations in self-care, communication and mobility requiring constant supervision and intensive support.",
    essentialFeatures: ["IQ approximately 20–34","Very limited language (few words or non-verbal)","Minimal self-care abilities","Requires constant supervision","Significant motor impairment common"],
    boundaryWithNormality: "Clearly distinguished from moderate IDD by need for pervasive and intensive support in all life domains.",
    diagnosticRequirements: {
      required: ["Intellectual deficits","Adaptive functioning deficits"],
      supporting: ["Communication difficulties","Motor impairment","Seizure history"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Onset in developmental period',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A00.1","name":"Moderate IDD","distinction":"Greater adaptive capacity"},{"code":"6A00.3","name":"Profound IDD","distinction":"Below 20 IQ with even greater limitations"}],
    associatedFeatures: ["Epilepsy (high prevalence)","Sensory impairments","Neurological disorders","Behavioural problems","Self-injurious behaviour"],
    severitySpecifiers: [{"level":"Severe","description":"IQ 20–34; total care dependency"}],
    courseSpecifiers: ["With known genetic/medical aetiology","With epilepsy","With motor impairment"],
    developmentalPresentation: "Obvious developmental delays from infancy; motor delays common; language severely limited.",
    culturalConsiderations: "Family and community attitudes profoundly affect quality of life and available support.",
    genderRelatedFeatures: "Higher prevalence in males.",
    ageRelatedFeatures: "Requires lifelong care; health complications increase with age.",
    functionalImpact: "Complete dependence for daily living; residential care typically required.",
    clinicalNotes: "Comprehensive genetic and neurological workup essential. Augmentative communication recommended. Epilepsy management critical.",
    relatedDisorders: ["6A00","6A00.1","6A00.3"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A00.3',
    disorderName: 'Profound Disorder of Intellectual Development',
    category: 'Neurodevelopmental Disorders',
    description: "Most severe form of intellectual developmental disorder with IQ typically below 20. Individuals require total care, have no or minimal communication, and often have severe neurological and physical impairments.",
    essentialFeatures: ["IQ below 20","No or minimal language","Total dependence for self-care","Severe neurological involvement","High rate of associated physical disability"],
    boundaryWithNormality: "Unambiguous profound global developmental limitation; no diagnostic boundary challenge.",
    diagnosticRequirements: {
      required: ["Intellectual deficits","Adaptive functioning deficits"],
      supporting: ["Communication absent","Motor impairment","Seizure history","Sensory impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Onset in developmental period',
      minSeverity: 4, severityLabel: 'Profound',
    },
    differentialDiagnoses: [{"code":"6A00.2","name":"Severe IDD","distinction":"IQ 20–34 with greater adaptive capacity"}],
    associatedFeatures: ["Epilepsy (very high prevalence)","Feeding difficulties","Spasticity","Sensory impairments","High mortality risk"],
    severitySpecifiers: [{"level":"Profound","description":"IQ < 20; total care dependency; severe neurological involvement"}],
    courseSpecifiers: ["With known genetic syndrome","With epilepsy","With motor impairment"],
    developmentalPresentation: "Profound delays recognisable at birth or in early infancy; failure to achieve milestones.",
    culturalConsiderations: "Profound impact on family; palliative and supportive care frameworks vary by culture.",
    genderRelatedFeatures: "Higher prevalence in males.",
    ageRelatedFeatures: "Shortened life expectancy common; multiorgan complications increase with age.",
    functionalImpact: "Total dependence; specialised residential care or intensive home support required.",
    clinicalNotes: "Focus on quality of life, comfort, and communication through augmentative/alternative means. Multidisciplinary team essential.",
    relatedDisorders: ["6A00","6A00.2"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A00.4',
    disorderName: 'Provisional Disorder of Intellectual Development',
    category: 'Neurodevelopmental Disorders',
    description: "Used when there is strong clinical evidence of intellectual developmental disorder but formal standardised testing is not feasible due to age, sensory or motor impairment, or other circumstances.",
    essentialFeatures: ["Clinical evidence of intellectual deficits","Testing not reliably feasible at current time","Developmental delays evident","Provisional pending further assessment"],
    boundaryWithNormality: "Requires clear evidence of intellectual and adaptive deficits beyond normal variation.",
    diagnosticRequirements: {
      required: ["Intellectual deficits","Adaptive functioning deficits"],
      supporting: ["Testing not feasible","Young age","Sensory or motor impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 0, durationLabel: 'Provisional — reassess when testing possible',
      minSeverity: 1, severityLabel: 'Variable',
    },
    differentialDiagnoses: [{"code":"6A00.0","name":"Mild IDD","distinction":"Confirmed by testing"},{"code":"6A02","name":"ASD","distinction":"Social communication deficits primary feature"}],
    associatedFeatures: ["Developmental delays","Communication difficulties","Behavioural challenges"],
    severitySpecifiers: [{"level":"Provisional","description":"Severity to be specified when testing is possible"}],
    courseSpecifiers: ["Reassess when standardised testing feasible"],
    developmentalPresentation: "Often assigned in very young children or those with severe sensory/motor limitations.",
    culturalConsiderations: "Cultural and linguistic factors may preclude valid testing; clinical judgment essential.",
    genderRelatedFeatures: "No gender-specific guidance at provisional stage.",
    ageRelatedFeatures: "Most commonly assigned in children under 5 years.",
    functionalImpact: "Early intervention initiated regardless of provisional status to optimise outcomes.",
    clinicalNotes: "Do not delay early intervention pending confirmation. Reassess with appropriate standardised tools when child is older or barriers are resolved.",
    relatedDisorders: ["6A00","6A00.0","6A00.1"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A01',
    disorderName: 'Developmental Speech or Language Disorders',
    category: 'Neurodevelopmental Disorders',
    description: "A group of conditions characterised by persistent difficulties in the acquisition, understanding, production, or use of language or speech, emerging during the developmental period and not explained by neurological, sensory, or structural abnormalities.",
    essentialFeatures: ["Persistent speech or language difficulties","Onset during developmental period","Impairs academic, occupational, or social communication","Not explained by structural, neurological, or hearing deficits"],
    boundaryWithNormality: "Normal developmental variation includes some speech irregularities; disorder requires persistent difficulties causing functional impairment.",
    diagnosticRequirements: {
      required: ["Speech or language difficulties"],
      supporting: ["Social communication impairment","Academic difficulties","Low intelligibility"],
      exclusions: ["Neurological disorder causing speech problem"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent developmental pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"ASD involves qualitative social communication deficits beyond speech"},{"code":"6A00","name":"Intellectual Developmental Disorder","distinction":"IDD involves global intellectual deficits"}],
    associatedFeatures: ["Reading difficulties","Social anxiety","Academic underachievement","Low self-esteem"],
    severitySpecifiers: [{"level":"Mild","description":"Intelligible with effort; manages daily communication"},{"level":"Moderate","description":"Significant intelligibility issues; academic impact"},{"level":"Severe","description":"Minimal intelligibility; profound communication limitation"}],
    courseSpecifiers: ["Improving","Stable","With comorbid reading disorder"],
    developmentalPresentation: "Often identified in preschool or early school years; family history common.",
    culturalConsiderations: "Assessment must be in the child's primary language; bilingual development may produce transient speech differences.",
    genderRelatedFeatures: "More prevalent in males (2:1).",
    ageRelatedFeatures: "Early identification and speech-language therapy improves outcomes substantially.",
    functionalImpact: "Impairs academic achievement, peer relationships, and later occupational outcomes.",
    clinicalNotes: "Refer to speech-language pathologist. Hearing evaluation essential. Early intervention is key to long-term outcomes.",
    relatedDisorders: ["6A01.0","6A01.1","6A01.2","6A02","6A04"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A01.0',
    disorderName: 'Developmental Speech Sound Disorder',
    category: 'Neurodevelopmental Disorders',
    description: "Persistent difficulty in the production of speech sounds that is inconsistent with age and developmental stage, not explained by physical, neurological, or hearing deficits, causing impaired intelligibility.",
    essentialFeatures: ["Persistent errors in speech sound production","Intelligibility significantly reduced","Age-inappropriate articulation or phonological errors","Not due to structural or neurological cause"],
    boundaryWithNormality: "Normal developmental articulation errors expected up to age 6; disorder persists beyond expected developmental trajectory.",
    diagnosticRequirements: {
      required: ["Articulation difficulties","Low speech intelligibility"],
      supporting: ["Academic difficulties","Social communication impairment"],
      exclusions: ["Hearing impairment as primary cause","Structural abnormality"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A01.1","name":"Developmental Stuttering","distinction":"Fluency rather than articulation impaired"},{"code":"6A01.2","name":"Developmental Language Disorder","distinction":"Language comprehension/expression rather than articulation"}],
    associatedFeatures: ["Reading difficulties (phonological dyslexia)","Social anxiety","Low self-esteem"],
    severitySpecifiers: [{"level":"Mild","description":"Intelligible to strangers with effort"},{"level":"Severe","description":"Largely unintelligible to unfamiliar listeners"}],
    courseSpecifiers: ["With phonological disorder","With articulation disorder"],
    developmentalPresentation: "Most apparent during preschool and early school years; may resolve or persist into adulthood.",
    culturalConsiderations: "Assessment must account for dialectal variation and bilingual phonological development.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Earlier intervention predicts better outcomes.",
    functionalImpact: "Impacts social participation, academic performance, and occupational prospects.",
    clinicalNotes: "Refer to speech-language pathologist. Phonological awareness training is evidence-based. Hearing test essential.",
    relatedDisorders: ["6A01","6A01.1","6A01.2"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A01.1',
    disorderName: 'Developmental Stuttering (Stammering)',
    category: 'Neurodevelopmental Disorders',
    description: "Persistent disruption in the fluency and time patterning of speech, characterised by frequent repetitions or prolongations of sounds, syllables or words, sound blocks, or circumlocutions. Causes significant anxiety and functional impairment.",
    essentialFeatures: ["Repetitions, prolongations, or blocks of sounds/syllables","Onset typically in childhood (2–5 years)","Associated anticipatory anxiety and avoidance","Significant social or occupational impairment"],
    boundaryWithNormality: "Normal disfluency in young children (ages 2–5) is expected; stuttering persists beyond normal phase and causes distress.",
    diagnosticRequirements: {
      required: ["Speech dysfluency","Anxiety related to speaking"],
      supporting: ["Avoidance of speaking situations","Social withdrawal","Circumlocutions"],
      exclusions: ["Neurological onset (acquired stuttering)"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B04","name":"Social Anxiety Disorder","distinction":"Anxiety secondary to stuttering; not primary"},{"code":"6A01.0","name":"Speech Sound Disorder","distinction":"Fluency rather than articulation/phonology"}],
    associatedFeatures: ["Social anxiety","Avoidance behaviour","Low self-esteem","Negative impact on peer relationships"],
    severitySpecifiers: [{"level":"Mild","description":"Occasional stuttering; manages most situations"},{"level":"Moderate","description":"Frequent stuttering; significant avoidance"},{"level":"Severe","description":"Pervasive stuttering; major functional impact"}],
    courseSpecifiers: ["Recovered (natural recovery common in children)","Persistent into adulthood"],
    developmentalPresentation: "Onset typically 2–5 years; natural recovery in ~75% by adolescence; persistent stuttering more common in males.",
    culturalConsiderations: "Cultural stigma around stuttering varies; may exacerbate anxiety in high-pressure communication cultures.",
    genderRelatedFeatures: "More persistent in males (M:F ratio 3–4:1 in adulthood).",
    ageRelatedFeatures: "Prognosis better with earlier onset; adult stuttering more treatment-resistant.",
    functionalImpact: "Avoidance of telephone, presentations, social interactions; occupational limitations.",
    clinicalNotes: "Refer to specialist speech-language pathologist experienced in fluency disorders. CBT for associated anxiety. Evidence-based treatments include Lidcombe Program (children) and Modified Stuttering Therapy (adults).",
    relatedDisorders: ["6A01","6B04","6A01.0"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A01.2',
    disorderName: 'Developmental Language Disorder',
    category: 'Neurodevelopmental Disorders',
    description: "Persistent difficulties in the acquisition and use of language across modalities (spoken, written, sign language) due to deficits in comprehension or production, not explained by intellectual disability, hearing impairment, or neurological damage.",
    essentialFeatures: ["Persistent language comprehension or production deficits","Vocabulary below age expectations","Limited sentence structure","Discourse coherence difficulties","Functional impairment in communication"],
    boundaryWithNormality: "Language lag in early years is common; DLD requires persistence beyond expected resolution and functional impact.",
    diagnosticRequirements: {
      required: ["Language comprehension or production difficulties"],
      supporting: ["Vocabulary limitations","Sentence structure deficits","Reading difficulties","Social communication difficulties"],
      exclusions: ["Hearing impairment as primary cause","Intellectual disability accounting for deficits"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent developmental pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"ASD involves qualitative social-pragmatic deficits beyond language"},{"code":"6A00","name":"Intellectual Developmental Disorder","distinction":"Global intellectual deficits rather than specific language"},{"code":"6A01.0","name":"Speech Sound Disorder","distinction":"Phonological output rather than language comprehension/grammar"}],
    associatedFeatures: ["Dyslexia","Mathematical difficulties","Social difficulties","Working memory deficits","Attention problems"],
    severitySpecifiers: [{"level":"Mild","description":"Manages conversational language; struggles with complex discourse"},{"level":"Moderate","description":"Significant comprehension and production difficulties"},{"level":"Severe","description":"Severely limited language; communication dependent on non-verbal means"}],
    courseSpecifiers: ["With expressive language difficulties","With receptive language difficulties","With both"],
    developmentalPresentation: "May present as \"late talker\" in toddlerhood; persists into school age; high co-occurrence with reading disorder.",
    culturalConsiderations: "Bilingual children may appear delayed; assessment in home language essential.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Early language therapy significantly improves outcomes. Older children may compensate but retain subtle deficits.",
    functionalImpact: "Academic underachievement, social difficulties, reduced employment prospects.",
    clinicalNotes: "Refer to speech-language pathologist. Check hearing. Literacy support alongside language intervention. Family involvement in therapy improves outcomes.",
    relatedDisorders: ["6A01","6A04","6A01.0"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A01.20',
    disorderName: 'DLD – With Expressive Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Developmental language disorder primarily characterised by expressive language deficits — difficulty organising and producing language — with relatively preserved comprehension.",
    essentialFeatures: ["Expressive language below age expectations","Sentence structure and vocabulary production limited","Comprehension relatively intact","Functional communication impaired"],
    boundaryWithNormality: "Transient expressive delays in toddlerhood; DLD requires persistence past 4–5 years with significant impairment.",
    diagnosticRequirements: {
      required: ["Expressive language difficulties"],
      supporting: ["Sentence structure limited","Vocabulary restricted","Social communication impairment"],
      exclusions: ["Hearing impairment as primary cause"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A01.21","name":"DLD with receptive impairment","distinction":"Comprehension also impaired"},{"code":"6A01.0","name":"Speech Sound Disorder","distinction":"Phonological rather than language formulation issue"}],
    associatedFeatures: ["Frustration and behavioural problems","Social difficulties"],
    severitySpecifiers: [{"level":"Mild","description":"Manages conversation; struggles with narrative"},{"level":"Severe","description":"Very limited output; significant frustration"}],
    courseSpecifiers: ["With behavioural sequelae","With literacy difficulties"],
    developmentalPresentation: "Late talker in toddlerhood; may catch up in some areas.",
    culturalConsiderations: "Assess in home language.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Early intervention improves prognosis.",
    functionalImpact: "Academic and social participation impaired.",
    clinicalNotes: "Speech-language pathology referral. Augmentative communication if severely limited output.",
    relatedDisorders: ["6A01","6A01.2"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A01.21',
    disorderName: 'DLD – With Receptive Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Developmental language disorder primarily affecting comprehension of spoken or written language, with the child failing to understand words, sentences, or discourse appropriate to their age.",
    essentialFeatures: ["Receptive language below age expectations","Difficulty following instructions","Misunderstanding language in context","Expressive language may also be impaired"],
    boundaryWithNormality: "Young children (1–2 years) have variable comprehension; disorder requires persistent below-age comprehension causing impairment.",
    diagnosticRequirements: {
      required: ["Receptive language difficulties"],
      supporting: ["Following instructions impaired","Vocabulary comprehension limited","Reading comprehension poor"],
      exclusions: ["Hearing impairment as primary cause","Intellectual disability"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A01.20","name":"DLD with expressive impairment","distinction":"Expressive rather than receptive predominant"},{"code":"6A02","name":"ASD","distinction":"Social-pragmatic communication deficits broader"}],
    associatedFeatures: ["Academic difficulties","Behavioural problems due to misunderstanding","Social difficulties"],
    severitySpecifiers: [{"level":"Moderate","description":"Comprehension impaired in complex contexts"},{"level":"Severe","description":"Minimal comprehension even of simple instructions"}],
    courseSpecifiers: ["With expressive deficits also"],
    developmentalPresentation: "Often identified in preschool when comprehension demands increase.",
    culturalConsiderations: "Bilingual environments may mask receptive deficits.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Receptive language impairment more persistent than expressive.",
    functionalImpact: "Major academic and social impact; high risk of educational failure.",
    clinicalNotes: "Referral to speech-language pathology. Structured, simplified language input in educational settings. Check hearing.",
    relatedDisorders: ["6A01","6A01.2"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A01.22',
    disorderName: 'DLD – With Pragmatic Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Developmental language disorder characterised by persistent difficulties in the social use of language and communication, including turn-taking, understanding non-literal language, and contextual appropriateness.",
    essentialFeatures: ["Difficulty using language in social contexts","Poor understanding of non-literal speech (irony, humour)","Impaired conversation management","Social communication fails despite adequate grammar and vocabulary"],
    boundaryWithNormality: "Some pragmatic difficulties in young children are normal; disorder requires persistent, impairing deficits.",
    diagnosticRequirements: {
      required: ["Pragmatic language difficulties"],
      supporting: ["Social communication impairment","Turn-taking difficulties","Non-literal language misunderstanding"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"ASD involves restricted interests and repetitive behaviours additionally"},{"code":"6A01.20","name":"DLD with expressive impairment","distinction":"Structural language impairment rather than pragmatic use"}],
    associatedFeatures: ["Peer difficulties","Misinterpreting social situations","Anxiety in social situations"],
    severitySpecifiers: [{"level":"Moderate","description":"Manages routine conversation; fails in complex social interactions"}],
    courseSpecifiers: [],
    developmentalPresentation: "May go undetected until social demands increase in school age.",
    culturalConsiderations: "Pragmatic norms vary across cultures; assessment must be culturally sensitive.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Social consequences increase in adolescence.",
    functionalImpact: "Peer rejection, social isolation, occupational difficulties.",
    clinicalNotes: "Social communication therapy essential. Distinguish carefully from ASD. CBT for secondary anxiety.",
    relatedDisorders: ["6A01","6A02"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A01.23',
    disorderName: 'DLD – Unspecified Type',
    category: 'Neurodevelopmental Disorders',
    description: "Developmental language disorder where the specific subtype cannot be determined or where mixed patterns of expressive, receptive, and pragmatic difficulties are present.",
    essentialFeatures: ["Language difficulties below age expectations","Mixed or unclear pattern","Functional communication impaired"],
    boundaryWithNormality: "Requires clear evidence of persistent functional impairment.",
    diagnosticRequirements: {
      required: ["Language difficulties"],
      supporting: ["Comprehension impaired","Expression impaired","Social communication difficulties"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A01.20","name":"DLD Expressive","distinction":"Specify when pattern is clear"}],
    associatedFeatures: ["Learning difficulties","Social communication problems"],
    severitySpecifiers: [{"level":"Variable","description":"Specify when subtype determinable"}],
    courseSpecifiers: [],
    developmentalPresentation: "Variable; reassess subtype as child develops.",
    culturalConsiderations: "Cross-cultural assessment essential.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Reassess subtype over time.",
    functionalImpact: "Academic and social impact consistent with subtype.",
    clinicalNotes: "Comprehensive speech-language assessment to determine subtype. Intervene while subtype is clarified.",
    relatedDisorders: ["6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A02.0',
    disorderName: 'ASD Without Intellectual or Functional Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Autism spectrum disorder with normal intellectual functioning (IQ ≥70) and fluent functional language, characterised by social communication deficits and restricted/repetitive behaviours.",
    essentialFeatures: ["Social communication deficits (reciprocity, non-verbal communication, relationship maintenance)","Restricted, repetitive behaviours or interests","IQ ≥70","Functional language present"],
    boundaryWithNormality: "Distinguished from introversion and social anxiety by qualitative impairments in social reciprocity and restricted/repetitive pattern.",
    diagnosticRequirements: {
      required: ["Social communication deficits","Restricted/repetitive behaviours"],
      supporting: ["Sensory atypicalities","Social withdrawal","Routine dependence","Special interests"],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Symptoms present since early development',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B04","name":"Social Anxiety Disorder","distinction":"Social anxiety lacks qualitative social reciprocity deficits"},{"code":"6A60","name":"ADHD","distinction":"ADHD lacks qualitative social impairment"}],
    associatedFeatures: ["Anxiety","Depression","OCD features","Sensory sensitivities","High intellectual interests"],
    severitySpecifiers: [{"level":"Level 1","description":"Requires support; noticeable without support"}],
    courseSpecifiers: ["With anxiety","With ADHD features","With depression"],
    developmentalPresentation: "Often diagnosed in school age or adolescence; girls may camouflage better.",
    culturalConsiderations: "Social norms vary; autism presentation varies culturally.",
    genderRelatedFeatures: "Males diagnosed more frequently; females better at camouflaging.",
    ageRelatedFeatures: "Many achieve independence; occupational and relationship difficulties persist.",
    functionalImpact: "Social and occupational impairment despite preserved cognition.",
    clinicalNotes: "Diagnose using ADOS-2 and ADI-R. Address comorbid anxiety and depression. Occupational support and social skills training beneficial.",
    relatedDisorders: ["6A02","6B04","6A60"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A02.1',
    disorderName: 'ASD With Intellectual Developmental Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Autism spectrum disorder with co-occurring intellectual developmental disorder (IQ < 70), requiring substantial to very substantial support.",
    essentialFeatures: ["Social communication deficits","Restricted/repetitive behaviours","IQ below 70","Adaptive functioning deficits"],
    boundaryWithNormality: "Unambiguous presentation; significant functional limitations.",
    diagnosticRequirements: {
      required: ["Social communication deficits","Restricted/repetitive behaviours","Intellectual deficits"],
      supporting: ["Adaptive functioning deficits","Sensory atypicalities","Communication limitations"],
      exclusions: [],
      minRequired: 3, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Since early development',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A02.0","name":"ASD without IDD","distinction":"IQ ≥70 in 6A02.0"},{"code":"6A00","name":"Intellectual Developmental Disorder alone","distinction":"No ASD features"}],
    associatedFeatures: ["Epilepsy (higher rate)","Behavioural difficulties","Self-injurious behaviour","Sleep difficulties"],
    severitySpecifiers: [{"level":"Level 2–3","description":"Requires substantial to very substantial support"}],
    courseSpecifiers: ["With epilepsy","With challenging behaviour"],
    developmentalPresentation: "Often identified in toddlerhood; more severe developmental delays.",
    culturalConsiderations: "Support systems and family adjustment important.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Lifelong support needs.",
    functionalImpact: "High support needs across all domains; limited independence.",
    clinicalNotes: "Multidisciplinary team essential. Epilepsy monitoring. Structured daily routines and positive behaviour support.",
    relatedDisorders: ["6A02","6A00"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A02.2',
    disorderName: 'ASD With Functional Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Autism spectrum disorder with significant functional language impairment — not using language for functional communication — but without meeting criteria for intellectual developmental disorder.",
    essentialFeatures: ["Social communication deficits","Restricted/repetitive behaviours","Functional language impaired or absent","IQ may be in normal range"],
    boundaryWithNormality: "Clear ASD presentation with added functional communication limitations.",
    diagnosticRequirements: {
      required: ["Social communication deficits","Restricted/repetitive behaviours","Functional language impairment"],
      supporting: ["Sensory atypicalities","Adaptive functioning deficits"],
      exclusions: [],
      minRequired: 3, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Since early development',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A02.0","name":"ASD without language impairment","distinction":"Functional language present"},{"code":"6A01","name":"Developmental Language Disorder","distinction":"No ASD social features in DLD"}],
    associatedFeatures: ["Augmentative communication use","Behavioural challenges","High support needs"],
    severitySpecifiers: [{"level":"Level 2–3","description":"Substantial to very substantial support required"}],
    courseSpecifiers: [],
    developmentalPresentation: "Language delays severe and early; may develop functional language with intensive intervention.",
    culturalConsiderations: "Augmentative communication assessment must be culturally appropriate.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Some acquire functional language through intensive ABA; prognosis variable.",
    functionalImpact: "High support needs; communication limitations profoundly impact all domains.",
    clinicalNotes: "Augmentative and alternative communication (AAC) should be introduced early. Intensive early behavioural intervention improves language outcomes.",
    relatedDisorders: ["6A02","6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A02.3',
    disorderName: 'ASD With Both Intellectual and Functional Language Impairment',
    category: 'Neurodevelopmental Disorders',
    description: "Most severe ASD subtype with co-occurring intellectual developmental disorder (IQ < 70) AND functional language impairment, requiring pervasive support.",
    essentialFeatures: ["Social communication deficits","Restricted/repetitive behaviours","IQ below 70","Functional language absent or severely limited"],
    boundaryWithNormality: "Unambiguous; most severe presentation requiring pervasive support.",
    diagnosticRequirements: {
      required: ["Social communication deficits","Restricted/repetitive behaviours","Intellectual deficits","Functional language impairment"],
      supporting: ["Epilepsy history","Self-injurious behaviour","Severe adaptive deficits"],
      exclusions: [],
      minRequired: 4, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Since early development',
      minSeverity: 4, severityLabel: 'Profound impairment',
    },
    differentialDiagnoses: [{"code":"6A02.1","name":"ASD with IDD only","distinction":"Functional language present"},{"code":"6A02.2","name":"ASD with language impairment only","distinction":"IQ ≥70"}],
    associatedFeatures: ["Epilepsy","Self-injurious behaviour","Total care dependency in some","Medical comorbidities"],
    severitySpecifiers: [{"level":"Level 3","description":"Very substantial support required across all domains"}],
    courseSpecifiers: ["With epilepsy","With self-injurious behaviour"],
    developmentalPresentation: "Severe delays from infancy; typically identified before age 3.",
    culturalConsiderations: "Family support and culturally appropriate care essential.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Lifelong pervasive support required.",
    functionalImpact: "Total or near-total dependence; residential specialised support typically required.",
    clinicalNotes: "AAC essential. Epilepsy management. Positive behaviour support. Person-centred care planning. Respite for caregivers.",
    relatedDisorders: ["6A02","6A00","6A02.1","6A02.2"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A02.5',
    disorderName: 'ASD Associated with Another Medical Condition or Disorder',
    category: 'Neurodevelopmental Disorders',
    description: "Autism spectrum disorder occurring in the context of a known associated condition (e.g., Fragile X syndrome, tuberous sclerosis, Rett syndrome, 22q11.2 deletion), requiring specification of the associated condition.",
    essentialFeatures: ["Meets ASD criteria","Known associated genetic, medical, or neurological condition","Associated condition contributes to presentation","Both diagnoses should be coded"],
    boundaryWithNormality: "ASD diagnosis still requires independent criteria to be met beyond what the associated condition alone explains.",
    diagnosticRequirements: {
      required: ["Social communication deficits","Restricted/repetitive behaviours"],
      supporting: ["Known genetic syndrome","Epilepsy","Medical comorbidity"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Since early development',
      minSeverity: 2, severityLabel: 'Variable',
    },
    differentialDiagnoses: [{"code":"6A02.0","name":"ASD without associated condition","distinction":"No identified associated medical condition"}],
    associatedFeatures: ["Syndrome-specific features (dysmorphic features, organ involvement)","Epilepsy","Intellectual disability"],
    severitySpecifiers: [{"level":"Variable","description":"Determined by ASD severity and associated condition"}],
    courseSpecifiers: ["With Fragile X syndrome","With Tuberous sclerosis","With Rett syndrome","With 22q11.2 deletion"],
    developmentalPresentation: "Genetic syndromes may be identified first; ASD features then recognised.",
    culturalConsiderations: "Genetic counselling and cultural sensitivity regarding disability.",
    genderRelatedFeatures: "Fragile X much more common in males; Rett syndrome almost exclusively in females.",
    ageRelatedFeatures: "Syndrome-specific trajectory.",
    functionalImpact: "Determined by combined ASD and associated condition severity.",
    clinicalNotes: "Genetic evaluation essential. Code both ASD and associated condition. Multidisciplinary management required for complex presentations.",
    relatedDisorders: ["6A02","6A00"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A03',
    disorderName: 'Developmental Language Disorder (NOS)',
    category: 'Neurodevelopmental Disorders',
    description: "Persistent difficulties in acquisition and use of language not specified to a subtype, not explained by intellectual disability, hearing impairment, or neurological disorder.",
    essentialFeatures: ["Language difficulties below age expectations","Impaired functional communication","Not explained by other conditions"],
    boundaryWithNormality: "Persistent functional impairment distinguishes from normal language variation.",
    diagnosticRequirements: {
      required: ["Language difficulties"],
      supporting: ["Academic impact","Social communication impairment"],
      exclusions: ["Hearing impairment","Intellectual disability as primary"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"ASD includes qualitative social-pragmatic deficits"},{"code":"6A00","name":"Intellectual Developmental Disorder","distinction":"Global rather than specific language deficits"}],
    associatedFeatures: ["Reading difficulties","Social difficulties"],
    severitySpecifiers: [{"level":"Mild to Severe","description":"Specify subtype when pattern clarifies"}],
    courseSpecifiers: [],
    developmentalPresentation: "Variable; reassess subtype.",
    culturalConsiderations: "Cross-cultural assessment essential.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Reassess over time.",
    functionalImpact: "Academic and social impairment.",
    clinicalNotes: "Refer to speech-language pathologist. Reassess to specify subtype.",
    relatedDisorders: ["6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A03.0',
    disorderName: 'DLD – Predominantly Receptive',
    category: 'Neurodevelopmental Disorders',
    description: "DLD subtype with primary receptive language deficit — difficulty understanding spoken language — producing comprehension well below age expectations.",
    essentialFeatures: ["Receptive language below age expectations","Following instructions impaired","Comprehension of spoken language poor"],
    boundaryWithNormality: "Persistent comprehension deficits beyond expected developmental trajectory.",
    diagnosticRequirements: {
      required: ["Receptive language impairment"],
      supporting: ["Expressive difficulties secondary","Academic difficulties"],
      exclusions: ["Hearing impairment"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A03.1","name":"DLD Predominantly Expressive","distinction":"Comprehension intact"}],
    associatedFeatures: ["Behavioural problems","Academic failure"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Often identified when following instructions fails in school.",
    culturalConsiderations: "Assess in home language.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Persistent receptive deficits predict poorer academic outcomes.",
    functionalImpact: "Major academic impact; high risk of misdiagnosis as behaviour problem.",
    clinicalNotes: "Speech-language pathology referral. Hearing test. Structured language input at school.",
    relatedDisorders: ["6A03","6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A03.1',
    disorderName: 'DLD – Predominantly Expressive',
    category: 'Neurodevelopmental Disorders',
    description: "DLD subtype with primary expressive language deficit — difficulty producing language — with relatively preserved comprehension.",
    essentialFeatures: ["Expressive language below age expectations","Comprehension relatively intact","Sentence formulation difficulties"],
    boundaryWithNormality: "Expressive delay beyond expected catch-up.",
    diagnosticRequirements: {
      required: ["Expressive language impairment"],
      supporting: ["Sentence structure limited","Vocabulary restricted"],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A03.0","name":"DLD Predominantly Receptive","distinction":"Comprehension also impaired"}],
    associatedFeatures: ["Frustration","Social difficulties"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Late talker in toddlerhood.",
    culturalConsiderations: "Assess in home language.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Better prognosis than receptive DLD.",
    functionalImpact: "Academic and social impairment.",
    clinicalNotes: "Speech-language pathology referral. Encourage communication in low-pressure environments.",
    relatedDisorders: ["6A03","6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A03.2',
    disorderName: 'DLD – Mixed Receptive-Expressive',
    category: 'Neurodevelopmental Disorders',
    description: "DLD subtype with both receptive and expressive language deficits, representing the most impaired language disorder subtype.",
    essentialFeatures: ["Both receptive and expressive language below age expectations","Severe communication impairment"],
    boundaryWithNormality: "Clearly below age expectations across both input and output modalities.",
    diagnosticRequirements: {
      required: ["Receptive language impairment","Expressive language impairment"],
      supporting: ["Academic difficulties","Social communication impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate–Severe',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"Qualitative social communication deficits are broader in ASD"}],
    associatedFeatures: ["Academic failure","Behavioural problems","Social isolation"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Often identified in preschool; most severe presentation of DLD.",
    culturalConsiderations: "Cross-cultural assessment essential.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Poorest prognosis of DLD subtypes; persistent into adulthood.",
    functionalImpact: "Profound academic and social limitations.",
    clinicalNotes: "Intensive speech-language therapy. Educational support. Consider AAC if communication severely limited.",
    relatedDisorders: ["6A03","6A01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A03.3',
    disorderName: 'DLD – Social Communication Disorder (Pragmatic)',
    category: 'Neurodevelopmental Disorders',
    description: "DLD subtype characterised by persistent difficulties in the social use of verbal and nonverbal communication for social purposes, with normal structure and vocabulary but impaired pragmatic use.",
    essentialFeatures: ["Social communication impaired","Non-literal language misunderstood","Turn-taking difficulties","Narrative coherence impaired","Adequate grammar and vocabulary"],
    boundaryWithNormality: "Normal social communication variability excluded by persistent functional impairment.",
    diagnosticRequirements: {
      required: ["Pragmatic language difficulties"],
      supporting: ["Social communication impairment","Literal language interpretation"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02.0","name":"ASD","distinction":"ASD also has restricted interests and repetitive behaviours"}],
    associatedFeatures: ["Peer difficulties","Anxiety in social situations"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "May go undetected until school age.",
    culturalConsiderations: "Pragmatic norms are culturally defined.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Social difficulties worsen in adolescence.",
    functionalImpact: "Social and occupational participation impaired.",
    clinicalNotes: "Social communication therapy. Distinguish carefully from ASD. Treat comorbid anxiety.",
    relatedDisorders: ["6A03","6A02"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A04',
    disorderName: 'Developmental Learning Disorder',
    category: 'Neurodevelopmental Disorders',
    description: "Significant and persistent difficulties in learning academic skills (reading, writing, mathematics) that are substantially below those expected for chronological age, not explained by intellectual disability or sensory deficits.",
    essentialFeatures: ["Academic skill acquisition substantially below age expectations","Persistent despite adequate instruction","Not explained by intellectual disability or sensory deficits","Impacts academic functioning"],
    boundaryWithNormality: "Normal academic variation; disorder requires documented below-expected performance causing impairment.",
    diagnosticRequirements: {
      required: ["Academic skill deficit (reading, writing, or mathematics)"],
      supporting: ["Attention difficulties","Memory difficulties","Processing speed impairment"],
      exclusions: ["Intellectual disability accounting for deficits","Inadequate instruction"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent academic difficulty',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A60","name":"ADHD","distinction":"ADHD involves attention/hyperactivity; can coexist"},{"code":"6A00","name":"IDD","distinction":"Global rather than specific learning deficit"}],
    associatedFeatures: ["Low self-esteem","School avoidance","ADHD comorbidity","Anxiety"],
    severitySpecifiers: [{"level":"Mild","description":"Manageable with support; age-appropriate tasks achievable"},{"level":"Moderate","description":"Ongoing intensive support needed"},{"level":"Severe","description":"Unable to acquire skills without pervasive specialised instruction"}],
    courseSpecifiers: ["With impairment in reading (dyslexia)","With impairment in written expression","With impairment in mathematics (dyscalculia)"],
    developmentalPresentation: "Emerges as academic demands increase; often apparent by end of first grade.",
    culturalConsiderations: "Cross-linguistic assessment important; reading disorders vary across orthographies.",
    genderRelatedFeatures: "More frequently identified in males (possibly ascertainment bias).",
    ageRelatedFeatures: "Early identification and evidence-based instruction significantly improves outcomes.",
    functionalImpact: "Academic underachievement, reduced occupational choices, social and emotional sequelae.",
    clinicalNotes: "Comprehensive psychoeducational assessment. Evidence-based literacy instruction (phonics-based for dyslexia). ADHD must be assessed and treated concurrently.",
    relatedDisorders: ["6A60","6A01","6A03"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A05',
    disorderName: 'Developmental Motor Coordination Disorder (Dyspraxia)',
    category: 'Neurodevelopmental Disorders',
    description: "Significant impairment in the development of coordinated motor skills, manifesting as clumsiness, slowness, and inaccuracy in performance, substantially interfering with daily activities.",
    essentialFeatures: ["Motor coordination substantially below age expectations","Clumsiness and slowness of movement","Impairs daily activities (dressing, sports, handwriting)","Not due to intellectual disability or neurological disorder"],
    boundaryWithNormality: "Normal clumsiness in young children; disorder requires persistence and functional impairment.",
    diagnosticRequirements: {
      required: ["Motor coordination deficits"],
      supporting: ["Attention difficulties","Spatial awareness problems","Learning difficulties"],
      exclusions: ["Neurological disorder explaining motor deficits"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent developmental pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A02","name":"ASD","distinction":"Motor difficulties can coexist with ASD but not defining"},{"code":"6A60","name":"ADHD","distinction":"ADHD has motor restlessness rather than coordination deficit"}],
    associatedFeatures: ["ADHD comorbidity (50%)","DLD comorbidity","Dyslexia","Low self-esteem","Physical activity avoidance"],
    severitySpecifiers: [{"level":"Mild","description":"Manageable; affects complex motor tasks"},{"level":"Severe","description":"Severely impairs daily activities; significant school impact"}],
    courseSpecifiers: ["With DCD primarily","With associated ADHD"],
    developmentalPresentation: "Developmental motor delays; difficulty with self-care, sports, and handwriting in school years.",
    culturalConsiderations: "Cultural attitudes toward physical activity affect impact.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Coordination may improve with intervention but some difficulties persist in adulthood.",
    functionalImpact: "Impacts academic (handwriting), social (sports), and daily living activities.",
    clinicalNotes: "Refer to occupational therapist and physiotherapist. Task-oriented training is evidence-based. Address ADHD if present.",
    relatedDisorders: ["6A60","6A04","6A02"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A05.0',
    disorderName: 'Developmental Coordination Disorder – Mild',
    category: 'Neurodevelopmental Disorders',
    description: "Mild DCD where motor coordination deficits are present but manageable, with compensation possible in structured environments.",
    essentialFeatures: ["Mild motor coordination difficulties","Some impact on daily activities","Manageable with support"],
    boundaryWithNormality: "Clear evidence of below-age motor performance causing some impairment.",
    diagnosticRequirements: {
      required: ["Motor coordination deficits"],
      supporting: ["Handwriting difficulties"],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 1, severityLabel: 'Mild',
    },
    differentialDiagnoses: [{"code":"6A05.1","name":"DCD Moderate","distinction":"Greater functional impact"}],
    associatedFeatures: ["Low confidence in physical activities"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Apparent by school age.",
    culturalConsiderations: "Physical demands vary by culture and setting.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Good prognosis with early OT.",
    functionalImpact: "Mild impact on sport, handwriting.",
    clinicalNotes: "OT referral. Encourage participation in adapted activities.",
    relatedDisorders: ["6A05"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A05.1',
    disorderName: 'Developmental Coordination Disorder – Moderate',
    category: 'Neurodevelopmental Disorders',
    description: "Moderate DCD with significant difficulties in everyday motor tasks affecting self-care, academic performance, and social participation.",
    essentialFeatures: ["Significant motor coordination deficits","Daily activities substantially impaired","Handwriting poor; sports avoided"],
    boundaryWithNormality: "Clearly below age expectations with significant functional impairment.",
    diagnosticRequirements: {
      required: ["Motor coordination deficits"],
      supporting: ["Handwriting impaired","Self-care difficulties","Sports avoidance"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A05.0","name":"DCD Mild","distinction":"Less functional impairment"},{"code":"6A05.2","name":"DCD Severe","distinction":"Greater impairment"}],
    associatedFeatures: ["Social withdrawal from physical activities","Low self-esteem"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Apparent in early school years.",
    culturalConsiderations: "Physical demands vary.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "OT improves function.",
    functionalImpact: "Moderate impact on academic, self-care, and social activities.",
    clinicalNotes: "OT with task-specific training. Consider keyboard use for handwriting difficulties.",
    relatedDisorders: ["6A05"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A05.2',
    disorderName: 'Developmental Coordination Disorder – Severe',
    category: 'Neurodevelopmental Disorders',
    description: "Severe DCD with pervasive motor coordination deficits affecting most daily activities, requiring ongoing substantial support.",
    essentialFeatures: ["Pervasive motor coordination deficits","Most daily activities severely impaired","Safety concerns in some activities"],
    boundaryWithNormality: "Obvious pervasive impairment.",
    diagnosticRequirements: {
      required: ["Motor coordination deficits"],
      supporting: ["Self-care impaired","Academic motor tasks impaired","Safety risk activities avoided"],
      exclusions: [],
      minRequired: 1, minSupporting: 2,
      minDurationDays: 365, durationLabel: 'Persistent',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A05.1","name":"DCD Moderate","distinction":"Less pervasive impairment"}],
    associatedFeatures: ["High anxiety","Social isolation","Dependence for self-care tasks"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Obvious from toddlerhood.",
    culturalConsiderations: "Cultural expectation variation.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "May persist significantly into adulthood.",
    functionalImpact: "Pervasive impairment in all motor domains.",
    clinicalNotes: "Intensive OT and PT. Adaptive strategies. Assistive technology for academic tasks.",
    relatedDisorders: ["6A05"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A06',
    disorderName: 'Attention Deficit Disorder Without Hyperactivity',
    category: 'Neurodevelopmental Disorders',
    description: "Persistent and impairing inattention that does not meet criteria for ADHD due to absence of significant hyperactivity-impulsivity component, or represents a subthreshold or clinically distinct presentation.",
    essentialFeatures: ["Persistent inattention","No significant hyperactivity or impulsivity","Onset before age 12","Impairs at least two settings"],
    boundaryWithNormality: "Normal distractibility; disorder requires pervasive inattention causing functional impairment.",
    diagnosticRequirements: {
      required: ["Attention deficit"],
      supporting: ["Concentration reduced","Memory impairment","Social withdrawal","Organisational difficulties"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months, onset <age 12',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A60","name":"ADHD Predominantly Inattentive","distinction":"ADHD criteria fully met"},{"code":"6A70","name":"MDD","distinction":"Inattention due to depression"},{"code":"6B00","name":"GAD","distinction":"Worry-driven concentration difficulties"}],
    associatedFeatures: ["Academic underachievement","Forgetfulness","Daydreaming","Slow processing speed"],
    severitySpecifiers: [{"level":"Mild","description":"Manageable with support"},{"level":"Moderate","description":"Significant academic impact"}],
    courseSpecifiers: ["With academic difficulties","With anxiety"],
    developmentalPresentation: "Girls more commonly present with inattentive pattern; often later diagnosed.",
    culturalConsiderations: "Academic system demands influence recognition.",
    genderRelatedFeatures: "This inattentive-only presentation more common or more readily identified in females.",
    ageRelatedFeatures: "May be recognised late in school career when demands exceed capacity.",
    functionalImpact: "Academic underachievement; potential occupational impact.",
    clinicalNotes: "Consider ADHD scale to confirm; rule out depression and anxiety. Behavioural strategies and academic accommodations first-line. Medication if indicated.",
    relatedDisorders: ["6A60","6A70","6B00"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A0Z',
    disorderName: 'Neurodevelopmental Disorder, Unspecified',
    category: 'Neurodevelopmental Disorders',
    description: "Used when the presentation meets general criteria for a neurodevelopmental disorder but specific subtype cannot be determined.",
    essentialFeatures: ["Neurodevelopmental features present","Onset during developmental period","Specific subtype not determinable"],
    boundaryWithNormality: "Requires clear evidence of clinically significant neurodevelopmental impairment.",
    diagnosticRequirements: {
      required: ["Neurodevelopmental impairment"],
      supporting: ["Intellectual difficulties","Communication difficulties","Motor difficulties"],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 365, durationLabel: 'Since developmental period',
      minSeverity: 2, severityLabel: 'Variable',
    },
    differentialDiagnoses: [{"code":"6A00","name":"IDD","distinction":"Specify when pattern clarifies"},{"code":"6A02","name":"ASD","distinction":"Specify when pattern clarifies"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess to specify.",
    functionalImpact: "Variable based on nature of impairment.",
    clinicalNotes: "Reassess to determine specific subtype. Do not delay intervention pending clarification.",
    relatedDisorders: ["6A00","6A02","6A60"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A20.0',
    disorderName: 'Schizoaffective Disorder – Depressive Type',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Schizoaffective disorder where the mood component consists of major depressive episodes concurrent with psychotic symptoms meeting criteria for schizophrenia. Significant depressive episodes with psychosis throughout the illness.",
    essentialFeatures: ["Psychotic symptoms meeting schizophrenia criteria","Concurrent major depressive episodes","Depressive symptoms prominent throughout illness","Not better explained by mood disorder with psychotic features"],
    boundaryWithNormality: "Clear psychotic and depressive features; boundary with psychotic depression important.",
    diagnosticRequirements: {
      required: ["Auditory hallucinations or delusions","Depressed mood"],
      supporting: ["Delusions","Disorganised speech","Negative symptoms","Social withdrawal","Hopelessness","Anhedonia"],
      exclusions: ["Substance-induced psychosis"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 30, durationLabel: '≥1 month psychotic symptoms',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A00","name":"Schizophrenia","distinction":"No significant mood component in schizophrenia"},{"code":"6A70","name":"MDD with psychotic features","distinction":"Psychosis only during depressive episodes in MDD"}],
    associatedFeatures: ["Suicidal risk elevated","Cognitive impairment","Social isolation"],
    severitySpecifiers: [{"level":"Severe","description":"Significant psychosis and depression causing major functional impairment"}],
    courseSpecifiers: ["With prominent negative symptoms","In partial remission"],
    developmentalPresentation: "Onset typically late adolescence to young adulthood.",
    culturalConsiderations: "Psychotic content often culturally influenced.",
    genderRelatedFeatures: "Depressive type more common in women.",
    ageRelatedFeatures: "Later onset than bipolar type; worse prognosis than pure mood disorders.",
    functionalImpact: "Severe impairment in social, occupational, and self-care domains.",
    clinicalNotes: "Antipsychotic plus antidepressant. Monitor suicide risk closely. Psychosocial rehabilitation. Regular mood monitoring.",
    relatedDisorders: ["6A00","6A20","6A70"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A20.1',
    disorderName: 'Schizoaffective Disorder – Bipolar Type',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Schizoaffective disorder where the mood component consists of manic or mixed episodes concurrent with psychotic symptoms. Elevated mood, grandiosity, and psychosis occur together throughout the illness course.",
    essentialFeatures: ["Psychotic symptoms meeting schizophrenia criteria","Concurrent manic or mixed episodes","Elevated mood or grandiosity prominent throughout illness","Not fully explained by bipolar disorder alone"],
    boundaryWithNormality: "Clear mania plus psychosis; boundary with bipolar disorder with psychotic features essential.",
    diagnosticRequirements: {
      required: ["Auditory hallucinations or delusions","Euphoria or grandiosity"],
      supporting: ["Disorganised speech","Delusions","Flight of ideas","Pressured speech","Decreased sleep"],
      exclusions: ["Substance-induced psychosis"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 7, durationLabel: 'Manic episode ≥7 days with psychosis',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A80","name":"Bipolar I with psychosis","distinction":"Psychosis only during mood episodes in bipolar disorder"},{"code":"6A00","name":"Schizophrenia","distinction":"No significant mood component in schizophrenia"}],
    associatedFeatures: ["High energy","Impulsivity","Insight impaired","Social disinhibition"],
    severitySpecifiers: [],
    courseSpecifiers: ["With prominent manic features","With mixed features"],
    developmentalPresentation: "Typically young adult onset.",
    culturalConsiderations: "Grandiosity content may be culturally influenced.",
    genderRelatedFeatures: "Bipolar type somewhat more common in males.",
    ageRelatedFeatures: "Better prognosis than depressive type.",
    functionalImpact: "Severe impairment during episodes; better inter-episode functioning than depressive type.",
    clinicalNotes: "Mood stabiliser plus antipsychotic. Lithium or valproate. Psychoeducation for patient and family.",
    relatedDisorders: ["6A00","6A20","6A80"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A20.2',
    disorderName: 'Schizoaffective Disorder – Mixed Type',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Schizoaffective disorder with both depressive and manic/hypomanic episodes occurring concurrently with psychotic symptoms throughout the illness, not fitting the purely depressive or bipolar subtype.",
    essentialFeatures: ["Psychotic symptoms meeting schizophrenia criteria","Both depressive and manic mood components prominent","Mixed affective and psychotic presentation"],
    boundaryWithNormality: "Complex mixed presentation; careful longitudinal assessment required.",
    diagnosticRequirements: {
      required: ["Auditory hallucinations or delusions","Both depressed and elevated mood episodes"],
      supporting: ["Disorganised thinking","Negative symptoms","Cognitive impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: '≥1 month',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A20.0","name":"Schizoaffective Depressive type","distinction":"Primarily depressive mood component"},{"code":"6A20.1","name":"Schizoaffective Bipolar type","distinction":"Primarily manic mood component"}],
    associatedFeatures: ["Complex clinical presentation","Rapid mood cycling","High suicide risk"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Complex longitudinal course.",
    culturalConsiderations: "Cultural influences on both psychotic and mood content.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "May become clearer over time; longitudinal assessment critical.",
    functionalImpact: "Severe impairment; complex treatment needs.",
    clinicalNotes: "Mood stabiliser plus antipsychotic essential. Multidisciplinary team. Regular reassessment of mood and psychotic components.",
    relatedDisorders: ["6A20","6A20.0","6A20.1"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A22',
    disorderName: 'Schizotypal Disorder',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Persistent pattern of perceptual distortions, odd thinking and speech, inappropriate affect, and eccentric behaviour with discomfort in close relationships, falling on the schizophrenia spectrum without meeting full psychotic criteria.",
    essentialFeatures: ["Ideas of reference","Odd beliefs or magical thinking","Unusual perceptual experiences","Odd thinking and speech","Suspiciousness or paranoid ideation","Inappropriate or constricted affect","Behaviour odd, eccentric, or peculiar","Social anxiety that does not diminish with familiarity"],
    boundaryWithNormality: "Distinguished from schizoid personality by perceptual distortions and quasi-psychotic ideas; from schizophrenia by absence of frank psychosis.",
    diagnosticRequirements: {
      required: ["Odd beliefs or perceptual disturbances","Social and interpersonal deficits"],
      supporting: ["Ideas of reference","Magical thinking","Paranoid ideation","Odd speech"],
      exclusions: ["Full psychotic episodes (use schizophrenia)"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 730, durationLabel: 'Persistent pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A00","name":"Schizophrenia","distinction":"No frank psychosis in schizotypal disorder"},{"code":"6D11","name":"Schizoid Personality Disorder","distinction":"Schizoid lacks perceptual distortions"}],
    associatedFeatures: ["Social isolation","Brief psychotic episodes under stress","Depression","Anxiety"],
    severitySpecifiers: [],
    courseSpecifiers: ["With transient psychotic episodes","With prominent negative features"],
    developmentalPresentation: "Typically emerges in early adulthood; childhood precursors common.",
    culturalConsiderations: "Magical thinking and odd beliefs vary enormously across cultures.",
    genderRelatedFeatures: "More common in males.",
    ageRelatedFeatures: "Stable course in most; minority develop full schizophrenia.",
    functionalImpact: "Social and occupational impairment common; independent living usually maintained.",
    clinicalNotes: "Low-dose antipsychotics may help perceptual distortions. CBT for paranoia. Supportive psychotherapy for social difficulties.",
    relatedDisorders: ["6A00","6A24","6D11"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A24',
    disorderName: 'Acute and Transient Psychotic Disorder',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Acute-onset psychotic disorder lasting less than 3 months with sudden onset, variable symptom pattern, and full return to premorbid functioning. Characterised by rapidly shifting and variable delusions, hallucinations, and perceptual disturbances.",
    essentialFeatures: ["Acute onset (within 2 weeks)","Delusions, hallucinations, or disorganised speech","Lasts less than 3 months","Full return to premorbid functioning","Not due to substance or medical cause"],
    boundaryWithNormality: "Clear frank psychosis distinguishes from acute stress reaction or dissociative states.",
    diagnosticRequirements: {
      required: ["Delusions or hallucinations"],
      supporting: ["Disorganised speech","Emotional instability","Perplexity","Rapid symptom change"],
      exclusions: ["Substance-induced psychosis","Medical cause"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 1, durationLabel: '1 day to <3 months, rapid onset',
      minSeverity: 3, severityLabel: 'Severe (acute)',
    },
    differentialDiagnoses: [{"code":"6A00","name":"Schizophrenia","distinction":"Schizophrenia ≥1 month active psychosis; no full remission"},{"code":"6A80","name":"Bipolar I with psychosis","distinction":"Manic episode context in bipolar"},{"code":"6B43","name":"Acute Stress Reaction","distinction":"No frank psychosis in stress reaction"}],
    associatedFeatures: ["Stress precipitant often present","Good premorbid functioning","Emotional turmoil","Rapid fluctuation"],
    severitySpecifiers: [],
    courseSpecifiers: ["With associated acute stress (reactive psychosis)","Without identified stressor"],
    developmentalPresentation: "Can occur at any age; more common in young adults. Better prognosis in adolescents.",
    culturalConsiderations: "May be confused with culturally sanctioned trance states; careful cultural formulation needed.",
    genderRelatedFeatures: "More common in women in some cultures (culture-bound variants).",
    ageRelatedFeatures: "Good prognosis; full recovery expected. Small risk of later schizophrenia.",
    functionalImpact: "Severe during episode; full functional recovery expected.",
    clinicalNotes: "Short-term antipsychotic medication during acute phase. Hospitalisation often required. Monitor for transition to schizophrenia. Explore and address psychosocial stressors.",
    relatedDisorders: ["6A00","6A20","6A80"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A25',
    disorderName: 'Delusional Disorder',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Presence of one or more delusions for ≥1 month in the absence of prominent hallucinations, disorganised speech, or negative symptoms of schizophrenia. Functioning outside the delusional system is typically not impaired.",
    essentialFeatures: ["Non-bizarre or bizarre delusions ≥1 month","No prominent hallucinations","No prominent disorganised speech or behaviour","Functioning generally preserved outside delusion system"],
    boundaryWithNormality: "Distinguished from strongly held cultural or religious beliefs by fixedness, irrationality, and functional impact.",
    diagnosticRequirements: {
      required: ["Persistent delusions"],
      supporting: ["Ideas of reference","Suspiciousness","Jealousy"],
      exclusions: ["Prominent hallucinations","Disorganised speech","Negative symptoms"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 30, durationLabel: '≥1 month',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A00","name":"Schizophrenia","distinction":"Schizophrenia has prominent hallucinations and negative symptoms"},{"code":"6A22","name":"Schizotypal Disorder","distinction":"Schizotypal has odd beliefs but not fixed delusions"}],
    associatedFeatures: ["Irritability","Social isolation","Mood disturbance secondary to delusions","Occasionally dangerous behaviour"],
    severitySpecifiers: [],
    courseSpecifiers: ["Erotomanic type","Grandiose type","Jealous type","Persecutory type","Somatic type","Mixed type"],
    developmentalPresentation: "Typically middle age; onset in young adults less common.",
    culturalConsiderations: "Content of delusions reflects cultural context; beliefs must be assessed for cultural plausibility.",
    genderRelatedFeatures: "Jealous type more common in men; erotomanic more in women.",
    ageRelatedFeatures: "Course generally chronic; significant morbidity in persecutory type.",
    functionalImpact: "Often localised to delusional domain; social relationships strained.",
    clinicalNotes: "Antipsychotics have modest effect. Therapeutic alliance crucial. CBT shows some evidence. Address safety concerns in persecutory type.",
    relatedDisorders: ["6A00","6A22"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A2Z',
    disorderName: 'Schizophrenia Spectrum Disorder, Unspecified',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Used when clinical features suggest a schizophrenia spectrum disorder but a specific diagnosis cannot be determined with available information.",
    essentialFeatures: ["Psychotic features present","Schizophrenia spectrum pattern suggested","Specific diagnosis not determinable"],
    boundaryWithNormality: "Clear psychotic features exclude normal variation.",
    diagnosticRequirements: {
      required: ["Psychotic symptoms (hallucinations or delusions)"],
      supporting: ["Disorganised thinking","Negative symptoms"],
      exclusions: ["Substance-induced psychosis confirmed"],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 1, durationLabel: 'Variable',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A00","name":"Schizophrenia","distinction":"Specify when criteria clearly met"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural formulation essential for psychotic presentations.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess when more information available.",
    functionalImpact: "Variable.",
    clinicalNotes: "Begin antipsychotic treatment while clarifying diagnosis. Monitor closely. Regular reassessment.",
    relatedDisorders: ["6A00","6A20","6A24"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A40',
    disorderName: 'Catatonia Associated with Another Mental Disorder',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Catatonia occurring in the context of another mental disorder (most commonly mood disorders, schizophrenia, or neurodevelopmental disorders), characterised by psychomotor disturbances ranging from stupor to agitation.",
    essentialFeatures: ["Stupor, catalepsy, waxy flexibility, mutism","Negativism, posturing, mannerisms","Stereotypy, agitation not influenced by stimuli","Grimacing, echolalia, echopraxia","Occurring in context of established mental disorder"],
    boundaryWithNormality: "Unambiguous psychomotor disturbance; no normal variation boundary.",
    diagnosticRequirements: {
      required: ["Catatonic features (stupor, rigidity, or agitation)","Associated mental disorder present"],
      supporting: ["Mutism","Posturing","Echopraxia","Waxy flexibility"],
      exclusions: ["Medical cause of catatonia"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Variable (hours to days)',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A41","name":"Substance-induced catatonia","distinction":"Substance cause identified"},{"code":"6A42","name":"Secondary catatonia","distinction":"Medical cause identified"}],
    associatedFeatures: ["Nutritional and hydration risk","Medical complications","Underlying disorder features"],
    severitySpecifiers: [{"level":"Mild","description":"2–3 catatonic features"},{"level":"Severe","description":"Full catatonic stupor with medical risk"}],
    courseSpecifiers: ["Associated with schizophrenia","Associated with mood disorder","Associated with ASD"],
    developmentalPresentation: "Can occur at any age; children more commonly associated with medical or ASD context.",
    culturalConsiderations: "Catatonia presentations vary; culture-bound stupor states must be differentiated.",
    genderRelatedFeatures: "No significant gender difference.",
    ageRelatedFeatures: "Malignant catatonia more common in young adults.",
    functionalImpact: "Severe functional impairment during episode; risk of medical complications.",
    clinicalNotes: "Emergency: check vitals, temperature. Lorazepam trial is first-line. ECT for refractory catatonia. Treat underlying disorder. Discontinue dopamine blockers if neuroleptic malignant syndrome suspected.",
    relatedDisorders: ["6A00","6A70","6A80"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A41',
    disorderName: 'Catatonia Induced by Substances or Medications',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Catatonic syndrome directly caused by a substance or medication (e.g., PCP, stimulants, steroids, antipsychotic withdrawal), not better explained by an independent mental or medical disorder.",
    essentialFeatures: ["Catatonic features developing during or shortly after substance use or withdrawal","Temporal relationship to substance confirmed","Not better explained by primary catatonic syndrome"],
    boundaryWithNormality: "Unambiguous psychomotor disturbance.",
    diagnosticRequirements: {
      required: ["Catatonic features","Substance or medication temporal link"],
      supporting: ["Known catatogenic substance exposure","Drug screen positive"],
      exclusions: ["Independent catatonic disorder"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Substance-related time course',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A40","name":"Catatonia with mental disorder","distinction":"No substance link"},{"code":"6A42","name":"Secondary medical catatonia","distinction":"Medical rather than substance cause"}],
    associatedFeatures: ["Signs of intoxication or withdrawal","Medical complications"],
    severitySpecifiers: [],
    courseSpecifiers: ["With intoxication","With withdrawal"],
    developmentalPresentation: "Any age depending on substance exposure.",
    culturalConsiderations: "Substance use patterns culturally variable.",
    genderRelatedFeatures: "Variable by substance type.",
    ageRelatedFeatures: "Stimulant-induced more in young adults.",
    functionalImpact: "Severe; medical emergency potential.",
    clinicalNotes: "Identify and remove causative substance/medication. Lorazepam first-line. Monitor for neuroleptic malignant syndrome. Supportive care for withdrawal states.",
    relatedDisorders: ["6A40","6A42"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A42',
    disorderName: 'Secondary Catatonia Syndrome',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Catatonia caused by a medical condition (e.g., encephalitis, autoimmune disorder, metabolic disturbance, CNS pathology) rather than a primary psychiatric disorder.",
    essentialFeatures: ["Catatonic features","Identified medical condition as cause","Features temporally linked to medical condition","Not due to primary psychiatric disorder"],
    boundaryWithNormality: "Unambiguous psychomotor disturbance with identified medical cause.",
    diagnosticRequirements: {
      required: ["Catatonic features","Known medical aetiology"],
      supporting: ["Medical investigations abnormal","Fever in malignant catatonia","Neurological signs"],
      exclusions: ["Primary psychiatric catatonia"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Medical condition time course',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A40","name":"Catatonia with mental disorder","distinction":"No identified medical cause"},{"code":"6A41","name":"Substance-induced catatonia","distinction":"Substance rather than medical cause"}],
    associatedFeatures: ["Fever (malignant catatonia)","Autonomic instability","Elevated CK","Encephalopathy"],
    severitySpecifiers: [{"level":"Malignant (NMS)","description":"Hyperthermia, autonomic instability, severe rigidity — medical emergency"}],
    courseSpecifiers: ["With encephalitis","With metabolic cause","With NMS"],
    developmentalPresentation: "Anti-NMDA receptor encephalitis common cause in young females.",
    culturalConsiderations: "Medical workup must not be delayed for cultural reasons.",
    genderRelatedFeatures: "Anti-NMDA receptor encephalitis more common in young females.",
    ageRelatedFeatures: "Any age; encephalitic cause more common in young adults.",
    functionalImpact: "Medical emergency; life-threatening potential.",
    clinicalNotes: "EMERGENCY: admit, medical workup (EEG, CSF, autoimmune panel, metabolic screen). Lorazepam and ECT. Treat underlying condition. Do NOT give antipsychotics if NMS suspected.",
    relatedDisorders: ["6A40","6A41"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A4Z',
    disorderName: 'Catatonia, Unspecified',
    category: 'Schizophrenia Spectrum Disorders',
    description: "Catatonic syndrome where the underlying cause (psychiatric, substance, or medical) cannot be determined with available information.",
    essentialFeatures: ["Catatonic features present","Cause not yet determinable"],
    boundaryWithNormality: "Unambiguous psychomotor disturbance.",
    diagnosticRequirements: {
      required: ["Catatonic features"],
      supporting: ["Stupor","Rigidity","Mutism","Posturing"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Variable',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A40","name":"Catatonia with mental disorder","distinction":"Specify when cause determined"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Medical and cultural differential broad.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Any age.",
    functionalImpact: "Severe; medical risk.",
    clinicalNotes: "Treat symptomatically with lorazepam while cause is urgently investigated. Do not delay medical workup.",
    relatedDisorders: ["6A40","6A41","6A42"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A60.0',
    disorderName: 'Bipolar I Disorder – Current Manic Episode',
    category: 'Mood Disorders',
    description: "Bipolar I disorder presenting with a current manic episode: persistently elevated, expansive, or irritable mood with increased energy/activity for ≥7 days requiring hospitalisation or with psychotic features.",
    essentialFeatures: ["Current manic episode ≥7 days","Elevated, expansive, or irritable mood","Increased energy and goal-directed activity","Impaired insight","Requires hospitalisation or has psychotic features"],
    boundaryWithNormality: "Clearly pathological; mania distinguished from happiness by severity, duration, and functional impairment.",
    diagnosticRequirements: {
      required: ["Euphoria or irritability (manic intensity)"],
      supporting: ["Grandiosity","Decreased need for sleep","Pressured speech","Flight of ideas","Distractibility","Increased activity","Reckless behaviour"],
      exclusions: [],
      minRequired: 1, minSupporting: 3,
      minDurationDays: 7, durationLabel: 'Manic episode ≥7 days',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A60.1","name":"Bipolar I current depressive","distinction":"Depressive rather than manic current episode"},{"code":"6A80","name":"Bipolar I general","distinction":"Specify current episode state"}],
    associatedFeatures: ["Psychotic features possible","Hospitalisation often required","Safety risk (financial, sexual, impulsivity)"],
    severitySpecifiers: [{"level":"Severe","description":"Manic episode with significant impairment or psychosis"}],
    courseSpecifiers: ["With psychotic features","Without psychotic features"],
    developmentalPresentation: "First manic episode typically in late teens to 20s.",
    culturalConsiderations: "Grandiosity content culturally shaped; assess within cultural context.",
    genderRelatedFeatures: "Equal prevalence; first episode more often manic in men.",
    ageRelatedFeatures: "Earlier onset associated with more severe course.",
    functionalImpact: "Major impairment during episode; significant risk of dangerous behaviour.",
    clinicalNotes: "Hospitalise if safety risk. Antimanic medications (lithium, valproate, olanzapine). Antidepressants contraindicated in mania. Psychoeducation essential.",
    relatedDisorders: ["6A60","6A80","6A60.1"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A60.1',
    disorderName: 'Bipolar I Disorder – Current Depressive Episode',
    category: 'Mood Disorders',
    description: "Bipolar I disorder presenting with a current major depressive episode, with established history of at least one prior manic episode.",
    essentialFeatures: ["Current major depressive episode","Prior manic episode confirmed in history","Depressive episode meets MDD criteria"],
    boundaryWithNormality: "Distinguished from unipolar depression by confirmed manic history.",
    diagnosticRequirements: {
      required: ["Depressed mood","Anhedonia"],
      supporting: ["Hopelessness","Insomnia","Hypersomnia","Appetite change","Suicidal ideation","Concentration difficulties"],
      exclusions: [],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 14, durationLabel: 'Depressive episode ≥2 weeks',
      minSeverity: 2, severityLabel: 'Moderate–Severe',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"No prior manic history in MDD"},{"code":"6A60.0","name":"Bipolar I current manic episode","distinction":"Different pole"}],
    associatedFeatures: ["Suicidal risk elevated in bipolar depression","Hypersomnia and psychomotor retardation more common","Agitation more common than pure MDD"],
    severitySpecifiers: [{"level":"Mild to Severe","description":"Specify severity of depressive episode"}],
    courseSpecifiers: ["With mixed features","With melancholic features","With psychotic features"],
    developmentalPresentation: "Depressive phases often predominant over lifetime.",
    culturalConsiderations: "Somatic presentation common in some cultures.",
    genderRelatedFeatures: "Women spend more time in depressive phases.",
    ageRelatedFeatures: "Older adults may have more cognitive features.",
    functionalImpact: "Significant functional impairment; elevated suicide risk.",
    clinicalNotes: "CRITICAL: Do NOT use antidepressant monotherapy in bipolar depression (risk of switching). Quetiapine or lamotrigine preferred. Assess suicidality. Lithium has anti-suicidal evidence.",
    relatedDisorders: ["6A60","6A80","6A70"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A60.2',
    disorderName: 'Bipolar I Disorder – Mixed Episode',
    category: 'Mood Disorders',
    description: "Bipolar I disorder with a mixed state featuring rapidly alternating or simultaneously present manic and depressive symptoms, associated with high distress, dysphoria, and suicidal risk.",
    essentialFeatures: ["Simultaneous presence of manic and depressive symptoms","Elevated and depressed mood concurrently or rapidly alternating","High suicidal risk","Significant distress and dysfunction"],
    boundaryWithNormality: "Unambiguous pathological mixed state.",
    diagnosticRequirements: {
      required: ["Euphoria or irritability","Depressed mood"],
      supporting: ["Suicidal ideation","Dysphoria","Agitation","Racing thoughts","Insomnia"],
      exclusions: [],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 7, durationLabel: '≥7 days of mixed features',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A60.0","name":"Bipolar I manic episode","distinction":"No significant depressive features"},{"code":"6A60.1","name":"Bipolar I depressive episode","distinction":"No significant manic features"}],
    associatedFeatures: ["Highest suicide risk of all bipolar presentations","Dysphoric agitation","Impulsivity"],
    severitySpecifiers: [{"level":"Severe","description":"High distress, suicidal risk, impaired function"}],
    courseSpecifiers: ["With prominent suicidal ideation"],
    developmentalPresentation: "May present in adolescence; mixed states more common in bipolar II.",
    culturalConsiderations: "Emotional dysregulation in cultural context.",
    genderRelatedFeatures: "Mixed states more common in women.",
    ageRelatedFeatures: "Mixed states increase with illness duration.",
    functionalImpact: "Severe; highest suicide risk in bipolar spectrum.",
    clinicalNotes: "Suicide risk assessment URGENT. Avoid antidepressants — worsen mixed states. Valproate or atypical antipsychotics preferred. Hospitalisation often required.",
    relatedDisorders: ["6A60","6A60.0","6A60.1"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A61',
    disorderName: 'Bipolar Type II Disorder',
    category: 'Mood Disorders',
    description: "Characterised by at least one major depressive episode and at least one hypomanic episode (≥4 days) without any manic episodes. Depression predominates the illness course.",
    essentialFeatures: ["At least one hypomanic episode (≥4 days)","At least one major depressive episode","No manic episodes","Never required hospitalisation for elevated mood","Significant functional impairment"],
    boundaryWithNormality: "Hypomania must represent a clear change from usual functioning; mood elevation must be observable by others.",
    diagnosticRequirements: {
      required: ["Depressed mood or anhedonia","Prior hypomanic episode"],
      supporting: ["Irritability during hypomania","Decreased need for sleep","Increased goal-directed activity","Racing thoughts"],
      exclusions: ["Prior manic episode (this makes it Bipolar I)"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 4, durationLabel: 'Hypomanic ≥4 days; depressive ≥2 weeks',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A80","name":"Bipolar I","distinction":"Bipolar I has manic episodes; hospitalisation required"},{"code":"6A70","name":"MDD","distinction":"MDD has no hypomanic history"},{"code":"6A82","name":"Cyclothymic Disorder","distinction":"Cyclothymia never reaches full depressive or hypomanic thresholds"}],
    associatedFeatures: ["High misdiagnosis as MDD","Significant depressive burden","Suicidal risk (higher than Bipolar I in some studies)","Rapid cycling more common"],
    severitySpecifiers: [{"level":"Depressive phase","description":"Moderate to severe"},{"level":"Hypomanic phase","description":"Mild elevation; not hospitalised"}],
    courseSpecifiers: ["With rapid cycling","With anxious distress","With seasonal pattern"],
    developmentalPresentation: "Often first presents with depression; hypomanic episodes recognised retrospectively.",
    culturalConsiderations: "Hypomania may be positively perceived in some cultures (productivity, creativity).",
    genderRelatedFeatures: "More equal gender distribution than Bipolar I; women more often have rapid cycling.",
    ageRelatedFeatures: "Depression often worsens over time; cognitive deficits emerge.",
    functionalImpact: "Significant depressive burden; occupational and relationship impairment.",
    clinicalNotes: "Avoid antidepressant monotherapy. Quetiapine for depression. Lamotrigine for maintenance. Screen all recurrent depression patients for hypomanic history.",
    relatedDisorders: ["6A80","6A70","6A82"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A62',
    disorderName: 'Cyclothymic Disorder',
    category: 'Mood Disorders',
    description: "Chronic fluctuating mood disorder with numerous periods of hypomanic symptoms and depressive symptoms, for ≥2 years, that do not meet full criteria for a major depressive or manic episode. Mood is never stable for >2 months.",
    essentialFeatures: ["Numerous hypomanic symptom periods","Numerous depressive symptom periods","Duration ≥2 years (≥1 year in children/adolescents)","Never meets full criteria for mood episode","Symptoms present more days than not"],
    boundaryWithNormality: "Distinguished from normal mood variability by persistence, cycling nature, and functional impact.",
    diagnosticRequirements: {
      required: ["Mood swings","Depressed mood"],
      supporting: ["Mild euphoria","Irritability","Insomnia","Hypersomnia","Energy fluctuations","Concentration difficulties"],
      exclusions: ["Prior manic, hypomanic, or major depressive episode"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 730, durationLabel: '≥2 years of cycling',
      minSeverity: 1, severityLabel: 'Mild–Moderate',
    },
    differentialDiagnoses: [{"code":"6A61","name":"Bipolar II","distinction":"Bipolar II meets full criteria for hypomanic and/or depressive episodes"},{"code":"6D10","name":"Borderline Personality Disorder","distinction":"BPD has affective instability driven by interpersonal context; identity disturbance"}],
    associatedFeatures: ["Relationship difficulties","Occupational instability","Increased risk of progressing to Bipolar I or II (up to 30%)"],
    severitySpecifiers: [],
    courseSpecifiers: ["With anxious distress","Evolving to Bipolar I or II"],
    developmentalPresentation: "Often begins in adolescence or early adulthood; may be precursor to bipolar disorder.",
    culturalConsiderations: "Temperamental mood variability culturally normalised in some contexts.",
    genderRelatedFeatures: "Equally common in men and women.",
    ageRelatedFeatures: "15–50% progress to full bipolar disorder over time.",
    functionalImpact: "Chronic occupational and relationship instability; significant quality of life impact.",
    clinicalNotes: "Monitor for mood escalation. Mood stabilisers may be used. Psychotherapy (CBT, interpersonal rhythm therapy). Lifestyle stabilisation (sleep, exercise).",
    relatedDisorders: ["6A61","6A80","6D10"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6A70.0',
    disorderName: 'Mild Depressive Episode',
    category: 'Mood Disorders',
    description: "A depressive episode meeting minimum diagnostic criteria with symptoms causing some distress but not preventing the individual from continuing most daily activities.",
    essentialFeatures: ["Depressed mood or anhedonia","At least 5 depressive symptoms","Some functional impairment","Activities continue with effort"],
    boundaryWithNormality: "Must represent a clear change from baseline; subclinical sadness is excluded.",
    diagnosticRequirements: {
      required: ["Depressed mood or anhedonia"],
      supporting: ["Insomnia","Concentration difficulties","Fatigue","Appetite change"],
      exclusions: ["Euphoria"],
      minRequired: 1, minSupporting: 2,
      minDurationDays: 14, durationLabel: '≥2 weeks',
      minSeverity: 1, severityLabel: 'Mild',
    },
    differentialDiagnoses: [{"code":"6A70.1","name":"Moderate depressive episode","distinction":"Greater symptom burden and impairment"},{"code":"6A73","name":"Dysthymia","distinction":"Dysthymia is chronic and subthreshold for 2+ years"}],
    associatedFeatures: ["Mild anxiety","Mild somatic complaints","Work performance reduced"],
    severitySpecifiers: [{"level":"Mild","description":"5 symptoms; functions with effort"}],
    courseSpecifiers: ["With somatic symptoms","Without somatic symptoms"],
    developmentalPresentation: "Children may present with irritability rather than sadness.",
    culturalConsiderations: "Somatic symptoms may predominate in some cultures.",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Mild episodes at risk of escalating; monitor closely.",
    functionalImpact: "Mild impairment; work and relationships affected but maintained.",
    clinicalNotes: "Psychotherapy (CBT, BA) first-line for mild depression. Monitor for worsening. Exercise has evidence base.",
    relatedDisorders: ["6A70","6A70.1","6A73"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A70.1',
    disorderName: 'Moderate Depressive Episode',
    category: 'Mood Disorders',
    description: "Depressive episode with significant symptoms causing notable difficulty continuing activities; most areas of functioning are affected.",
    essentialFeatures: ["Depressed mood or anhedonia","Several depressive symptoms of significant intensity","Notable difficulty with daily activities","Most activities continued only with difficulty"],
    boundaryWithNormality: "Clear functional impairment distinguishes from mild episode.",
    diagnosticRequirements: {
      required: ["Depressed mood or anhedonia"],
      supporting: ["Hopelessness","Insomnia","Appetite disturbance","Fatigue","Concentration difficulties","Guilt"],
      exclusions: ["Euphoria","Grandiosity"],
      minRequired: 1, minSupporting: 3,
      minDurationDays: 14, durationLabel: '≥2 weeks',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A70.0","name":"Mild depressive episode","distinction":"Less impairment"},{"code":"6A70.2","name":"Severe depressive episode","distinction":"Greater impairment, may have psychosis"}],
    associatedFeatures: ["Moderate anxiety","Social withdrawal","Occupational impairment"],
    severitySpecifiers: [{"level":"Moderate","description":"5–7 symptoms; significant impairment"}],
    courseSpecifiers: ["With somatic symptoms","With melancholic features"],
    developmentalPresentation: "School refusal and irritability in children/adolescents.",
    culturalConsiderations: "Cultural expression of depression varies.",
    genderRelatedFeatures: "Women more commonly affected.",
    ageRelatedFeatures: "Older adults may have greater cognitive symptoms.",
    functionalImpact: "Significant occupational, social, and family impairment.",
    clinicalNotes: "Combined psychotherapy and pharmacotherapy most effective for moderate depression. SSRI/SNRI first-line. Monitor suicidality.",
    relatedDisorders: ["6A70","6A70.0","6A70.2"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A70.2',
    disorderName: 'Severe Depressive Episode',
    category: 'Mood Disorders',
    description: "Depressive episode with most symptoms present at severe intensity, causing profound functional impairment. May include psychotic features.",
    essentialFeatures: ["Most depressive symptoms present","All at severe intensity","Unable to continue most activities","May include delusions, hallucinations (psychotic features)","High suicide risk"],
    boundaryWithNormality: "Unambiguous severe illness; clear from moderate episode by pervasive impairment.",
    diagnosticRequirements: {
      required: ["Depressed mood","Anhedonia"],
      supporting: ["Hopelessness","Suicidal ideation","Psychomotor retardation","Agitation","Severe insomnia","Delusions (if psychotic features)","Hallucinations (if psychotic features)"],
      exclusions: ["Euphoria","Grandiosity"],
      minRequired: 2, minSupporting: 4,
      minDurationDays: 14, durationLabel: '≥2 weeks',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6A70.1","name":"Moderate depressive episode","distinction":"Less severe; some activities possible"},{"code":"6A00","name":"Schizophrenia","distinction":"Psychosis in schizophrenia independent of mood"}],
    associatedFeatures: ["Psychotic features (mood-congruent delusions)","Biological symptoms","High suicide risk","Inability to function independently"],
    severitySpecifiers: [{"level":"Severe without psychotic features","description":"All criteria severely; no psychosis"},{"level":"Severe with psychotic features","description":"Meets severe criteria plus delusions/hallucinations"}],
    courseSpecifiers: ["With psychotic features","Without psychotic features"],
    developmentalPresentation: "Severe episodes rare in young children; risk increases in adolescence.",
    culturalConsiderations: "Psychotic content is culturally shaped.",
    genderRelatedFeatures: "Women more common.",
    ageRelatedFeatures: "Older adults have higher rate of psychotic features.",
    functionalImpact: "Unable to care for self; hospitalisation often required.",
    clinicalNotes: "URGENT: hospitalise if necessary. Antidepressant + antipsychotic for psychotic features. ECT may be considered for severe/refractory cases. High suicide monitoring.",
    relatedDisorders: ["6A70","6A70.1","6A00"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A72',
    disorderName: 'Mixed Depressive and Anxiety Disorder',
    category: 'Mood Disorders',
    description: "Subsyndromal symptoms of both depression and anxiety that do not individually meet full criteria for either depressive or anxiety disorder, but occur together causing clinically significant distress.",
    essentialFeatures: ["Depressive symptoms present","Anxiety symptoms present","Neither reaches diagnostic threshold individually","Clinically significant distress or impairment","Not caused by substance or medical condition"],
    boundaryWithNormality: "Mild mood and anxiety states are ubiquitous; disorder requires sustained distress and functional impact.",
    diagnosticRequirements: {
      required: ["Depressed mood","Excessive worry"],
      supporting: ["Anhedonia","Insomnia","Concentration difficulties","Restlessness","Irritability","Hopelessness"],
      exclusions: ["Euphoria","Grandiosity","Hallucinations"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 14, durationLabel: '≥2 weeks',
      minSeverity: 1, severityLabel: 'Mild–Moderate',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"Full depressive episode not met"},{"code":"6B00","name":"GAD","distinction":"Full anxiety disorder threshold not met"}],
    associatedFeatures: ["Somatic symptoms","Work impairment","Medical help-seeking behaviour"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Common in primary care settings; often unrecognised.",
    culturalConsiderations: "Somatic presentation common in many cultures.",
    genderRelatedFeatures: "More common in women; common in primary care populations.",
    ageRelatedFeatures: "Common in older adults; often underdiagnosed.",
    functionalImpact: "Occupational and daily life impairment despite subthreshold symptoms.",
    clinicalNotes: "Psychotherapy (CBT) effective. Pharmacotherapy if persistent. Monitor for progression to full MDD or anxiety disorder. Address lifestyle factors.",
    relatedDisorders: ["6A70","6B00","6A73"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A7Z',
    disorderName: 'Other Specified Mood Disorder',
    category: 'Mood Disorders',
    description: "Mood disorder with significant symptoms causing distress or impairment that do not meet full criteria for any specific mood disorder category but share features with mood disorders.",
    essentialFeatures: ["Mood disorder features present","Full criteria for specific diagnosis not met","Clinically significant distress or impairment"],
    boundaryWithNormality: "Clear functional impairment required.",
    diagnosticRequirements: {
      required: ["Mood disturbance"],
      supporting: ["Depressive or manic features","Functional impairment"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 14, durationLabel: 'Clinically significant duration',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"Full criteria not met"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural presentations may not fit standard criteria.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Variable.",
    functionalImpact: "Variable.",
    clinicalNotes: "Specify the reason criteria not met. Monitor for progression. Treat symptoms.",
    relatedDisorders: ["6A70","6A80"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6A8Z',
    disorderName: 'Mood Disorder, Unspecified',
    category: 'Mood Disorders',
    description: "Significant mood disturbance where there is insufficient information to make a specific diagnosis within the mood disorders category.",
    essentialFeatures: ["Significant mood disturbance present","Specific diagnosis not determinable"],
    boundaryWithNormality: "Requires clinically significant impairment.",
    diagnosticRequirements: {
      required: ["Significant mood disturbance"],
      supporting: [],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 7, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural expression variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess.",
    functionalImpact: "Variable.",
    clinicalNotes: "Reassess when more information available. Treat symptomatically.",
    relatedDisorders: ["6A70","6A80"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B02',
    disorderName: 'Agoraphobia',
    category: 'Anxiety Disorders',
    description: "Marked fear or anxiety about situations where escape might be difficult or help unavailable during a panic attack or panic-like symptoms, leading to avoidance of multiple situations including public transport, open spaces, shops, crowds, or being outside the home alone.",
    essentialFeatures: ["Marked fear/anxiety in ≥2 of 5 situation types","Public transport","Open spaces","Enclosed spaces","Standing in line or crowds","Being outside alone","Avoidance of situations","Fear out of proportion to actual danger","Persistent ≥several months"],
    boundaryWithNormality: "Common situational anxiety; disorder requires persistent avoidance and significant impairment.",
    diagnosticRequirements: {
      required: ["Fear of multiple agoraphobic situations","Avoidance behaviour"],
      supporting: ["Panic attacks","Anticipatory anxiety","Dependency on companions","Housebound behaviour"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B01","name":"Panic Disorder","distinction":"Panic disorder may exist without agoraphobia; agoraphobia can exist independently"},{"code":"6B04","name":"Social Anxiety Disorder","distinction":"Social anxiety fears scrutiny; agoraphobia fears inability to escape"}],
    associatedFeatures: ["Panic attacks","Depression","Alcohol use","Complete housebound state in severe cases"],
    severitySpecifiers: [{"level":"Mild","description":"Tolerates situations with discomfort; avoids some"},{"level":"Severe","description":"Housebound; cannot leave home alone"}],
    courseSpecifiers: ["With panic disorder","Without panic disorder"],
    developmentalPresentation: "Usually develops after first panic attack in young adulthood; childhood agoraphobia rare.",
    culturalConsiderations: "Cultural norms regarding public spaces and gender roles affect presentation.",
    genderRelatedFeatures: "More common in women (2:1).",
    ageRelatedFeatures: "Onset typically 20s; can become severely restricting if untreated.",
    functionalImpact: "Can lead to complete social isolation and inability to leave home.",
    clinicalNotes: "CBT with in-vivo exposure is first-line. SSRI/SNRI for pharmacotherapy. Avoid benzodiazepine dependence. Gradual exposure hierarchy essential.",
    relatedDisorders: ["6B01","6B04","6B00"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B03',
    disorderName: 'Specific Phobia',
    category: 'Anxiety Disorders',
    description: "Marked and excessive fear or anxiety reliably provoked by a specific object or situation (e.g., flying, heights, animals, blood-injection-injury, specific situations) that is actively avoided or endured with intense anxiety, causing significant functional impairment.",
    essentialFeatures: ["Marked fear/anxiety to specific object/situation","Immediate fear response to phobic stimulus","Active avoidance or endurance with intense anxiety","Fear disproportionate to actual danger","Persistent ≥6 months","Significant impairment"],
    boundaryWithNormality: "Normal caution around certain stimuli; phobia requires persistent excessive fear causing avoidance and impairment.",
    diagnosticRequirements: {
      required: ["Fear of specific stimulus","Avoidance behaviour"],
      supporting: ["Panic-like reactions to stimulus","Anticipatory anxiety","Reassurance-seeking"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B04","name":"Social Anxiety Disorder","distinction":"Social scrutiny feared in SAD; specific stimulus in phobia"},{"code":"6B02","name":"Agoraphobia","distinction":"Multiple situation types in agoraphobia"}],
    associatedFeatures: ["Vasovagal response in blood-injection-injury type","Panic attacks","Significant restriction of activities"],
    severitySpecifiers: [{"level":"Mild","description":"Manageable with avoidance"},{"level":"Severe","description":"Major life restriction"}],
    courseSpecifiers: ["Animal type","Natural environment type","Blood-injection-injury type","Situational type","Other type"],
    developmentalPresentation: "Animal and blood phobias often onset in childhood; situational types more common in adulthood.",
    culturalConsiderations: "Objects of fear vary across cultures; cultural formulation essential.",
    genderRelatedFeatures: "Animal and situational phobias more common in women; blood-injection more equal.",
    ageRelatedFeatures: "Childhood phobias often remit spontaneously; adult phobias more persistent.",
    functionalImpact: "Restricts activities, occupational choices, and travel depending on type.",
    clinicalNotes: "Single-session or brief CBT with exposure most effective. Applied tension for blood-injection type. Medication generally not recommended as primary treatment.",
    relatedDisorders: ["6B01","6B02","6B04"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B05',
    disorderName: 'Separation Anxiety Disorder',
    category: 'Anxiety Disorders',
    description: "Persistent and excessive fear or anxiety concerning separation from attachment figures, beyond that expected for developmental level, causing significant distress and/or functional impairment in children and adults.",
    essentialFeatures: ["Excessive fear about separation from attachment figures","Distress when separation occurs or is anticipated","Worry about harm to attachment figures","Refusal to go places without attachment figures","Nightmares about separation","Somatic symptoms on separation","Clinically significant impairment"],
    boundaryWithNormality: "Normal separation anxiety peaks at 9–18 months; disorder requires persistence beyond expected development and impairment.",
    diagnosticRequirements: {
      required: ["Fear about separation from attachment figures","Significant impairment on separation"],
      supporting: ["School refusal","Sleep difficulties alone","Somatic complaints on separation","Nightmares about separation"],
      exclusions: [],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 180, durationLabel: '≥6 months (≥4 weeks in children)',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B04","name":"Social Anxiety Disorder","distinction":"SAD fears social scrutiny; separation anxiety fears loss of attachment figures"},{"code":"6B00","name":"GAD","distinction":"GAD involves multiple worry domains; separation anxiety is specific to separation"}],
    associatedFeatures: ["School refusal","Sleep disturbance","Somatic complaints","Comorbid anxiety disorders"],
    severitySpecifiers: [],
    courseSpecifiers: ["Childhood onset","Adult onset"],
    developmentalPresentation: "Most common in childhood; adult onset may follow major life events or trauma.",
    culturalConsiderations: "Cultural attitudes to independence and family attachment affect diagnosis.",
    genderRelatedFeatures: "More common in girls in clinical samples.",
    ageRelatedFeatures: "Children: school refusal and somatic symptoms common. Adults: occupational impairment from attachment to partner.",
    functionalImpact: "School attendance, sleep, and independence severely impacted.",
    clinicalNotes: "CBT with graduated separation exposure. School reintegration programme. Parent guidance. SSRI if CBT insufficient.",
    relatedDisorders: ["6B04","6B00","6B01"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B06',
    disorderName: 'Selective Mutism',
    category: 'Anxiety Disorders',
    description: "Consistent failure to speak in specific social situations (e.g., school) despite speaking in other situations (e.g., home). Interferes with educational or social communication. Not better explained by social anxiety, language disorder, or autism spectrum disorder.",
    essentialFeatures: ["Consistent failure to speak in specific situations","Speech present in other contexts (usually home)","Interferes with educational or social functioning","Not caused by language disorder or ASD","Onset usually before age 5"],
    boundaryWithNormality: "Normal shyness and adjustment period (<1 month in new settings) is distinguished from selective mutism by persistence and impairment.",
    diagnosticRequirements: {
      required: ["Consistent mutism in specific settings","Speech present elsewhere"],
      supporting: ["Extreme shyness","Social anxiety","School impairment","Avoidance of unfamiliar people"],
      exclusions: ["Language disorder accounting for mutism","ASD fully explaining silence"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: '≥1 month (not first month of school)',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B04","name":"Social Anxiety Disorder","distinction":"SAD has broader social fear; mutism is situation-specific failure to speak"},{"code":"6A02","name":"ASD","distinction":"ASD has social communication deficits across all settings"}],
    associatedFeatures: ["Extreme social anxiety","Shyness","Oppositional behaviour","Communication by gesture in affected settings"],
    severitySpecifiers: [],
    courseSpecifiers: ["With social anxiety","With language difficulties"],
    developmentalPresentation: "Onset typically 2–5 years; identified when school attendance begins.",
    culturalConsiderations: "Bilingual children may selectively use one language; distinguish from true mutism.",
    genderRelatedFeatures: "Slightly more common in girls.",
    ageRelatedFeatures: "Good prognosis with early intervention; may persist into adulthood if untreated.",
    functionalImpact: "Educational and social participation severely limited.",
    clinicalNotes: "CBT and behavioural shaping with graduated exposure. SSRIs (fluoxetine) have evidence. Family and school involvement essential. Speech-language assessment to exclude language disorder.",
    relatedDisorders: ["6B04","6B00","6A02"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B0Y',
    disorderName: 'Other Specified Anxiety Disorder',
    category: 'Anxiety Disorders',
    description: "Anxiety disorder with significant anxiety symptoms that cause distress or functional impairment but do not meet full criteria for a specific anxiety disorder category; the clinician specifies the reason.",
    essentialFeatures: ["Significant anxiety symptoms","Full criteria for specific disorder not met","Clinically significant distress or impairment"],
    boundaryWithNormality: "Requires clinically significant impact.",
    diagnosticRequirements: {
      required: ["Anxiety symptoms"],
      supporting: ["Avoidance","Functional impairment"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Clinically significant duration',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6B00","name":"GAD","distinction":"Full worry criteria not met"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural presentations may not fit standard criteria.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Variable.",
    functionalImpact: "Variable.",
    clinicalNotes: "Specify reason criteria not met. Treat presenting symptoms.",
    relatedDisorders: ["6B00","6B01","6B04"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B0Z',
    disorderName: 'Anxiety Disorder, Unspecified',
    category: 'Anxiety Disorders',
    description: "Anxiety disorder where insufficient information is available to make a more specific diagnosis.",
    essentialFeatures: ["Significant anxiety features","Specific diagnosis not determinable"],
    boundaryWithNormality: "Requires clinically significant impairment.",
    diagnosticRequirements: {
      required: ["Anxiety symptoms"],
      supporting: [],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 14, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B00","name":"GAD","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess.",
    functionalImpact: "Variable.",
    clinicalNotes: "Reassess to specify. Treat anxiety symptoms.",
    relatedDisorders: ["6B00","6B01"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B20',
    disorderName: 'Obsessive-Compulsive Disorder',
    category: 'OCD and Related Disorders',
    description: "Characterised by persistent obsessions (intrusive, unwanted thoughts, images, or urges causing anxiety) and/or compulsions (repetitive behaviours or mental acts performed to neutralise anxiety). Time-consuming (>1 hour/day) and causing significant impairment.",
    essentialFeatures: ["Obsessions: recurrent, intrusive, unwanted thoughts, images, or urges","Compulsions: repetitive behaviours or mental acts to reduce anxiety","Obsessions and/or compulsions time-consuming (>1 hr/day)","Significant distress or functional impairment","Ego-dystonic nature of obsessions"],
    boundaryWithNormality: "Normal repetitive thoughts or rituals are common; OCD requires significant time consumption and distress.",
    diagnosticRequirements: {
      required: ["Obsessions or compulsions"],
      supporting: ["Intrusive thoughts","Checking compulsions","Contamination fear","Symmetry obsessions","Hoarding behaviours","Reassurance-seeking"],
      exclusions: ["Schizophrenia with similar beliefs (use schizophrenia if no insight)"],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 30, durationLabel: '>1 hr/day ≥1 month',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B21","name":"Body Dysmorphic Disorder","distinction":"BDD focused on appearance preoccupation"},{"code":"6B00","name":"GAD","distinction":"GAD worry is real-life concerns; OCD obsessions are intrusive and ego-dystonic"}],
    associatedFeatures: ["Depression","Anxiety","OCD-spectrum conditions","Avoidance behaviour"],
    severitySpecifiers: [{"level":"Mild","description":"1–3 hrs/day; manageable"},{"level":"Moderate","description":"3–8 hrs/day; significant impairment"},{"level":"Severe","description":">8 hrs/day; near total impairment"}],
    courseSpecifiers: ["With good or fair insight","With poor insight","With absent insight/delusional beliefs"],
    developmentalPresentation: "Childhood OCD common; onset often bimodal (childhood and early adulthood).",
    culturalConsiderations: "Religious scrupulosity type heavily culturally influenced.",
    genderRelatedFeatures: "Equal prevalence; males earlier onset; females more cleaning/contamination.",
    ageRelatedFeatures: "Waxes and wanes; stress precipitates episodes.",
    functionalImpact: "Hours lost to rituals; social isolation; relationship impairment.",
    clinicalNotes: "ERP (Exposure and Response Prevention) is gold-standard psychological treatment. SSRIs at higher doses than depression. Combination most effective. Residential treatment for severe cases.",
    relatedDisorders: ["6B21","6B22","6B23","6B00"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B21',
    disorderName: 'Body Dysmorphic Disorder',
    category: 'OCD and Related Disorders',
    description: "Preoccupation with one or more perceived defects or flaws in physical appearance that are not observable or appear slight to others. The person performs repetitive behaviours or mental acts in response to these concerns.",
    essentialFeatures: ["Preoccupation with perceived appearance defect (not observable to others)","Repetitive behaviours (mirror checking, grooming, reassurance-seeking)","Preoccupation causes significant distress or impairment","Not explained by eating disorder (weight/fat concerns)"],
    boundaryWithNormality: "Normal appearance concern is common; BDD requires preoccupation causing distress and significant repetitive behaviour.",
    diagnosticRequirements: {
      required: ["Appearance preoccupation","Repetitive behaviours related to appearance"],
      supporting: ["Mirror avoidance or checking","Camouflage behaviours","Social avoidance due to appearance concerns","Reassurance-seeking"],
      exclusions: ["Eating disorder primarily explaining concern"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"OCD obsessions broader; BDD focused on appearance"},{"code":"Eating disorders","name":"Anorexia Nervosa","distinction":"Weight/fat preoccupation in AN; body part preoccupation in BDD"}],
    associatedFeatures: ["High suicidality","Social isolation","Depression","Cosmetic procedure seeking","Poor insight"],
    severitySpecifiers: [{"level":"Mild","description":"Distressing but functions in most settings"},{"level":"Severe","description":"Housebound; near-delusional conviction"}],
    courseSpecifiers: ["With good/fair insight","With poor insight","With muscle dysmorphia"],
    developmentalPresentation: "Often begins in adolescence; associated with eating disorder risk in young females.",
    culturalConsiderations: "Cultural beauty standards influence focus of concern.",
    genderRelatedFeatures: "Equally common; women focus on skin, hair; men on musculature (muscle dysmorphia).",
    ageRelatedFeatures: "Onset typically adolescence; often a chronic course.",
    functionalImpact: "Social withdrawal; cosmetic procedures; occupational impairment; high suicide risk.",
    clinicalNotes: "ERP and CBT effective. SSRIs first-line medication. Cosmetic procedures should be avoided (do not improve BDD). Suicidality must be monitored closely.",
    relatedDisorders: ["6B20","6B22"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B22',
    disorderName: 'Olfactory Reference Disorder',
    category: 'OCD and Related Disorders',
    description: "Persistent preoccupation with the belief that one emits an offensive body odour or smell that is not noticeable or only slight to others, leading to distress and repetitive behaviours.",
    essentialFeatures: ["Preoccupation with perceived offensive body odour","Others cannot detect the odour","Significant distress or impairment","Repetitive behaviours (showering, checking, camouflage)"],
    boundaryWithNormality: "Normal concern about body odour; disorder requires persistent preoccupation despite reassurance.",
    diagnosticRequirements: {
      required: ["Olfactory preoccupation","Distress or impairment"],
      supporting: ["Excessive washing","Avoidance of social situations","Reassurance-seeking"],
      exclusions: ["Delusion of parasitosis (purely delusional)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"OCD obsessions broader and ego-dystonic"},{"code":"6B21","name":"BDD","distinction":"BDD focused on appearance not odour"}],
    associatedFeatures: ["Social isolation","Shame","Avoidance of intimacy","Depression"],
    severitySpecifiers: [],
    courseSpecifiers: ["With good/poor insight"],
    developmentalPresentation: "Onset typically adolescence or young adulthood.",
    culturalConsiderations: "Culture-bound variants of olfactory preoccupation exist.",
    genderRelatedFeatures: "Slightly more common in men.",
    ageRelatedFeatures: "Chronic without treatment.",
    functionalImpact: "Social and occupational restriction.",
    clinicalNotes: "CBT with exposure and response prevention. SSRIs. Improve insight. Address comorbid depression.",
    relatedDisorders: ["6B20","6B21"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B23',
    disorderName: 'Hypochondriasis (Health Anxiety)',
    category: 'OCD and Related Disorders',
    description: "Persistent preoccupation with having or acquiring a serious illness, despite medical reassurance, accompanied by excessive health-related behaviours (repeated checking, reassurance-seeking, or avoidance of medical care) that are distressing and impairing.",
    essentialFeatures: ["Preoccupation with having a serious illness","Normal physical sensations misinterpreted as dangerous","Medical reassurance provides no lasting relief","Excessive checking, avoidance, or reassurance-seeking","Significant distress or functional impairment"],
    boundaryWithNormality: "Normal health concern is appropriate; hypochondriasis requires excessive preoccupation unresponsive to reassurance.",
    diagnosticRequirements: {
      required: ["Health preoccupation","Reassurance-seeking or avoidance"],
      supporting: ["Somatic symptoms","Anxiety about illness","Medical help-seeking or avoidance","Checking behaviours"],
      exclusions: ["Actual medical condition fully explaining symptoms"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B60","name":"Somatic Symptom Disorder","distinction":"SSD involves prominent somatic symptoms; hypochondriasis is primarily preoccupation with illness in absence of symptoms"},{"code":"6B00","name":"GAD","distinction":"GAD has broader worry; health anxiety is illness-focused"}],
    associatedFeatures: ["Depression","OCD features","Frequent medical consultations","Medical test-seeking","Cyberchondria (internet health searching)"],
    severitySpecifiers: [{"level":"Care-seeking subtype","description":"Frequent medical visits"},{"level":"Care-avoidant subtype","description":"Avoids medical care due to fear of diagnosis"}],
    courseSpecifiers: ["Care-seeking type","Care-avoidant type"],
    developmentalPresentation: "Onset typically young adulthood; childhood health worries usually parent-focused.",
    culturalConsiderations: "Medical help-seeking patterns and illness beliefs are culturally influenced.",
    genderRelatedFeatures: "Equally common in men and women.",
    ageRelatedFeatures: "Increases in middle age; often exacerbated by life events or illness in family member.",
    functionalImpact: "Medical resource overuse; occupational and social impairment; relationship strain.",
    clinicalNotes: "CBT focused on catastrophic misinterpretation of symptoms. Avoid excessive investigations (reinforces anxiety). SSRIs helpful. Collaborative relationship with primary care essential.",
    relatedDisorders: ["6B60","6B20","6B00"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B24',
    disorderName: 'Hoarding Disorder',
    category: 'OCD and Related Disorders',
    description: "Persistent difficulty discarding or parting with possessions regardless of actual value, due to perceived need to save them and distress associated with discarding. Results in accumulation of possessions that congest living spaces.",
    essentialFeatures: ["Persistent difficulty discarding possessions","Perceived need to save items","Distress at prospect of discarding","Accumulation congests living spaces","Significant functional impairment","Not due to OCD or another disorder"],
    boundaryWithNormality: "Collecting hobbies and economising are normal; hoarding disorder requires congested living space and significant impairment.",
    diagnosticRequirements: {
      required: ["Difficulty discarding possessions","Accumulation of items"],
      supporting: ["Distress at discarding","Social isolation","Clutter in living spaces","Excessive acquisition"],
      exclusions: ["OCD fully explaining hoarding","Brain damage causing collecting"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 365, durationLabel: 'Persistent pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"OCD hoarding ego-dystonic; hoarding disorder may be ego-syntonic"},{"code":"6D10","name":"Borderline Personality Disorder","distinction":"BPD does not define hoarding"}],
    associatedFeatures: ["Depression","Social isolation","Shame","Animal hoarding variant","Fire and sanitation hazards"],
    severitySpecifiers: [{"level":"Mild","description":"One room affected; manageable"},{"level":"Severe","description":"Home uninhabitable; significant safety risk"}],
    courseSpecifiers: ["With excessive acquisition","With poor insight/delusional"],
    developmentalPresentation: "Begins in adolescence; worsens through adulthood; peak presentation in 50s–60s.",
    culturalConsiderations: "Cultural attitudes to possessions and frugality must be considered.",
    genderRelatedFeatures: "More common or identified more in women; men may seek help less.",
    ageRelatedFeatures: "Severity increases with age; linked to isolation and cognitive decline in elderly.",
    functionalImpact: "Safety hazards; social relationships strained; housing loss risk.",
    clinicalNotes: "CBT adapted for hoarding most effective. Motivational interviewing helpful. Avoid rapid decluttering without consent (traumatic and ineffective). Engage family with consent. Occupational health involvement.",
    relatedDisorders: ["6B20","6A70"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B25',
    disorderName: 'Body-Focused Repetitive Behaviour Disorder',
    category: 'OCD and Related Disorders',
    description: "Characterised by recurrent and compulsive body-focused behaviours (hair-pulling, skin-picking, nail-biting) causing tissue damage, despite repeated attempts to stop, and associated with significant distress or functional impairment.",
    essentialFeatures: ["Recurrent body-focused repetitive behaviour (hair-pulling, skin-picking, nail-biting)","Tissue damage results","Repeated attempts to reduce or stop","Significant distress or impairment"],
    boundaryWithNormality: "Minor nail-biting or skin-picking common; disorder requires tissue damage and significant distress.",
    diagnosticRequirements: {
      required: ["Body-focused repetitive behaviour","Tissue damage or significant distress"],
      supporting: ["Sense of relief or pleasure during behaviour","Failed attempts to stop","Shame"],
      exclusions: ["Better explained by another disorder"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"OCD behaviours neutralise anxiety; BFRB behaviours may be pleasurable"},{"code":"6B25.0","name":"Trichotillomania","distinction":"Specify type"}],
    associatedFeatures: ["Depression","Anxiety","Shame","Social withdrawal"],
    severitySpecifiers: [],
    courseSpecifiers: ["With trichotillomania (hair-pulling)","With dermatillomania (skin-picking)","With nail-biting"],
    developmentalPresentation: "Often begins in childhood or adolescence.",
    culturalConsiderations: "Stigma varies; social concealment common.",
    genderRelatedFeatures: "More common in females.",
    ageRelatedFeatures: "Chronic without intervention.",
    functionalImpact: "Physical damage, social avoidance, shame.",
    clinicalNotes: "Habit Reversal Training (HRT) is first-line. CBT with awareness training. SSRIs have limited evidence. N-acetylcysteine may help.",
    relatedDisorders: ["6B25.0","6B25.1","6B20"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B25.0',
    disorderName: 'Trichotillomania (Hair-Pulling Disorder)',
    category: 'OCD and Related Disorders',
    description: "Recurrent pulling out of one's hair from the scalp, eyebrows, eyelashes, or elsewhere, resulting in hair loss, with repeated attempts to stop. Causes significant distress or functional impairment.",
    essentialFeatures: ["Recurrent hair-pulling resulting in hair loss","Repeated attempts to decrease or stop","Significant distress or functional impairment"],
    boundaryWithNormality: "Twirling hair or occasional pulling is normal; trichotillomania requires hair loss and significant distress.",
    diagnosticRequirements: {
      required: ["Recurrent hair-pulling","Hair loss"],
      supporting: ["Pleasure or relief during pulling","Shame about hair loss","Trichophagia (swallowing hair)"],
      exclusions: ["Better explained by dermatological condition"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"Hair-pulling can occur in OCD; trichotillomania has tension-relief pattern"},{"code":"6B25.1","name":"Excoriation Disorder","distinction":"Skin-picking rather than hair-pulling"}],
    associatedFeatures: ["Trichophagia","Alopecia","Social embarrassment","Anxiety","Depression"],
    severitySpecifiers: [],
    courseSpecifiers: ["With trichophagia (swallowing hair — risk of trichobezoar)"],
    developmentalPresentation: "Onset typically childhood or adolescence.",
    culturalConsiderations: "Stigma regarding hair loss.",
    genderRelatedFeatures: "More common in females in adulthood.",
    ageRelatedFeatures: "Chronic course; fluctuates.",
    functionalImpact: "Alopecia; social embarrassment; avoidance of haircuts.",
    clinicalNotes: "Habit Reversal Training (HRT) is first-line. Clomipramine or NAC for pharmacotherapy. Investigate for trichophagia — risk of gastric bezoar.",
    relatedDisorders: ["6B25","6B25.1","6B20"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B25.1',
    disorderName: 'Excoriation (Skin-Picking) Disorder',
    category: 'OCD and Related Disorders',
    description: "Recurrent picking at skin resulting in skin lesions, with repeated attempts to stop. Causes significant distress or functional impairment.",
    essentialFeatures: ["Recurrent skin-picking resulting in lesions","Repeated attempts to stop","Significant distress or impairment"],
    boundaryWithNormality: "Occasional pimple-popping or minor skin picking is common; disorder requires tissue damage and significant distress.",
    diagnosticRequirements: {
      required: ["Recurrent skin-picking","Skin lesions"],
      supporting: ["Tension relief during picking","Shame","Social concealment"],
      exclusions: ["Primary dermatological condition"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B25.0","name":"Trichotillomania","distinction":"Hair-pulling rather than skin-picking"},{"code":"6B20","name":"OCD","distinction":"Skin-picking can occur in OCD; excoriation has tension-relief pattern"}],
    associatedFeatures: ["Anxiety","Depression","Shame","Infections from skin damage"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Onset often in adolescence coinciding with acne.",
    culturalConsiderations: "Stigma and concealment behaviours vary.",
    genderRelatedFeatures: "More common in females.",
    ageRelatedFeatures: "May improve or persist through adulthood.",
    functionalImpact: "Social embarrassment; infections; avoidance of skin exposure.",
    clinicalNotes: "Habit Reversal Training first-line. SSRIs helpful. Identify triggers. Competing responses (fidget toys). Wound care and infection prevention.",
    relatedDisorders: ["6B25","6B25.0","6B20"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B2Y',
    disorderName: 'Other Specified OCD-Related Disorder',
    category: 'OCD and Related Disorders',
    description: "OCD-spectrum disorder with significant obsessive-compulsive features that cause distress or impairment but do not meet full criteria for any specific OCD-related disorder.",
    essentialFeatures: ["Obsessive-compulsive features","Full criteria not met for specific disorder","Significant distress or impairment"],
    boundaryWithNormality: "Requires clinically significant impact.",
    diagnosticRequirements: {
      required: ["Obsessive or compulsive features"],
      supporting: ["Distress","Functional impairment"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"Specify when full criteria met"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural presentations may not fit standard criteria.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Variable.",
    functionalImpact: "Variable.",
    clinicalNotes: "Specify reason criteria not met. Treat presenting symptoms with CBT/ERP principles.",
    relatedDisorders: ["6B20","6B21","6B25"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B2Z',
    disorderName: 'OCD-Related Disorder, Unspecified',
    category: 'OCD and Related Disorders',
    description: "OCD-related disorder where insufficient information is available to make a specific diagnosis.",
    essentialFeatures: ["OCD-spectrum features present","Specific diagnosis not determinable"],
    boundaryWithNormality: "Requires significant impairment.",
    diagnosticRequirements: {
      required: ["Obsessive or compulsive features"],
      supporting: [],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 14, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B20","name":"OCD","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess.",
    functionalImpact: "Variable.",
    clinicalNotes: "Reassess to specify. Begin ERP-based approach.",
    relatedDisorders: ["6B20"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B40',
    disorderName: 'Reactive Attachment Disorder',
    category: 'Trauma and Stress-Related Disorders',
    description: "Characterised by a consistent pattern of inhibited, emotionally withdrawn behaviour toward adult caregivers, resulting from insufficient care (neglect, social deprivation) during the developmental period. The child rarely seeks or responds to comfort.",
    essentialFeatures: ["Minimal social and emotional responsiveness to others","Limited positive affect","Unexplained irritability, sadness, or fearfulness during non-threatening interactions","Pattern of inhibited/withdrawn behaviour toward caregivers","History of insufficient caregiving (neglect, deprivation, multiple placements)"],
    boundaryWithNormality: "Normal attachment variation; disorder requires clear pattern of inhibited behaviour and history of pathogenic care.",
    diagnosticRequirements: {
      required: ["Inhibited, withdrawn behaviour toward attachment figures","History of pathogenic care"],
      supporting: ["Limited emotional responsiveness","Irritability without provocation","Developmental delays"],
      exclusions: ["ASD (may co-occur but RAD not solely explained by ASD)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B41","name":"PTSD","distinction":"PTSD has re-experiencing; RAD has inhibited relational pattern"},{"code":"6A02","name":"ASD","distinction":"ASD social deficits pervasive; RAD relates to caregiving context"}],
    associatedFeatures: ["Developmental delays","Cognitive impairment","Malnutrition (if severe neglect)","Language delays"],
    severitySpecifiers: [{"level":"Moderate","description":"Inhibited pattern clearly present"},{"level":"Severe","description":"Marked inhibition with virtually no responsiveness"}],
    courseSpecifiers: ["In foster care","Post-institutionalisation"],
    developmentalPresentation: "Must be evaluated in children ≥9 months (developmental age) as social responsiveness expected by then.",
    culturalConsiderations: "Institutionalisation and neglect prevalence vary by cultural and socioeconomic context.",
    genderRelatedFeatures: "Affects both genders; no strong gender difference.",
    ageRelatedFeatures: "Onset before age 5; can improve substantially with stable, nurturing caregiving.",
    functionalImpact: "Profound impact on emotional development, attachment capacity, and social functioning.",
    clinicalNotes: "Intervention focuses on providing consistent, responsive caregiving. Dyadic therapies with caregiver (e.g., Attachment and Biobehavioural Catch-up, ABC). Do not use holding therapy.",
    relatedDisorders: ["6B41","6B42","6A02"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B42',
    disorderName: 'Disinhibited Social Engagement Disorder',
    category: 'Trauma and Stress-Related Disorders',
    description: "Pattern of behaviour in which a child actively approaches and interacts with unfamiliar adults without checking with caregivers and shows overly familiar or uninhibited behaviour. Resulting from insufficient care during childhood.",
    essentialFeatures: ["Reduced or absent reticence in approaching and interacting with unfamiliar adults","Overly familiar verbal or physical behaviour","Diminished or absent checking back with caregiver in unfamiliar settings","Willingness to go off with unfamiliar adult","History of pathogenic care (neglect, multiple placements, institutionalisation)"],
    boundaryWithNormality: "Friendly, sociable children are normal; DSED requires absence of reticence with strangers and willingness to leave with unknown adults.",
    diagnosticRequirements: {
      required: ["Disinhibited social behaviour with strangers","History of pathogenic care"],
      supporting: ["Approaches strangers without hesitation","Seeks caregiving from unfamiliar adults","Safety risk due to lack of stranger wariness"],
      exclusions: ["ADHD (impulsivity differs from social disinhibition)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B40","name":"Reactive Attachment Disorder","distinction":"RAD inhibited; DSED disinhibited — both from pathogenic care but different presentations"},{"code":"6A61","name":"ADHD Hyperactive-Impulsive","distinction":"ADHD impulsivity; DSED social boundary issue with strangers specifically"}],
    associatedFeatures: ["Attention-seeking","Safety risk (approaching strangers)","Developmental delays","Cognitive difficulties"],
    severitySpecifiers: [],
    courseSpecifiers: ["Post-institutionalisation","In foster care"],
    developmentalPresentation: "Apparent when child is mobile; may become more obvious as social demands increase.",
    culturalConsiderations: "Cultural norms regarding children approaching adults vary; contextual assessment essential.",
    genderRelatedFeatures: "No significant gender difference.",
    ageRelatedFeatures: "Can improve with stable caregiving but may persist into adolescence even with improved care; more persistent than RAD.",
    functionalImpact: "Safety risk; peer relationship difficulties; attachment capacity impaired.",
    clinicalNotes: "Stable, nurturing caregiving essential. Social coaching. Caregiver education about safety risks. Unlike RAD, does not fully resolve with caregiving improvement.",
    relatedDisorders: ["6B40","6B41"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B43',
    disorderName: 'Acute Stress Reaction',
    category: 'Trauma and Stress-Related Disorders',
    description: "Transient emotional, cognitive, and behavioural symptoms following exposure to an extremely threatening or horrific event or series of events, lasting from a few hours to a few days and resolving within 4 weeks.",
    essentialFeatures: ["Exposure to traumatic event(s)","Symptoms begin within hours of event","Symptoms include intrusion, avoidance, hyperarousal, or dissociative features","Duration: hours to 4 weeks","Significant distress or functional impairment"],
    boundaryWithNormality: "Expected distress after severe trauma; disorder requires significant impairment of functioning.",
    diagnosticRequirements: {
      required: ["Traumatic event exposure","Acute distress symptoms"],
      supporting: ["Re-experiencing","Avoidance","Hyperarousal","Dissociation","Emotional numbing"],
      exclusions: ["Symptoms persisting beyond 4 weeks (consider PTSD)"],
      minRequired: 2, minSupporting: 2,
      minDurationDays: 0, durationLabel: 'Hours to 4 weeks after trauma',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B41","name":"PTSD","distinction":"PTSD requires symptoms >1 month; Acute Stress Reaction <4 weeks"},{"code":"6A24","name":"Acute Psychotic Disorder","distinction":"No frank psychosis in ASR"}],
    associatedFeatures: ["Shock","Numbness","Dissociation","Physical symptoms (trembling, nausea)"],
    severitySpecifiers: [],
    courseSpecifiers: ["Resolving","Transitioning to PTSD"],
    developmentalPresentation: "Can affect all ages; children may express through play or regression.",
    culturalConsiderations: "Culturally shaped expressions of distress; idioms of distress vary.",
    genderRelatedFeatures: "Women more likely to develop PTSD following acute stress reaction.",
    ageRelatedFeatures: "Elderly may have prolonged recovery; children may have different symptom profiles.",
    functionalImpact: "Significant short-term impairment.",
    clinicalNotes: "Psychological first aid. Practical support. Brief CBT for trauma. Avoid routine debriefing (no evidence; may harm). Monitor for transition to PTSD.",
    relatedDisorders: ["6B41","6B40"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B44',
    disorderName: 'Adjustment Disorder',
    category: 'Trauma and Stress-Related Disorders',
    description: "Emotional or behavioural symptoms in response to an identifiable stressor, occurring within 3 months of the stressor, that are disproportionate or involve significant distress or functional impairment. Symptoms resolve within 6 months of stressor cessation.",
    essentialFeatures: ["Identifiable psychosocial stressor(s)","Emotional or behavioural symptoms within 3 months","Marked distress out of proportion to stressor","Significant functional impairment","Symptoms not meeting criteria for another specific disorder","Duration not exceeding 6 months after stressor ends"],
    boundaryWithNormality: "Normal stress reaction; disorder requires distress out of proportion to stressor or significant impairment.",
    diagnosticRequirements: {
      required: ["Identifiable stressor","Disproportionate emotional or behavioural response"],
      supporting: ["Depressive symptoms","Anxiety symptoms","Conduct disturbance","Functional impairment"],
      exclusions: ["Full mood or anxiety disorder criteria met"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Within 3 months of stressor; resolves within 6 months of stressor end',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"Full depressive criteria met in MDD"},{"code":"6B00","name":"GAD","distinction":"GAD not stressor-dependent; persistent"}],
    associatedFeatures: ["Suicidal ideation (monitor)","Substance use","Physical symptoms"],
    severitySpecifiers: [],
    courseSpecifiers: ["With depressed mood","With anxiety","With mixed emotional features","With disturbance of conduct"],
    developmentalPresentation: "Children often present with conduct disturbance rather than emotional symptoms.",
    culturalConsiderations: "Definition of disproportionate response is culturally relative.",
    genderRelatedFeatures: "More commonly diagnosed in women; men may present with conduct features.",
    ageRelatedFeatures: "Common across lifespan; stressors vary (adolescent relationships, adult work, elderly bereavement).",
    functionalImpact: "Time-limited but significant functional impairment during stressor period.",
    clinicalNotes: "Brief psychotherapy (problem-solving, supportive). Address stressor where possible. Monitor for escalation to major disorder. Not typically requiring medication unless symptoms severe.",
    relatedDisorders: ["6A70","6B00","6B41"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B45',
    disorderName: 'Complex PTSD',
    category: 'Trauma and Stress-Related Disorders',
    description: "Arises from prolonged or repeated traumatic events from which escape is difficult or impossible (e.g., childhood abuse, domestic violence, torture). Includes PTSD features plus severe disturbances in self-organisation (affect dysregulation, negative self-concept, and disturbances in relationships).",
    essentialFeatures: ["All PTSD features present (re-experiencing, avoidance, hyperarousal)","PLUS affect dysregulation","PLUS negative self-concept (shame, guilt, worthlessness)","PLUS disturbances in relationships (difficulty feeling close; persistent estrangement)","Exposure to prolonged or repeated severe trauma"],
    boundaryWithNormality: "PTSD vs Complex PTSD: complex form requires additional self-organisational disturbances.",
    diagnosticRequirements: {
      required: ["PTSD symptoms","Affect dysregulation","Negative self-concept"],
      supporting: ["Interpersonal difficulties","Dissociation","Suicidal behaviour","Chronic shame/guilt","Re-experiencing"],
      exclusions: [],
      minRequired: 3, minSupporting: 2,
      minDurationDays: 30, durationLabel: '≥1 month; prolonged trauma history',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6B41","name":"PTSD","distinction":"PTSD lacks self-organisational disturbances of Complex PTSD"},{"code":"6D10","name":"Borderline Personality Disorder","distinction":"BPD has early childhood developmental features; Complex PTSD may overlap but aetiology is prolonged trauma"}],
    associatedFeatures: ["Suicidality","Self-harm","Substance misuse","Dissociation","Somatic symptoms","Revictimisation patterns"],
    severitySpecifiers: [{"level":"Severe","description":"Major impairment in self-regulation, identity, and relationships"}],
    courseSpecifiers: ["With prominent dissociation","With suicidal behaviour"],
    developmentalPresentation: "Childhood onset trauma produces most severe presentations; developmental trauma disrupts identity formation.",
    culturalConsiderations: "Prolonged social trauma (war, persecution) may produce complex traumatic presentations at community level.",
    genderRelatedFeatures: "More commonly diagnosed in women; men may present with externalising behaviour.",
    ageRelatedFeatures: "Early childhood trauma produces most severe and persistent presentations.",
    functionalImpact: "Profound impairment in all domains; intimate relationships particularly affected.",
    clinicalNotes: "Phase-based trauma treatment: safety and stabilisation first, then processing (EMDR, CPT, trauma-focused CBT). Avoid intensive trauma processing before stabilisation. DBT for self-regulation deficits.",
    relatedDisorders: ["6B41","6D10","6B60"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B4Y',
    disorderName: 'Other Specified Stress-Related Disorder',
    category: 'Trauma and Stress-Related Disorders',
    description: "Stress-related disorder with significant symptoms caused by traumatic or stressful events that do not meet full criteria for any specific stress-related disorder.",
    essentialFeatures: ["Stressful or traumatic event exposure","Significant psychological symptoms","Full criteria not met for specific disorder"],
    boundaryWithNormality: "Requires significant distress or impairment.",
    diagnosticRequirements: {
      required: ["Traumatic or stressful event","Psychological distress symptoms"],
      supporting: ["Functional impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 0, durationLabel: 'Variable',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6B41","name":"PTSD","distinction":"Full criteria not met"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural presentations may not fit standard criteria.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Variable.",
    functionalImpact: "Variable.",
    clinicalNotes: "Specify reason criteria not met. Treat presenting symptoms.",
    relatedDisorders: ["6B41","6B44"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B4Z',
    disorderName: 'Stress-Related Disorder, Unspecified',
    category: 'Trauma and Stress-Related Disorders',
    description: "Stress- or trauma-related disorder where insufficient information is available to make a specific diagnosis.",
    essentialFeatures: ["Stress/trauma-related symptoms","Specific diagnosis not determinable"],
    boundaryWithNormality: "Requires significant impairment.",
    diagnosticRequirements: {
      required: ["Trauma or stress exposure","Significant symptoms"],
      supporting: [],
      exclusions: [],
      minRequired: 2, minSupporting: 0,
      minDurationDays: 0, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B41","name":"PTSD","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess.",
    functionalImpact: "Variable.",
    clinicalNotes: "Reassess to specify. Provide psychological first aid and trauma-informed support.",
    relatedDisorders: ["6B41","6B44"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B60',
    disorderName: 'Somatic Symptom Disorder',
    category: 'Somatic Symptom and Related Disorders',
    description: "One or more somatic symptoms that are distressing and result in significant disruption of daily life, accompanied by excessive thoughts, feelings, or behaviours related to health concerns.",
    essentialFeatures: ["One or more distressing somatic symptoms","Excessive thoughts about seriousness of symptoms","Persistently high level of anxiety about health","Excessive time and energy devoted to symptoms","Not better explained by medical disease alone"],
    boundaryWithNormality: "Normal somatic complaints are common; disorder requires excessive psychological response out of proportion.",
    diagnosticRequirements: {
      required: ["Somatic symptoms","Excessive psychological response to symptoms"],
      supporting: ["Health anxiety","Doctor visits","Functional impairment","Catastrophising about health"],
      exclusions: ["Factitious disorder (intentional feigning)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B23","name":"Hypochondriasis","distinction":"Hypochondriasis is preoccupation with illness; SSD is about the somatic symptoms themselves"},{"code":"6A70","name":"MDD","distinction":"Somatic symptoms in depression may be SSD or MDD; careful history needed"}],
    associatedFeatures: ["Depression","Anxiety","High medical utilisation","Comorbid medical conditions"],
    severitySpecifiers: [{"level":"Mild","description":"One symptom; manageable"},{"level":"Severe","description":"Multiple symptoms; severely impairing"}],
    courseSpecifiers: ["With predominant pain","With persistent somatic symptoms"],
    developmentalPresentation: "Children commonly present with abdominal pain and headaches; parental anxiety influences presentation.",
    culturalConsiderations: "Somatic expression of distress is common in many cultures; cultural idioms of distress respected.",
    genderRelatedFeatures: "More common in women; men may present with functional cardiovascular or sexual symptoms.",
    ageRelatedFeatures: "More prevalent and persistent in middle-aged and older adults.",
    functionalImpact: "Major occupational and social impairment; high healthcare costs.",
    clinicalNotes: "Collaborative care approach (GP + mental health). CBT effective. Scheduled regular appointments reduce help-seeking driven by anxiety. Validate suffering while reframing illness model.",
    relatedDisorders: ["6B23","6B60.0","6B60.1","6B60.2"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B60.0',
    disorderName: 'Somatic Symptom Disorder – With Predominant Pain',
    category: 'Somatic Symptom and Related Disorders',
    description: "Somatic symptom disorder where persistent pain is the predominant somatic symptom, accompanied by excessive psychological distress and impairment related to the pain.",
    essentialFeatures: ["Persistent pain as primary somatic complaint","Excessive psychological response to pain","Significant impairment","Pain exceeds what anatomy or pathology explains"],
    boundaryWithNormality: "Persistent pain is common; disorder requires excessive psychological burden beyond pain itself.",
    diagnosticRequirements: {
      required: ["Persistent pain","Excessive distress related to pain"],
      supporting: ["Catastrophising","Health anxiety","Functional impairment"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B60","name":"Somatic Symptom Disorder","distinction":"Specify when pain predominant"}],
    associatedFeatures: ["Depression","Opioid misuse risk","Work disability","Sleep impairment"],
    severitySpecifiers: [],
    courseSpecifiers: ["With comorbid medical pain condition"],
    developmentalPresentation: "Adolescents with chronic pain syndromes (fibromyalgia, CRPS).",
    culturalConsiderations: "Pain expression is culturally modulated.",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Increases with age; comorbid medical pain common in elderly.",
    functionalImpact: "Work disability, relationship disruption, opioid dependence risk.",
    clinicalNotes: "Multidisciplinary pain management. CBT for pain. Avoid opioid escalation. Antidepressants (duloxetine, amitriptyline) for pain. Sleep management.",
    relatedDisorders: ["6B60","6B23"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B60.1',
    disorderName: 'Somatic Symptom Disorder – With Predominant Fatigue',
    category: 'Somatic Symptom and Related Disorders',
    description: "Somatic symptom disorder where persistent fatigue is the predominant somatic complaint, associated with excessive psychological distress and functional impairment.",
    essentialFeatures: ["Persistent fatigue as primary complaint","Fatigue not fully explained by medical condition","Excessive psychological distress related to fatigue","Significant functional impairment"],
    boundaryWithNormality: "Normal fatigue is expected; disorder requires persistent, impairing fatigue with excessive psychological response.",
    diagnosticRequirements: {
      required: ["Persistent fatigue","Excessive distress about fatigue"],
      supporting: ["Sleep difficulties","Cognitive difficulties","Social withdrawal"],
      exclusions: ["Medical cause fully explaining fatigue"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6A70","name":"MDD","distinction":"MDD fatigue part of depressive syndrome"},{"code":"6B60","name":"SSD general","distinction":"Specify when fatigue predominant"}],
    associatedFeatures: ["Depression","Sleep disorders","Deconditioning"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Chronic fatigue presentations in adolescence.",
    culturalConsiderations: "Cultural idioms of fatigue (neurasthenia in some cultures).",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Peak in early-to-mid adulthood.",
    functionalImpact: "Work and social disability.",
    clinicalNotes: "Graded exercise therapy and CBT evidence-based. Exclude medical causes thoroughly. Pacing strategies. Treat comorbid depression.",
    relatedDisorders: ["6B60","6A70"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B60.2',
    disorderName: 'Somatic Symptom Disorder – Multisystem',
    category: 'Somatic Symptom and Related Disorders',
    description: "Somatic symptom disorder with multiple somatic symptoms across different body systems, creating a complex clinical picture with high healthcare utilisation.",
    essentialFeatures: ["Multiple somatic symptoms across body systems","Excessive psychological response","High healthcare utilisation","Significant impairment"],
    boundaryWithNormality: "Multiple complaints are common; disorder requires excessive distress and functional impact.",
    diagnosticRequirements: {
      required: ["Multiple somatic symptoms in different systems","Excessive distress"],
      supporting: ["High medical utilisation","Functional impairment","Catastrophising"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 180, durationLabel: '≥6 months',
      minSeverity: 2, severityLabel: 'Moderate to Severe',
    },
    differentialDiagnoses: [{"code":"6B60","name":"SSD general","distinction":"Multisystem presentation"}],
    associatedFeatures: ["High healthcare costs","Doctor-shopping","Iatrogenic complications from investigations"],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Rarely in children; more common in adulthood.",
    culturalConsiderations: "Somatic expression patterns vary by culture.",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Increases with age; polypharmacy risk in elderly.",
    functionalImpact: "Significant social, occupational, and healthcare system burden.",
    clinicalNotes: "Integrated care coordination. Scheduled (not symptom-driven) appointments. CBT. Address psychiatric comorbidities. Avoid unnecessary investigations.",
    relatedDisorders: ["6B60"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B61',
    disorderName: 'Functional Neurological Symptom Disorder (Conversion Disorder)',
    category: 'Somatic Symptom and Related Disorders',
    description: "Neurological symptoms (weakness, paralysis, non-epileptic seizures, sensory loss, movement disorder, speech problems) that are inconsistent with and cannot be explained by recognised neurological disease, and are associated with psychological distress.",
    essentialFeatures: ["One or more neurological symptoms (motor, sensory, or seizure)","Clinical findings inconsistent with neurological disease","Symptoms cause significant distress or impairment","Not intentionally produced"],
    boundaryWithNormality: "Medical conditions excluded by clinical exam; internal inconsistency is key diagnostic feature.",
    diagnosticRequirements: {
      required: ["Neurological symptoms","Clinical findings inconsistent with disease"],
      supporting: ["Psychological stressor identified","Internal inconsistency on examination","Hoover sign (motor)"],
      exclusions: ["Intentional production (factitious/malingering)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B60","name":"Somatic Symptom Disorder","distinction":"SSD has non-neurological somatic symptoms; FND has neurological symptom pattern"},{"code":"6B23","name":"Health Anxiety","distinction":"Health anxiety lacks focal neurological symptoms"}],
    associatedFeatures: ["Depression","Anxiety","Trauma history","High disability"],
    severitySpecifiers: [{"level":"Mild","description":"Intermittent; manageable"},{"level":"Severe","description":"Wheelchair-dependent or persistent pseudoseizures"}],
    courseSpecifiers: ["With weakness or paralysis","With non-epileptic attacks","With movement disorder","With sensory symptoms","With speech symptoms"],
    developmentalPresentation: "Can occur in children; school refusal common sequela.",
    culturalConsiderations: "Mass psychogenic illness and culture-bound manifestations important to recognise.",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Any age; adolescent onset associated with better prognosis.",
    functionalImpact: "Can be profoundly disabling (non-ambulatory, severe pseudoseizures).",
    clinicalNotes: "Explain diagnosis using positive clinical signs (not diagnosis of exclusion). Physiotherapy is first-line for motor symptoms. CBT for non-epileptic attacks. Therapeutic relationship critical. Avoid unnecessary investigations.",
    relatedDisorders: ["6B60","6B23","6B41"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B62',
    disorderName: 'Psychological or Behavioural Factors Affecting Medical Disorder',
    category: 'Somatic Symptom and Related Disorders',
    description: "Category used when psychological or behavioural factors adversely affect a medical disorder by influencing its course, interfering with treatment adherence, or creating additional health risks.",
    essentialFeatures: ["Medical disorder present","Psychological/behavioural factors adversely affecting medical condition","Factors influence disease course, treatment, or outcomes","Not better explained by another mental disorder"],
    boundaryWithNormality: "Normal psychological distress about illness is expected; disorder requires demonstrably adverse effect on medical condition.",
    diagnosticRequirements: {
      required: ["Medical disorder present","Adverse psychological/behavioural influence demonstrated"],
      supporting: ["Non-adherence to treatment","Denial of illness","Health-risk behaviours"],
      exclusions: [],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 30, durationLabel: 'Persistent pattern',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B60","name":"SSD","distinction":"SSD is about somatic symptoms; this category is about psychological impact on actual medical disorder"}],
    associatedFeatures: ["Non-adherence","Health-risk behaviours","Delayed treatment-seeking"],
    severitySpecifiers: [],
    courseSpecifiers: ["With treatment non-adherence","With denial"],
    developmentalPresentation: "Common in chronic childhood conditions (diabetes, asthma).",
    culturalConsiderations: "Cultural beliefs about illness causation and treatment affect adherence.",
    genderRelatedFeatures: "Variable by medical condition.",
    ageRelatedFeatures: "Adolescents and elderly particularly at risk.",
    functionalImpact: "Worsened medical outcomes; increased mortality risk.",
    clinicalNotes: "Motivational interviewing for adherence. Collaborative care. Address health beliefs. Treat comorbid psychiatric conditions that impair adherence.",
    relatedDisorders: ["6B60","6B23"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B63',
    disorderName: 'Factitious Disorder Imposed on Self',
    category: 'Somatic Symptom and Related Disorders',
    description: "Intentional fabrication or induction of physical or psychological signs or symptoms without obvious external incentive, seeking to assume the sick role.",
    essentialFeatures: ["Intentional falsification of physical or psychological symptoms","Seeks sick role","No obvious external incentives (financial, legal)","Deceptive behaviour identified"],
    boundaryWithNormality: "Distinguished from malingering by absence of external incentive; from SSD by intentionality.",
    diagnosticRequirements: {
      required: ["Intentional falsification of illness","Seeking sick role"],
      supporting: ["Extensive medical history","Doctor shopping","Self-induction of symptoms"],
      exclusions: ["Malingering (external incentive present)"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Recurrent pattern',
      minSeverity: 2, severityLabel: 'Moderate to Severe',
    },
    differentialDiagnoses: [{"code":"6B60","name":"SSD","distinction":"SSD is unconscious; factitious is intentional"},{"code":"Malingering","name":"Malingering","distinction":"External incentive present in malingering"}],
    associatedFeatures: ["Medical training background","Frequent hospitalisations","Multiple surgical procedures","Other personality pathology"],
    severitySpecifiers: [{"level":"Episodic","description":"Discrete episodes"},{"level":"Persistent","description":"Persistent pattern"}],
    courseSpecifiers: ["Imposed on self","Imposed on another (Munchausen by proxy)"],
    developmentalPresentation: "More common in adults with healthcare backgrounds.",
    culturalConsiderations: "Healthcare system access and sick role cultural meaning vary.",
    genderRelatedFeatures: "Slightly more common in women for self-imposed; mothers for imposed on another.",
    ageRelatedFeatures: "Adults; imposed-on-another in mothers of young children.",
    functionalImpact: "Medical harm from unnecessary procedures; relationship disruption; healthcare burden.",
    clinicalNotes: "Confrontation rarely helpful; may trigger disengagement. Psychiatrist consultation essential. Focus on psychosocial needs underlying sick-role seeking. Safeguarding essential if imposed on another.",
    relatedDisorders: ["6B60"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B65',
    disorderName: 'Dissociative Identity Disorder',
    category: 'Dissociative Disorders',
    description: "Disruption of identity characterised by two or more distinct personality states or an experience of possession. Involves recurrent amnesia for events, personal information, and/or traumatic events inconsistent with ordinary forgetting. Not accepted as a normal cultural or religious practice.",
    essentialFeatures: ["Two or more distinct identity states (personality states)","Recurrent amnesia for everyday events, personal information, and/or trauma","Not due to substance or medical condition","Not accepted cultural/religious practice","Significant distress or functional impairment"],
    boundaryWithNormality: "Cultural possession states normalised in context; DID requires clinically significant impairment and amnesia.",
    diagnosticRequirements: {
      required: ["Two or more distinct identity states","Recurrent amnesia"],
      supporting: ["Identity alteration observable to others","Time loss","Finding unexplained objects or writings","Hearing voices of other identity states"],
      exclusions: ["Cultural/religious possession practice","Substance-induced"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Recurrent pattern',
      minSeverity: 3, severityLabel: 'Severe',
    },
    differentialDiagnoses: [{"code":"6B66","name":"Partial DID","distinction":"Partial DID: one dominant identity with intrusive alternate states"},{"code":"6B60.2","name":"Dissociative Amnesia","distinction":"Amnesia alone without distinct identity states"},{"code":"6D10","name":"BPD","distinction":"BPD identity disturbance lacks distinct alternate identity states"}],
    associatedFeatures: ["History of severe childhood trauma","Depression","PTSD","Self-harm","Suicidality","Somatic symptoms"],
    severitySpecifiers: [{"level":"Severe","description":"Significant amnesia; major functional impairment; multiple distinct identity states"}],
    courseSpecifiers: ["With depression","With PTSD","With self-harm"],
    developmentalPresentation: "Typically develops as response to severe, repeated childhood trauma.",
    culturalConsiderations: "Distinguish from culturally sanctioned possession/trance states. Cultural formulation essential.",
    genderRelatedFeatures: "Significantly more common in women (3:1 to 9:1 in clinical settings).",
    ageRelatedFeatures: "Childhood trauma creates DID; often not diagnosed until adulthood.",
    functionalImpact: "Severe impairment; unpredictable behaviour between states; major relationship disruption.",
    clinicalNotes: "Phase-based trauma treatment: stabilisation, trauma processing, integration. EMDR phase-oriented. Avoid premature trauma work. Long-term therapy typically needed.",
    relatedDisorders: ["6B41","6B45","6B66"],
    references: ["ICD-11 MMS 2024","DSM-5-TR 2022"]
  },
  {
    icdCode: '6B66',
    disorderName: 'Partial Dissociative Identity Disorder',
    category: 'Dissociative Disorders',
    description: "One dominant identity that functions in daily life, but with intrusive influences from one or more alternate identity states that do not fully take executive control. Associated with amnesia and usually severe trauma history.",
    essentialFeatures: ["Dominant identity state maintaining most daily functioning","Intrusive influence from alternate identity states (voices, impulses, flashbacks, incomplete switching)","Recurrent amnesia","Trauma history typically present","Not accepted cultural practice"],
    boundaryWithNormality: "Psychotic hallucinations versus dissociative voices: DID voices have distinct identities and trauma context.",
    diagnosticRequirements: {
      required: ["One dominant identity with intrusive alternate identity influences","Amnesia episodes"],
      supporting: ["Hearing voices of alternate states","Brief amnestic episodes","Trauma history"],
      exclusions: ["Full alternate identity takeover (use DID)","Cultural religious possession"],
      minRequired: 2, minSupporting: 1,
      minDurationDays: 0, durationLabel: 'Recurrent pattern',
      minSeverity: 2, severityLabel: 'Moderate to Severe',
    },
    differentialDiagnoses: [{"code":"6B65","name":"DID","distinction":"Full DID: alternate identities take executive control"},{"code":"6B61","name":"FNSD","distinction":"FNSD has neurological symptoms; partial DID has identity disturbance"}],
    associatedFeatures: ["Trauma history","Depression","Self-harm","Flashbacks","Voice-hearing"],
    severitySpecifiers: [],
    courseSpecifiers: ["With depression","With PTSD"],
    developmentalPresentation: "Childhood trauma origin typically.",
    culturalConsiderations: "Distinguish from culturally accepted voice-hearing or possession.",
    genderRelatedFeatures: "More common in women.",
    ageRelatedFeatures: "Often diagnosed in adulthood despite childhood origin.",
    functionalImpact: "Moderate to severe impairment; disruptive intrusions affect daily functioning.",
    clinicalNotes: "Phase-based trauma treatment as for DID. Stabilisation before trauma processing. Manage intrusive identity states through internal communication strategies.",
    relatedDisorders: ["6B65","6B41","6B45"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B6Y',
    disorderName: 'Other Specified Dissociative Disorder',
    category: 'Dissociative Disorders',
    description: "Dissociative disorder with significant dissociative symptoms causing distress or impairment that do not meet full criteria for any specific dissociative disorder.",
    essentialFeatures: ["Dissociative symptoms present","Full criteria not met for specific disorder","Significant distress or impairment"],
    boundaryWithNormality: "Requires significant impairment beyond normal absorption or daydreaming.",
    diagnosticRequirements: {
      required: ["Dissociative symptoms"],
      supporting: ["Depersonalisation","Derealisation","Amnesia episodes"],
      exclusions: [],
      minRequired: 1, minSupporting: 1,
      minDurationDays: 14, durationLabel: 'Variable',
      minSeverity: 1, severityLabel: 'Mild to Moderate',
    },
    differentialDiagnoses: [{"code":"6B65","name":"DID","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Cultural presentations may not fit standard criteria.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Variable.",
    functionalImpact: "Variable.",
    clinicalNotes: "Specify reason criteria not met. Stabilisation and trauma-informed approach.",
    relatedDisorders: ["6B65","6B41"],
    references: ["ICD-11 MMS 2024"]
  },
  {
    icdCode: '6B6Z',
    disorderName: 'Dissociative Disorder, Unspecified',
    category: 'Dissociative Disorders',
    description: "Dissociative disorder where insufficient information is available to make a specific diagnosis.",
    essentialFeatures: ["Dissociative features present","Specific diagnosis not determinable"],
    boundaryWithNormality: "Requires significant impairment.",
    diagnosticRequirements: {
      required: ["Dissociative symptoms"],
      supporting: [],
      exclusions: [],
      minRequired: 1, minSupporting: 0,
      minDurationDays: 0, durationLabel: 'Variable',
      minSeverity: 2, severityLabel: 'Moderate',
    },
    differentialDiagnoses: [{"code":"6B65","name":"DID","distinction":"Specify when criteria clear"}],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: "Variable.",
    culturalConsiderations: "Variable.",
    genderRelatedFeatures: "Variable.",
    ageRelatedFeatures: "Reassess.",
    functionalImpact: "Variable.",
    clinicalNotes: "Reassess to specify. Provide trauma-informed care.",
    relatedDisorders: ["6B65","6B60"],
    references: ["ICD-11 MMS 2024"]
  }
,
  {
  icdCode: "6B80",
  disorderName: "Anorexia nervosa",
  category: "Feeding or eating disorders",
  description: "Characterised by significantly low body weight for the individual’s height, age and developmental stage that is not due to another medical condition or to the unavailability of food. A commonly associated feature is an intense fear of gaining weight or becoming fat.",
  essentialFeatures: [
    "Significantly low body weight",
    "Persistent pattern of restrictive eating or other behaviours to prevent weight gain",
    "Distorted body image or undue influence of body weight on self-evaluation"
  ],
  boundaryWithNormality: "Dieting or fasting for religious/cultural reasons is not a disorder unless it meets the full criteria for AN and causes significant impairment.",
  diagnosticRequirements: {
    required: [
      "Significantly low body weight",
      "Restrictive eating pattern"
    ],
    supporting: [
      "Fear of weight gain",
      "Body image distortion",
      "Amenorrhea",
      "Hypothermia",
      "Bradycardia"
    ],
    exclusions: [
      "Weight loss primarily due to a medical condition"
    ],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 90,
    durationLabel: "Persistent pattern",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6B83",
      name: "Avoidant-restrictive food intake disorder",
      distinction: "No fear of weight gain or body image distortion in ARFID"
    },
    {
      code: "6B81",
      name: "Bulimia nervosa",
      distinction: "BN involves recurrent binge eating and does not require significantly low weight"
    }
  ],
  associatedFeatures: [
    "Depressed mood",
    "Obsessive-compulsive features related to food",
    "Perfectionism",
    "Social withdrawal"
  ],
  severitySpecifiers: [
    {
      level: "Mild",
      description: "BMI ≥ 17"
    },
    {
      level: "Moderate",
      description: "BMI 16–16.99"
    },
    {
      level: "Severe",
      description: "BMI < 16"
    }
  ],
  courseSpecifiers: [
    "Restricting pattern",
    "Binge-eating/purging pattern"
  ],
  developmentalPresentation: "Onset typically in adolescence. Younger children may present with failure to make expected weight gain rather than weight loss.",
  culturalConsiderations: "Fear of fatness may not be articulated in all cultures; somatic complaints or fear of stomach upset may be presented instead.",
  genderRelatedFeatures: "Much more common in females.",
  ageRelatedFeatures: "Rare onset after age 40.",
  functionalImpact: "Significant impairment in social, occupational, and physical functioning. High mortality rate.",
  clinicalNotes: "Medical monitoring of cardiovascular, metabolic, and bone health is essential.",
  relatedDisorders: [
    "6B81",
    "6B83"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B81",
  disorderName: "Bulimia nervosa",
  category: "Feeding or eating disorders",
  description: "Frequent, recurrent episodes of binge eating (e.g. once a week or more over a period of at least one month) accompanied by repeated inappropriate compensatory behaviours to prevent weight gain (e.g. self-induced vomiting, misuse of laxatives, fasting, excessive exercise).",
  essentialFeatures: [
    "Recurrent binge eating",
    "Recurrent inappropriate compensatory behaviours",
    "Undue influence of body weight/shape on self-evaluation"
  ],
  boundaryWithNormality: "Occasional overeating does not constitute binge eating; BN requires a sense of loss of control and compensatory behaviours.",
  diagnosticRequirements: {
    required: [
      "Binge eating",
      "Compensatory behaviours"
    ],
    supporting: [
      "Preoccupation with body shape",
      "Depressed mood",
      "Guilt after eating"
    ],
    exclusions: [
      "Meets criteria for Anorexia nervosa"
    ],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 30,
    durationLabel: "At least once a week for 1 month",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6B80",
      name: "Anorexia nervosa",
      distinction: "If significantly low weight is present, diagnose AN binge-eating/purging type"
    },
    {
      code: "6B82",
      name: "Binge eating disorder",
      distinction: "BED lacks regular inappropriate compensatory behaviours"
    }
  ],
  associatedFeatures: [
    "Impulsivity",
    "Substance use",
    "Electrolyte imbalances",
    "Dental enamel erosion"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Onset typically in late adolescence or early adulthood.",
  culturalConsiderations: "Prevalence is higher in cultures where thinness is highly valued.",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Usually presents in young adults.",
  functionalImpact: "Social impairment due to secrecy around eating; potential severe medical complications.",
  clinicalNotes: "Monitor electrolytes (especially potassium) if purging is frequent.",
  relatedDisorders: [
    "6B80",
    "6B82"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B82",
  disorderName: "Binge eating disorder",
  category: "Feeding or eating disorders",
  description: "Frequent, recurrent episodes of binge eating (e.g. once a week or more over a period of at least one month) accompanied by negative emotions such as guilt or disgust, but not regularly followed by inappropriate compensatory behaviours.",
  essentialFeatures: [
    "Recurrent binge eating",
    "Marked distress regarding binge eating",
    "Absence of regular compensatory behaviours"
  ],
  boundaryWithNormality: "Distinguished from simple overeating by the sense of lack of control and marked distress.",
  diagnosticRequirements: {
    required: [
      "Binge eating",
      "Distress"
    ],
    supporting: [
      "Eating much more rapidly than normal",
      "Eating until uncomfortably full",
      "Eating large amounts when not hungry",
      "Eating alone due to embarrassment",
      "Feeling disgusted with oneself"
    ],
    exclusions: [
      "Bulimia nervosa"
    ],
    minRequired: 2,
    minSupporting: 3,
    minDurationDays: 30,
    durationLabel: "At least once a week for 1 month",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6B81",
      name: "Bulimia nervosa",
      distinction: "BN involves regular compensatory behaviours"
    }
  ],
  associatedFeatures: [
    "Overweight or obesity",
    "Depression",
    "Anxiety"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Can occur in children but more commonly diagnosed in adults.",
  culturalConsiderations: "Observed across diverse cultural groups.",
  genderRelatedFeatures: "More balanced gender ratio compared to AN and BN, though still more common in females.",
  ageRelatedFeatures: "Can present across the lifespan.",
  functionalImpact: "Associated with impaired health-related quality of life and increased medical morbidity.",
  clinicalNotes: "Address both the eating behaviour and associated emotional distress/comorbidities.",
  relatedDisorders: [
    "6B81"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B83",
  disorderName: "Avoidant-restrictive food intake disorder",
  category: "Feeding or eating disorders",
  description: "Avoidance or restriction of food intake that results in significant weight loss, failure to achieve expected weight gain, or significant nutritional deficiency, not motivated by weight or shape concerns.",
  essentialFeatures: [
    "Avoidance/restriction of food intake",
    "Significant nutritional deficiency or weight loss",
    "Absence of body image distortion"
  ],
  boundaryWithNormality: "Picky eating is common in childhood; ARFID is diagnosed only when it causes significant physical or psychosocial impairment.",
  diagnosticRequirements: {
    required: [
      "Food avoidance/restriction",
      "Nutritional deficiency or weight loss/failure to gain weight"
    ],
    supporting: [
      "Lack of interest in eating",
      "Sensory-based avoidance",
      "Fear of aversive consequences of eating"
    ],
    exclusions: [
      "Anorexia nervosa",
      "Bulimia nervosa"
    ],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 30,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6B80",
      name: "Anorexia nervosa",
      distinction: "AN involves fear of weight gain and body image distortion"
    }
  ],
  associatedFeatures: [
    "Anxiety disorders",
    "Autism spectrum disorder",
    "ADHD"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Most commonly presents in infancy or early childhood but can persist or arise in adulthood.",
  culturalConsiderations: "Cultural food preferences should not be confused with ARFID.",
  genderRelatedFeatures: "More equal gender distribution than AN/BN.",
  ageRelatedFeatures: "Often begins in childhood.",
  functionalImpact: "Can require enteral feeding; significantly impairs family/social meals.",
  clinicalNotes: "Requires careful medical and nutritional assessment.",
  relatedDisorders: [
    "6B80"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B84",
  disorderName: "Pica",
  category: "Feeding or eating disorders",
  description: "Persistent eating of non-nutritive, non-food substances for a period of at least one month, inappropriate to the developmental level of the individual.",
  essentialFeatures: [
    "Eating non-nutritive, non-food substances",
    "Behaviour is not culturally supported",
    "Inappropriate to developmental level"
  ],
  boundaryWithNormality: "Mouthing of objects is normal in children under 2 years. Diagnosis usually not made under age 2.",
  diagnosticRequirements: {
    required: [
      "Eating non-food substances"
    ],
    supporting: [
      "Associated medical complications (e.g., intestinal obstruction)"
    ],
    exclusions: [
      "Culturally sanctioned practices"
    ],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "At least 1 month",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Intellectual developmental disorders",
    "Autism spectrum disorder",
    "Iron deficiency anemia"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Most common in childhood.",
  culturalConsiderations: "Some cultures sanction eating certain substances (e.g., clay); this is not pica.",
  genderRelatedFeatures: "Can occur in pregnant women.",
  ageRelatedFeatures: "Minimum mental age of 2 years required for diagnosis.",
  functionalImpact: "Can lead to severe medical emergencies (poisoning, blockages).",
  clinicalNotes: "Check for underlying nutritional deficiencies (e.g., zinc, iron).",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B85",
  disorderName: "Rumination-regurgitation disorder",
  category: "Feeding or eating disorders",
  description: "Intentional and repeated regurgitation of previously swallowed food, which may be re-chewed and re-swallowed, or deliberately spat out, occurring frequently (at least twice a week) for a period of at least one month.",
  essentialFeatures: [
    "Repeated regurgitation of food",
    "Not due to a gastrointestinal condition",
    "Not occurring exclusively during another eating disorder"
  ],
  boundaryWithNormality: "Distinguished from infant reflux which is involuntary and usually resolves.",
  diagnosticRequirements: {
    required: [
      "Regurgitation of food"
    ],
    supporting: [
      "Weight loss or failure to gain weight"
    ],
    exclusions: [
      "Gastrointestinal medical conditions (e.g., GERD)",
      "Anorexia nervosa"
    ],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "At least 1 month",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Intellectual developmental disorders"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Can present in infants, children, or adults.",
  culturalConsiderations: "None specific.",
  genderRelatedFeatures: "No established differences.",
  ageRelatedFeatures: "In infants, can remit spontaneously.",
  functionalImpact: "Can lead to malnutrition or dental problems.",
  clinicalNotes: "Behavioural interventions (e.g., diaphragmatic breathing) are often effective.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B8Y",
  disorderName: "Other specified feeding or eating disorder",
  category: "Feeding or eating disorders",
  description: "Symptoms characteristic of a feeding or eating disorder that cause clinically significant distress or impairment, but do not meet the full criteria for any specific disorder.",
  essentialFeatures: [
    "Eating disorder symptoms causing significant impairment",
    "Does not meet full criteria for a specific disorder"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Use when specific reasons for not meeting criteria are communicated.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6B8Z",
  disorderName: "Feeding or eating disorder, unspecified",
  category: "Feeding or eating disorders",
  description: "Symptoms characteristic of a feeding or eating disorder that cause clinically significant distress or impairment, but do not meet the full criteria for any specific disorder, and the clinician chooses not to specify the reason.",
  essentialFeatures: [
    "Eating disorder symptoms causing significant impairment",
    "Specific diagnostic criteria not met or insufficient information available"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Use primarily in emergency settings or when information is incomplete.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C00",
  disorderName: "Bodily distress disorder",
  category: "Disorders of bodily distress or bodily experience",
  description: "Characterised by the presence of bodily symptoms that are distressing to the individual, and excessive attention directed toward the symptoms, which may be manifested by repeated contact with health care providers.",
  essentialFeatures: [
    "Distressing bodily symptoms",
    "Excessive attention to symptoms",
    "Significant impairment in functioning"
  ],
  boundaryWithNormality: "Distinguished from normal worry about illness by the persistent, excessive, and impairing nature of the preoccupation.",
  diagnosticRequirements: {
    required: [
      "Distressing bodily symptoms",
      "Excessive attention to symptoms"
    ],
    supporting: [
      "Repeated medical consultations",
      "Avoidance of activities"
    ],
    exclusions: [
      "Delusional disorders"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "Several months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6B84",
      name: "Hypochondriasis",
      distinction: "In hypochondriasis, the focus is on having a disease rather than on the distressing somatic symptoms themselves."
    }
  ],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Frequent medical utilization"
  ],
  severitySpecifiers: [
    {
      level: "Mild",
      description: "Impact is noticeable but functioning is maintained"
    },
    {
      level: "Moderate",
      description: "Significant interference with daily life"
    },
    {
      level: "Severe",
      description: "Pervasive impairment"
    }
  ],
  courseSpecifiers: [],
  developmentalPresentation: "More commonly diagnosed in adults.",
  culturalConsiderations: "Somatic presentation of distress is normative in many cultures; ensure the attention to symptoms is excessive within the cultural context.",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Often begins in early adulthood.",
  functionalImpact: "High healthcare utilization, occupational impairment, disability.",
  clinicalNotes: "Avoid unnecessary medical investigations; focus on functional improvement.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C01",
  disorderName: "Body integrity dysphoria",
  category: "Disorders of bodily distress or bodily experience",
  description: "Characterised by an intense and persistent desire to become physically disabled in a significant way (e.g., major amputation, paraplegia, blindness), with the feeling that the disabled body is their \"true\" body.",
  essentialFeatures: [
    "Intense desire for a specific physical disability",
    "Feeling of mismatch between actual and desired body",
    "Preoccupation causes significant distress or impairment"
  ],
  boundaryWithNormality: "Unambiguously pathological desire for healthy body parts to be disabled/amputated.",
  diagnosticRequirements: {
    required: [
      "Desire for disability",
      "Significant distress/impairment"
    ],
    supporting: [
      "Pretending to be disabled",
      "Attempts to self-injure to achieve disability"
    ],
    exclusions: [
      "Psychotic disorders"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Secretive behaviour about the desire",
    "Depression related to having a non-disabled body"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Desire often begins in early childhood or adolescence.",
  culturalConsiderations: "Extremely rare condition, universally considered pathological.",
  genderRelatedFeatures: "May be more common in males (based on limited data).",
  ageRelatedFeatures: "Persistent throughout lifespan if not treated/addressed.",
  functionalImpact: "High risk of severe self-inflicted injury.",
  clinicalNotes: "Safety assessment is critical due to risk of self-amputation or purposeful injury.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C0Z",
  disorderName: "Bodily distress disorder, unspecified",
  category: "Disorders of bodily distress or bodily experience",
  description: "Symptoms characteristic of a bodily distress disorder that cause clinically significant distress or impairment, but do not meet the full criteria, or information is insufficient.",
  essentialFeatures: [
    "Distressing bodily symptoms",
    "Significant impairment"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Use when specific reasons for not meeting criteria are communicated.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C20",
  disorderName: "Disorder due to substance use",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A range of disorders resulting from the use of psychoactive substances, including intoxication, harmful use, dependence, and withdrawal.",
  essentialFeatures: [
    "Substance use causing significant harm, dependence, or intoxication/withdrawal"
  ],
  boundaryWithNormality: "Occasional substance use is not a disorder unless it causes significant harm, distress, or meets criteria for dependence/intoxication.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C20.0",
  disorderName: "Alcohol dependence",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A disorder of regulation of alcohol use arising from repeated or continuous use of alcohol. The characteristic feature is a strong internal drive to use alcohol, manifested by impaired ability to control use, increasing priority given to use over other activities, and persistence of use despite harm or negative consequences.",
  essentialFeatures: [
    "Impaired control over alcohol use",
    "Increasing priority given to alcohol",
    "Physiological features of dependence (tolerance, withdrawal)"
  ],
  boundaryWithNormality: "Distinguished from non-dependent hazardous drinking by the loss of control and physiological adaptations.",
  diagnosticRequirements: {
    required: [
      "Impaired control",
      "Priority given to alcohol use",
      "Physiological dependence or continued use despite harm"
    ],
    supporting: [
      "Tolerance",
      "Withdrawal symptoms upon cessation",
      "Craving"
    ],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 365,
    durationLabel: "Pattern over 12 months, or continuous over 1 month",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6C20.1",
      name: "Harmful pattern of alcohol use",
      distinction: "Does not meet criteria for dependence (lack of loss of control/physiological dependence)"
    }
  ],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Liver disease",
    "Social and occupational impairment"
  ],
  severitySpecifiers: [
    {
      level: "Mild",
      description: "Few symptoms beyond required"
    },
    {
      level: "Moderate",
      description: "Significant impairment"
    },
    {
      level: "Severe",
      description: "Pervasive impairment and medical complications"
    }
  ],
  courseSpecifiers: [
    "Currently using",
    "In early remission",
    "In sustained remission"
  ],
  developmentalPresentation: "Often develops over years; accelerated course possible in some.",
  culturalConsiderations: "Prevalence varies widely based on cultural acceptance of alcohol.",
  genderRelatedFeatures: "More common in males, but females may develop medical complications faster.",
  ageRelatedFeatures: "Can present from adolescence through late life.",
  functionalImpact: "Severe disruption of family, work, and health.",
  clinicalNotes: "Screen for medical complications and withdrawal risk before detoxification.",
  relatedDisorders: [
    "6C20.1",
    "6A70"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C20.1",
  disorderName: "Harmful pattern of alcohol use",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A pattern of alcohol use that has caused clinically significant damage to a person’s physical or mental health, or has resulted in behaviour leading to harm to the health of others.",
  essentialFeatures: [
    "Pattern of alcohol use",
    "Clinically significant physical or mental harm to self or others"
  ],
  boundaryWithNormality: "Requires actual harm, not just risk of harm.",
  diagnosticRequirements: {
    required: [
      "Alcohol use",
      "Evidence of harm"
    ],
    supporting: [
      "Negative social consequences",
      "Health decline"
    ],
    exclusions: [
      "Alcohol dependence"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 365,
    durationLabel: "Pattern over 12 months, or continuous over 1 month",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6C20.0",
      name: "Alcohol dependence",
      distinction: "Lacks loss of control and physiological dependence"
    }
  ],
  associatedFeatures: [
    "Injuries",
    "Relationship problems"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [
    "Episodic",
    "Continuous"
  ],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Varies by culture",
  genderRelatedFeatures: "More common in males",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Significant physical or mental harm",
  clinicalNotes: "Brief interventions are often effective.",
  relatedDisorders: [
    "6C20.0"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C20.2",
  disorderName: "Alcohol intoxication",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A clinically significant transient condition developing during or shortly after the consumption of alcohol, characterised by disturbances in level of consciousness, cognition, perception, affect, or behaviour.",
  essentialFeatures: [
    "Recent consumption of alcohol",
    "Clinically significant maladaptive behavioural or psychological changes"
  ],
  boundaryWithNormality: "Must cause clinically significant disturbance beyond mild social effects.",
  diagnosticRequirements: {
    required: [
      "Recent alcohol consumption",
      "Behavioural/psychological changes"
    ],
    supporting: [
      "Slurred speech",
      "Incoordination",
      "Unsteady gait",
      "Nystagmus",
      "Impairment in attention or memory",
      "Stupor or coma"
    ],
    exclusions: [
      "Due to another medical condition"
    ],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 1,
    durationLabel: "Transient",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    {
      level: "Uncomplicated",
      description: ""
    },
    {
      level: "With delirium",
      description: ""
    }
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Risk of injury or accidents",
  clinicalNotes: "Monitor airway and breathing in severe cases.",
  relatedDisorders: [
    "6C20.0"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C20.3",
  disorderName: "Alcohol withdrawal",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A cluster of symptoms, behaviours and/or physiological features that occur upon cessation or reduction of use of alcohol in individuals who have developed dependence or have used alcohol heavily for a prolonged period.",
  essentialFeatures: [
    "Cessation or reduction of heavy, prolonged alcohol use",
    "Specific withdrawal symptoms"
  ],
  boundaryWithNormality: "Simple hangover does not meet criteria; requires a clinical withdrawal syndrome.",
  diagnosticRequirements: {
    required: [
      "Cessation/reduction of alcohol"
    ],
    supporting: [
      "Autonomic hyperactivity (e.g., sweating, tachycardia)",
      "Increased hand tremor",
      "Insomnia",
      "Nausea or vomiting",
      "Transient visual, tactile, or auditory hallucinations or illusions",
      "Psychomotor agitation",
      "Anxiety",
      "Generalized tonic-clonic seizures"
    ],
    exclusions: [
      "Symptoms not due to another condition"
    ],
    minRequired: 1,
    minSupporting: 2,
    minDurationDays: 1,
    durationLabel: "Acute",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    {
      level: "Uncomplicated",
      description: ""
    },
    {
      level: "With perceptual disturbances",
      description: ""
    },
    {
      level: "With seizures",
      description: ""
    },
    {
      level: "With delirium",
      description: ""
    }
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Can be life-threatening",
  clinicalNotes: "Medical management often required (e.g., benzodiazepines).",
  relatedDisorders: [
    "6C20.0"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C21",
  disorderName: "Cannabis-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A range of disorders resulting from the use of cannabis, including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Cannabis use causing significant impairment, distress, or withdrawal/intoxication"
  ],
  boundaryWithNormality: "Occasional use without harm or dependence is not a disorder.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category for cannabis disorders.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C22",
  disorderName: "Synthetic cannabinoid-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A range of disorders resulting from the use of synthetic cannabinoids, including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Synthetic cannabinoid use causing significant impairment or distress"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Can have more severe psychiatric and physical side effects than natural cannabis.",
  clinicalNotes: "Toxicity can be severe and unpredictable.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C23",
  disorderName: "Opioid-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A range of disorders resulting from the use of opioids, including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Opioid use causing significant impairment, distress, dependence, or intoxication/withdrawal"
  ],
  boundaryWithNormality: "Use of prescribed opioids exactly as directed without loss of control or harm is not a disorder, even if physiological tolerance/withdrawal develops.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "High risk of fatal overdose.",
  clinicalNotes: "Parent category for opioid disorders.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C24",
  disorderName: "Sedative or hypnotic-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "A range of disorders resulting from the use of sedatives, hypnotics, or anxiolytics (e.g., benzodiazepines), including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Sedative/hypnotic use causing significant impairment, distress, dependence, or intoxication/withdrawal"
  ],
  boundaryWithNormality: "Use of prescribed medications exactly as directed without loss of control or harm is not a disorder.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category for sedative/hypnotic disorders. Withdrawal can be life-threatening.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C25",
  disorderName: "Cocaine-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of cocaine, including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Cocaine use causing significant impairment, distress, dependence, or intoxication/withdrawal"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category for cocaine disorders.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C26",
  disorderName: "Stimulant-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of stimulants (e.g., amphetamine, methamphetamine), including dependence, harmful use, intoxication, and withdrawal.",
  essentialFeatures: [
    "Stimulant use causing significant impairment, distress, dependence, or intoxication/withdrawal"
  ],
  boundaryWithNormality: "Use of prescribed stimulants for ADHD exactly as directed is not a disorder.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C27",
  disorderName: "Caffeine-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of caffeine, primarily intoxication and withdrawal. Note: Caffeine dependence is not recognized as a disorder in ICD-11.",
  essentialFeatures: [
    "Caffeine use causing clinically significant intoxication or withdrawal syndromes"
  ],
  boundaryWithNormality: "Regular caffeine use without significant distress or withdrawal impairment is normative.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C28",
  disorderName: "Hallucinogen-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of hallucinogens (e.g., LSD, psilocybin).",
  essentialFeatures: [
    "Hallucinogen use causing significant impairment, distress, or intoxication"
  ],
  boundaryWithNormality: "Culturally sanctioned use in specific contexts may not qualify if no impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C29",
  disorderName: "Nicotine-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of nicotine, primarily dependence and withdrawal.",
  essentialFeatures: [
    "Nicotine use causing dependence or withdrawal"
  ],
  boundaryWithNormality: "Infrequent use without dependence or withdrawal may not meet criteria.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C2A",
  disorderName: "Volatile inhalant-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of volatile inhalants (e.g., glue, solvents).",
  essentialFeatures: [
    "Inhalant use causing significant impairment, distress, dependence, or intoxication"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "High risk of brain damage or sudden death.",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C2B",
  disorderName: "MDMA-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of MDMA (ecstasy) or related drugs.",
  essentialFeatures: [
    "MDMA use causing significant impairment, distress, or intoxication"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C2C",
  disorderName: "Dissociative drug-related disorder",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of dissociative drugs (e.g., PCP, ketamine).",
  essentialFeatures: [
    "Dissociative drug use causing significant impairment, distress, or intoxication"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C2D",
  disorderName: "Multiple specified substances",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of multiple specified psychoactive substances, where no single substance dominates the clinical presentation.",
  essentialFeatures: [
    "Use of multiple substances causing significant impairment"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C2E",
  disorderName: "Other specified psychoactive substance",
  category: "Disorders due to substance use or addictive behaviours",
  description: "Disorders resulting from the use of other specified psychoactive substances not classified elsewhere.",
  essentialFeatures: [
    "Use of a specified substance causing significant impairment"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C40",
  disorderName: "Gambling disorder",
  category: "Disorders due to addictive behaviours",
  description: "A pattern of persistent or recurrent gambling behaviour, which may be online or offline, manifested by impaired control over gambling, increasing priority given to gambling over other life interests, and continuation of gambling despite negative consequences.",
  essentialFeatures: [
    "Impaired control over gambling",
    "Increasing priority given to gambling",
    "Continuation despite negative consequences"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment in personal, family, social, educational, occupational or other important areas of functioning.",
  diagnosticRequirements: {
    required: [
      "Impaired control",
      "Increasing priority",
      "Continuation despite harm"
    ],
    supporting: [
      "Chasing losses",
      "Lying about gambling",
      "Relying on others for money to relieve gambling debt"
    ],
    exclusions: [
      "Bipolar disorder (manic episode)"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 365,
    durationLabel: "Pattern normally evident over at least 12 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Substance use"
  ],
  severitySpecifiers: [
    "Predominantly online",
    "Predominantly offline"
  ],
  courseSpecifiers: [
    "Episodic",
    "Continuous"
  ],
  developmentalPresentation: "Usually begins in adolescence or early adulthood.",
  culturalConsiderations: "Cultural acceptance of gambling varies.",
  genderRelatedFeatures: "Historically more common in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe financial, relationship, and legal consequences.",
  clinicalNotes: "Assess suicide risk.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C50",
  disorderName: "Gaming disorder",
  category: "Disorders due to addictive behaviours",
  description: "A pattern of persistent or recurrent gaming behaviour, which may be online or offline, manifested by impaired control over gaming, increasing priority given to gaming over other activities, and continuation of gaming despite negative consequences.",
  essentialFeatures: [
    "Impaired control over gaming",
    "Increasing priority given to gaming",
    "Continuation despite negative consequences"
  ],
  boundaryWithNormality: "Intense gaming is not a disorder unless it causes significant functional impairment and meets criteria for loss of control.",
  diagnosticRequirements: {
    required: [
      "Impaired control",
      "Increasing priority",
      "Continuation despite harm"
    ],
    supporting: [
      "Withdrawal-like symptoms (irritability when not gaming)",
      "Tolerance (need for longer sessions)"
    ],
    exclusions: [],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 365,
    durationLabel: "Pattern normally evident over at least 12 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Sleep deprivation",
    "Dietary neglect",
    "Depression"
  ],
  severitySpecifiers: [
    "Predominantly online",
    "Predominantly offline"
  ],
  courseSpecifiers: [
    "Episodic",
    "Continuous"
  ],
  developmentalPresentation: "Commonly arises in adolescence.",
  culturalConsiderations: "Highly prevalent globally.",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Younger individuals may have shorter duration requirement if symptoms are severe.",
  functionalImpact: "Educational failure, social isolation.",
  clinicalNotes: "Family involvement is often required for treatment in adolescents.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C51",
  disorderName: "Hazardous gaming",
  category: "Disorders due to addictive behaviours",
  description: "A pattern of gaming that appreciably increases the risk of harmful physical or mental health consequences to the individual or to others around them, but does not yet meet full criteria for gaming disorder.",
  essentialFeatures: [
    "Pattern of gaming that risks significant harm",
    "Does not meet full criteria for gaming disorder"
  ],
  boundaryWithNormality: "Distinguished from normal gaming by the presence of significant risk or emerging negative consequences.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Considered a risk factor or precursor.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C5Y",
  disorderName: "Other specified disorder due to addictive behaviours",
  category: "Disorders due to addictive behaviours",
  description: "A disorder characterised by a pattern of addictive behaviour other than gambling or gaming, causing clinically significant impairment.",
  essentialFeatures: [
    "Addictive behaviour causing impairment",
    "Not gambling or gaming"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Specify the behaviour (e.g., compulsive buying, internet use).",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C5Z",
  disorderName: "Disorder due to addictive behaviours, unspecified",
  category: "Disorders due to addictive behaviours",
  description: "Symptoms of an addictive behaviour disorder that cause impairment but do not meet full criteria or lack sufficient information.",
  essentialFeatures: [
    "Addictive behaviour causing impairment"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C70",
  disorderName: "Impulse control disorder",
  category: "Impulse control disorders",
  description: "A group of disorders characterised by the repeated failure to resist an impulse, drive, or urge to perform an act that is rewarding to the person, despite longer-term harm.",
  essentialFeatures: [
    "Failure to resist impulses",
    "Action provides short-term reward/relief",
    "Long-term harm"
  ],
  boundaryWithNormality: "Requires clinically significant impairment or harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C70.0",
  disorderName: "Pyromania",
  category: "Impulse control disorders",
  description: "Characterised by multiple acts of, or attempts at, setting fire to property or other objects, without apparent motive (e.g., financial gain, revenge), along with an intense preoccupation with fire and its context.",
  essentialFeatures: [
    "Multiple acts of fire-setting without motive",
    "Preoccupation with fire",
    "Tension/arousal before the act and relief/pleasure afterwards"
  ],
  boundaryWithNormality: "Distinguished from arson by the lack of external motivation (money, revenge, politics).",
  diagnosticRequirements: {
    required: [
      "Multiple acts of fire-setting",
      "Lack of apparent motive",
      "Preoccupation with fire",
      "Tension before, relief after"
    ],
    supporting: [
      "Watching fires in local neighbourhood",
      "Fascination with fire service equipment"
    ],
    exclusions: [
      "Conduct disorder",
      "Manic episode",
      "Substance intoxication"
    ],
    minRequired: 4,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Multiple episodes",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Alcohol use",
    "Other impulse control disorders"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "May begin in childhood.",
  culturalConsiderations: "None specific.",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe legal and safety consequences.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C70.1",
  disorderName: "Kleptomania",
  category: "Impulse control disorders",
  description: "Characterised by the recurrent failure to resist impulses to steal objects that are not needed for personal use or for their monetary value.",
  essentialFeatures: [
    "Recurrent failure to resist stealing objects not needed for use/value",
    "Increasing sense of tension before stealing",
    "Pleasure, gratification, or relief at the time of committing the theft"
  ],
  boundaryWithNormality: "Distinguished from ordinary theft by the lack of utility or monetary value of the stolen items and the impulse-driven nature of the act.",
  diagnosticRequirements: {
    required: [
      "Recurrent failure to resist stealing",
      "Objects not needed",
      "Tension before, relief during/after"
    ],
    supporting: [
      "Hoarding or throwing away stolen items",
      "Guilt or depression following the act"
    ],
    exclusions: [
      "Stealing due to anger/vengeance",
      "Conduct disorder",
      "Antisocial personality disorder",
      "Manic episode"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Eating disorders"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Often begins in adolescence.",
  culturalConsiderations: "None specific.",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Legal problems, distress, impaired relationships.",
  clinicalNotes: "Individuals often experience significant guilt.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C70.2",
  disorderName: "Compulsive sexual behaviour disorder",
  category: "Impulse control disorders",
  description: "Characterised by a persistent pattern of failure to control intense, repetitive sexual impulses or urges resulting in repetitive sexual behaviour.",
  essentialFeatures: [
    "Failure to control intense sexual impulses",
    "Sexual behaviour becomes a central focus of life to the neglect of health/care/interests",
    "Unsuccessful efforts to reduce the behaviour",
    "Continued behaviour despite adverse consequences"
  ],
  boundaryWithNormality: "Must cause marked distress or significant impairment. High sexual desire alone is not a disorder.",
  diagnosticRequirements: {
    required: [
      "Failure to control sexual impulses",
      "Neglect of other areas of life",
      "Unsuccessful efforts to stop",
      "Continuation despite harm"
    ],
    supporting: [
      "Using sexual behaviour to cope with negative mood"
    ],
    exclusions: [
      "Paraphilic disorders",
      "Manic episodes"
    ],
    minRequired: 4,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Substance use"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Often begins in late adolescence or early adulthood.",
  culturalConsiderations: "Must not be diagnosed solely based on moral distress over sexual behaviour.",
  genderRelatedFeatures: "More commonly diagnosed in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe relationship, occupational, and financial consequences.",
  clinicalNotes: "Distress related solely to moral judgments about one's sexual orientation or preferences is not grounds for this diagnosis.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C71",
  disorderName: "Intermittent explosive disorder",
  category: "Impulse control disorders",
  description: "Characterised by repeated, brief episodes of verbal or physical aggression or destruction of property that represent a failure to control aggressive impulses, with the intensity of the outburst or degree of aggressiveness being grossly out of proportion to the provocation or precipitating psychosocial stressors.",
  essentialFeatures: [
    "Recurrent behavioural outbursts representing a failure to control aggressive impulses",
    "Outbursts are grossly out of proportion to provocation",
    "Outbursts are not premeditated and are not committed to achieve a tangible objective"
  ],
  boundaryWithNormality: "Normal anger is proportionate and goal-directed. IED involves disproportionate, impulsive rage.",
  diagnosticRequirements: {
    required: [
      "Recurrent aggressive outbursts",
      "Disproportionate to provocation",
      "Not premeditated"
    ],
    supporting: [
      "Rapid onset of outbursts",
      "Post-outburst distress/remorse"
    ],
    exclusions: [
      "Antisocial personality disorder",
      "Borderline personality disorder",
      "Substance intoxication",
      "Conduct disorder"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Substance use"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Typically begins in late childhood or adolescence.",
  culturalConsiderations: "Assess provocation in cultural context.",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Less common in older adults.",
  functionalImpact: "Job loss, school suspension, divorce, legal issues.",
  clinicalNotes: "Must cause marked distress or impairment in occupational/interpersonal functioning.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C7Y",
  disorderName: "Other specified impulse control disorder",
  category: "Impulse control disorders",
  description: "Symptoms of an impulse control disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder.",
  essentialFeatures: [
    "Impulse control symptoms causing impairment"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C7Z",
  disorderName: "Impulse control disorder, unspecified",
  category: "Impulse control disorders",
  description: "Symptoms of an impulse control disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder, reason unspecified.",
  essentialFeatures: [
    "Impulse control symptoms causing impairment"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C90",
  disorderName: "Oppositional defiant disorder",
  category: "Disruptive behaviour or dissocial disorders",
  description: "A persistent pattern of markedly defiant, disobedient, provocative or spiteful behaviour that occurs more frequently than is typically observed in individuals of comparable age and developmental level.",
  essentialFeatures: [
    "Persistent defiant or disobedient behaviour",
    "More frequent/severe than typical for age"
  ],
  boundaryWithNormality: "Must cause clinically significant impairment or distress and be outside the normal range of oppositional behaviour for the child's developmental stage.",
  diagnosticRequirements: {
    required: [
      "Defiant/provocative behaviour"
    ],
    supporting: [
      "Losing temper",
      "Arguing with adults",
      "Deliberately annoying others",
      "Blaming others for mistakes",
      "Being touchy or easily annoyed",
      "Being angry or resentful"
    ],
    exclusions: [
      "Behaviour occurs exclusively during a mood or psychotic disorder"
    ],
    minRequired: 4,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6C91",
      name: "Conduct-dissocial disorder",
      distinction: "CD involves more severe violations of others rights or societal norms"
    }
  ],
  associatedFeatures: [
    "ADHD",
    "Learning disorders",
    "Substance use"
  ],
  severitySpecifiers: [
    {
      level: "Mild",
      description: "Symptoms confined to one setting"
    },
    {
      level: "Moderate",
      description: "Symptoms in two settings"
    },
    {
      level: "Severe",
      description: "Symptoms in three or more settings"
    }
  ],
  courseSpecifiers: [
    "With chronic irritability-anger"
  ],
  developmentalPresentation: "Symptoms usually appear during preschool years.",
  culturalConsiderations: "Assess what is considered normative opposition in the child's culture.",
  genderRelatedFeatures: "More common in males before puberty.",
  ageRelatedFeatures: "Rarely diagnosed after early adolescence.",
  functionalImpact: "Significant impairment in family and school functioning.",
  clinicalNotes: "Parent management training is a first-line treatment.",
  relatedDisorders: [
    "6C91",
    "6A60"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C91",
  disorderName: "Conduct-dissocial disorder",
  category: "Disruptive behaviour or dissocial disorders",
  description: "A repetitive and persistent pattern of behaviour in which the basic rights of others or major age-appropriate societal norms or rules are violated.",
  essentialFeatures: [
    "Persistent violation of others rights or societal norms",
    "Significant impairment in functioning"
  ],
  boundaryWithNormality: "Isolated acts of antisocial behaviour do not qualify; must be a persistent pattern.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C91.0",
  disorderName: "Childhood-onset conduct disorder",
  category: "Disruptive behaviour or dissocial disorders",
  description: "A pattern of conduct disorder where at least one symptom characteristic of conduct disorder was present prior to age 10 years.",
  essentialFeatures: [
    "Violation of rights/norms",
    "Onset before age 10"
  ],
  boundaryWithNormality: "Requires a persistent pattern, not isolated acts.",
  diagnosticRequirements: {
    required: [
      "Onset before age 10",
      "Violation of rights/norms"
    ],
    supporting: [
      "Aggression to people and animals",
      "Destruction of property",
      "Deceitfulness or theft",
      "Serious violations of rules"
    ],
    exclusions: [],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 365,
    durationLabel: "Pattern over 12 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "ADHD",
    "Lower verbal IQ",
    "Peer rejection"
  ],
  severitySpecifiers: [
    "Mild",
    "Moderate",
    "Severe"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Typically more aggressive and more likely to persist into adulthood than adolescent-onset.",
  culturalConsiderations: "Consider environmental context (e.g., high-crime areas).",
  genderRelatedFeatures: "Much more common in males.",
  ageRelatedFeatures: "Diagnosed prior to age 10.",
  functionalImpact: "High risk for adult antisocial personality disorder and criminal behaviour.",
  clinicalNotes: "Early intervention is critical.",
  relatedDisorders: [
    "6C90"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C91.1",
  disorderName: "Adolescent-onset conduct disorder",
  category: "Disruptive behaviour or dissocial disorders",
  description: "A pattern of conduct disorder where no symptoms characteristic of conduct disorder were present prior to age 10 years.",
  essentialFeatures: [
    "Violation of rights/norms",
    "Onset at or after age 10"
  ],
  boundaryWithNormality: "Requires a persistent pattern, not isolated acts.",
  diagnosticRequirements: {
    required: [
      "Onset after age 10",
      "Violation of rights/norms"
    ],
    supporting: [
      "Aggression",
      "Destruction of property",
      "Deceitfulness",
      "Rule violations"
    ],
    exclusions: [],
    minRequired: 2,
    minSupporting: 1,
    minDurationDays: 365,
    durationLabel: "Pattern over 12 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Peer influence",
    "Substance use"
  ],
  severitySpecifiers: [
    "Mild",
    "Moderate",
    "Severe"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Individuals are less likely to display aggressive behaviours and have more normative peer relationships compared to childhood-onset.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More balanced male-to-female ratio than childhood-onset.",
  ageRelatedFeatures: "Diagnosed after age 10.",
  functionalImpact: "Often remits by adulthood, though some risk remains.",
  clinicalNotes: "Peer group interventions can be effective or sometimes iatrogenic if grouping antisocial youth together.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C91.2",
  disorderName: "Conduct disorder, unspecified onset",
  category: "Disruptive behaviour or dissocial disorders",
  description: "A pattern of conduct disorder where the criteria for the disorder are met, but there is not enough information available to determine whether the onset was before or after age 10 years.",
  essentialFeatures: [
    "Violation of rights/norms",
    "Onset age unknown"
  ],
  boundaryWithNormality: "Requires a persistent pattern, not isolated acts.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C92",
  disorderName: "Conduct-dissocial disorder with limited prosocial emotions",
  category: "Disruptive behaviour or dissocial disorders",
  description: "Conduct-dissocial disorder characterised by a persistent lack of empathy, guilt, or remorse; superficial or deficient affect; and a lack of concern about performance in important activities.",
  essentialFeatures: [
    "Meets criteria for conduct disorder",
    "Persistent lack of prosocial emotions (callous-unemotional traits)"
  ],
  boundaryWithNormality: "Callous traits must be persistent over multiple settings and relationships.",
  diagnosticRequirements: {
    required: [
      "Meets criteria for conduct disorder",
      "Limited prosocial emotions"
    ],
    supporting: [
      "Lack of remorse or guilt",
      "Callous-lack of empathy",
      "Unconcerned about performance",
      "Shallow or deficient affect"
    ],
    exclusions: [],
    minRequired: 2,
    minSupporting: 2,
    minDurationDays: 365,
    durationLabel: "Pattern over 12 months",
    minSeverity: 3,
    severityLabel: "Severe"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "High risk for psychopathy in adulthood",
    "Severe aggression"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Trait-like presentation visible early.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe disruption of social functioning; poor response to typical parenting/behavioural interventions.",
  clinicalNotes: "Requires specialised interventions focusing on reward rather than punishment.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C9Y",
  disorderName: "Other specified disruptive behaviour disorder",
  category: "Disruptive behaviour or dissocial disorders",
  description: "Symptoms of a disruptive behaviour disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder.",
  essentialFeatures: [
    "Disruptive behaviour causing impairment"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6C9Z",
  disorderName: "Disruptive behaviour disorder, unspecified",
  category: "Disruptive behaviour or dissocial disorders",
  description: "Symptoms of a disruptive behaviour disorder that cause clinically significant distress or impairment, but do not meet the full criteria for a specific disorder, reason unspecified.",
  essentialFeatures: [
    "Disruptive behaviour causing impairment"
  ],
  boundaryWithNormality: "Requires clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D10",
  disorderName: "Personality disorder",
  category: "Personality disorders and related traits",
  description: "Characterised by problems in functioning of aspects of the self and/or interpersonal dysfunction that have persisted over an extended period of time (e.g., 2 years or more). The disturbance is manifest in patterns of cognition, emotional experience, emotional expression, and behaviour that are maladaptive.",
  essentialFeatures: [
    "Long-standing problems in self-functioning (e.g., identity, self-worth, self-direction)",
    "Long-standing problems in interpersonal functioning (e.g., ability to develop and maintain close relationships, conflict)",
    "Patterns are maladaptive and relatively inflexible"
  ],
  boundaryWithNormality: "Distinguished from normal personality variations by the presence of significant impairment in personal, family, social, educational, occupational or other important areas of functioning.",
  diagnosticRequirements: {
    required: [
      "Self dysfunction",
      "Interpersonal dysfunction",
      "Persistent pattern (≥2 years)",
      "Significant impairment"
    ],
    supporting: [
      "Rigid/inflexible responses to stress",
      "Emotional dysregulation"
    ],
    exclusions: [
      "Disturbance exclusively due to severe mental or neurocognitive disorder"
    ],
    minRequired: 4,
    minSupporting: 0,
    minDurationDays: 730,
    durationLabel: "≥2 years",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety",
    "Substance use",
    "Self-harm"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Typically apparent by late adolescence or early adulthood, but can be diagnosed in adolescence if unusually severe.",
  culturalConsiderations: "Traits must be evaluated relative to cultural norms.",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Traits often become less severe or change presentation in late adulthood.",
  functionalImpact: "Variable depending on severity.",
  clinicalNotes: "ICD-11 dimensional approach replaces previous categorical types (e.g., Avoidant, Dependent).",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D10.0",
  disorderName: "Mild personality disorder",
  category: "Personality disorders and related traits",
  description: "Personality disorder of mild severity, causing some distress or impairment in social, occupational, or other important areas of functioning, but the individual is generally able to maintain most roles and relationships.",
  essentialFeatures: [
    "Meets criteria for Personality Disorder",
    "Mild severity of dysfunction"
  ],
  boundaryWithNormality: "Impairment is noticeable but not pervasive.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Mild to moderate.",
  clinicalNotes: "",
  relatedDisorders: [
    "6D10"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D10.1",
  disorderName: "Moderate personality disorder",
  category: "Personality disorders and related traits",
  description: "Personality disorder of moderate severity, with marked problems in self and interpersonal functioning that are pervasive across multiple contexts and lead to significant impairment in multiple life areas.",
  essentialFeatures: [
    "Meets criteria for Personality Disorder",
    "Moderate severity of dysfunction"
  ],
  boundaryWithNormality: "Impairment is pervasive and significant.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Significant.",
  clinicalNotes: "",
  relatedDisorders: [
    "6D10"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D10.2",
  disorderName: "Severe personality disorder",
  category: "Personality disorders and related traits",
  description: "Personality disorder of severe severity, with severe problems in self and interpersonal functioning that are highly pervasive, inflexible, and lead to severe impairment across almost all life areas.",
  essentialFeatures: [
    "Meets criteria for Personality Disorder",
    "Severe severity of dysfunction",
    "Risk of harm to self or others may be present"
  ],
  boundaryWithNormality: "Extreme impairment, often requiring extensive support.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Pervasive and severe.",
  clinicalNotes: "",
  relatedDisorders: [
    "6D10"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11",
  disorderName: "Prominent personality traits or patterns",
  category: "Personality disorders and related traits",
  description: "Trait domain qualifiers that can be used to describe the specific clinical features of a personality disorder.",
  essentialFeatures: [
    "Trait domain specifiers for Personality Disorder"
  ],
  boundaryWithNormality: "Used as specifiers.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category for traits.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.0",
  disorderName: "Negative affectivity",
  category: "Personality disorders and related traits",
  description: "A tendency to experience a broad range of negative emotions with a frequency and intensity out of proportion to the situation (e.g., anxiety, anger, vulnerability, depression).",
  essentialFeatures: [
    "Frequent and intense negative emotions",
    "Emotional lability",
    "Poor emotion regulation"
  ],
  boundaryWithNormality: "Significantly more intense/frequent than normative.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Trait specifier.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.1",
  disorderName: "Detachment",
  category: "Personality disorders and related traits",
  description: "A tendency to maintain interpersonal distance (social detachment) and emotional distance (emotional detachment).",
  essentialFeatures: [
    "Social detachment (avoidance of social interactions, lack of friendships)",
    "Emotional detachment (limited emotional expression, restricted affect)"
  ],
  boundaryWithNormality: "Distinct from introversion by the marked impairment in interpersonal functioning.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Trait specifier.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.2",
  disorderName: "Dissociality",
  category: "Personality disorders and related traits",
  description: "A disregard for the rights and feelings of others, encompassing both self-centeredness and lack of empathy.",
  essentialFeatures: [
    "Callousness, lack of empathy",
    "Ruthlessness, manipulation, or exploitation",
    "Hostility or aggression"
  ],
  boundaryWithNormality: "Markedly beyond normative self-interest.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Trait specifier.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.3",
  disorderName: "Disinhibition",
  category: "Personality disorders and related traits",
  description: "A tendency to act rashly based on immediate internal or external stimuli, without consideration of potential negative consequences.",
  essentialFeatures: [
    "Impulsivity",
    "Distractibility",
    "Irresponsibility",
    "Recklessness"
  ],
  boundaryWithNormality: "Markedly beyond normative impulsivity.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Trait specifier.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.4",
  disorderName: "Anankastia",
  category: "Personality disorders and related traits",
  description: "A narrow focus on one’s rigid standard of perfection and of right and wrong, and on controlling one’s own and others’ behaviour to ensure conformity to these standards.",
  essentialFeatures: [
    "Perfectionism",
    "Rigidity",
    "Stubbornness",
    "Controlling behaviour",
    "Preoccupation with rules/details"
  ],
  boundaryWithNormality: "Markedly beyond normative conscientiousness.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Trait specifier.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D11.5",
  disorderName: "Borderline pattern",
  category: "Personality disorders and related traits",
  description: "A pattern of instability of interpersonal relationships, self-image, and affects, and marked impulsivity.",
  essentialFeatures: [
    "Frantic efforts to avoid abandonment",
    "Unstable relationships",
    "Identity disturbance",
    "Impulsivity in self-damaging areas",
    "Recurrent suicidal behaviour/self-mutilation",
    "Affective instability",
    "Chronic feelings of emptiness",
    "Inappropriate anger",
    "Transient paranoia or dissociation"
  ],
  boundaryWithNormality: "Pervasive pattern causing severe distress or impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Pattern specifier (retained from DSM-5/ICD-10 to ease transition).",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D30",
  disorderName: "Factitious disorder imposed on self",
  category: "Factitious disorders",
  description: "Falsification of physical or psychological signs or symptoms, or induction of injury or disease, associated with identified deception. The individual presents themselves to others as ill, impaired, or injured. The deceptive behaviour is evident even in the absence of obvious external rewards.",
  essentialFeatures: [
    "Falsification of symptoms or induction of injury/disease in oneself",
    "Presentation as ill or impaired",
    "Absence of obvious external reward (e.g., financial gain)"
  ],
  boundaryWithNormality: "Distinct from malingering where there is a clear external incentive.",
  diagnosticRequirements: {
    required: [
      "Falsification/induction of symptoms in self",
      "Deceptive behaviour",
      "No obvious external reward"
    ],
    supporting: [
      "Extensive medical history across multiple hospitals",
      "Symptoms only occur when observed",
      "Eagerness to undergo procedures"
    ],
    exclusions: [
      "Malingering",
      "Delusional disorder"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [
    {
      code: "6C20",
      name: "Bodily distress disorder",
      distinction: "In BDD, symptoms are not intentionally produced or feigned."
    }
  ],
  associatedFeatures: [
    "Personality disorder traits (especially borderline)",
    "Depression",
    "Healthcare profession background"
  ],
  severitySpecifiers: [
    "Single episode",
    "Recurrent episodes"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in early adulthood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "High risk of iatrogenic complications and severe morbidity.",
  clinicalNotes: "Can be life-threatening. Confrontation should be handled carefully.",
  relatedDisorders: [
    "6D31"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D31",
  disorderName: "Factitious disorder imposed on another",
  category: "Factitious disorders",
  description: "Falsification of physical or psychological signs or symptoms, or induction of injury or disease, in another person (the victim). The perpetrator presents the victim to others as ill, impaired, or injured.",
  essentialFeatures: [
    "Falsification of symptoms or induction of injury/disease in another person",
    "Presentation of the victim as ill",
    "Absence of obvious external reward for the perpetrator"
  ],
  boundaryWithNormality: "Considered a form of abuse; clearly pathological.",
  diagnosticRequirements: {
    required: [
      "Falsification/induction of symptoms in another",
      "Deceptive behaviour by perpetrator",
      "No obvious external reward"
    ],
    supporting: [
      "Victims symptoms improve when separated from perpetrator"
    ],
    exclusions: [
      "Malingering by proxy (e.g., for financial gain)"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 3,
    severityLabel: "Severe"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Perpetrator often has healthcare knowledge"
  ],
  severitySpecifiers: [
    "Single episode",
    "Recurrent episodes"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Victims are usually young children, elderly, or disabled individuals.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Perpetrators are predominantly female (often the mother).",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe harm or death to the victim.",
  clinicalNotes: "Requires immediate child/adult protection involvement.",
  relatedDisorders: [
    "6D30"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D3Z",
  disorderName: "Factitious disorders, unspecified",
  category: "Factitious disorders",
  description: "Symptoms of a factitious disorder are present, but do not meet full criteria or there is insufficient information.",
  essentialFeatures: [
    "Falsification of symptoms without external reward"
  ],
  boundaryWithNormality: "Pathological deception.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
    icdCode: '6D50',
    disorderName: 'Paraphilic disorder involving non-consenting individuals',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50 - Paraphilic disorder involving non-consenting individuals.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D50.0',
    disorderName: 'Exhibitionistic disorder',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50.0 - Exhibitionistic disorder.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D50.1',
    disorderName: 'Voyeuristic disorder',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50.1 - Voyeuristic disorder.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D50.2',
    disorderName: 'Pedophilic disorder',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50.2 - Pedophilic disorder.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D50.3',
    disorderName: 'Coercive sexual sadism disorder',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50.3 - Coercive sexual sadism disorder.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
    icdCode: '6D50.4',
    disorderName: 'Frotteuristic disorder',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for 6D50.4 - Frotteuristic disorder.',
    essentialFeatures: [],
    boundaryWithNormality: 'N/A',
    diagnosticRequirements: {
      required: [],
      supporting: [],
      exclusions: [],
      minRequired: 0,
      minSupporting: 0,
      minDurationDays: 0,
      durationLabel: 'Variable',
      minSeverity: 1,
      severityLabel: 'Mild'
    },
    differentialDiagnoses: [],
    associatedFeatures: [],
    severitySpecifiers: [],
    courseSpecifiers: [],
    developmentalPresentation: 'Variable',
    culturalConsiderations: 'Variable',
    genderRelatedFeatures: 'Variable',
    ageRelatedFeatures: 'Variable',
    functionalImpact: 'Variable',
    clinicalNotes: 'Expanded automatically based on complete hospital code list.',
    relatedDisorders: [],
    references: ['ICD-11 MMS 2024']
  },
  {
  icdCode: "6D51",
  disorderName: "Paraphilic disorder involving solitary behaviour or consenting individuals",
  category: "Paraphilic disorders",
  description: "Paraphilic disorder involving solitary behaviour or consenting individuals that causes marked distress or involves significant risk of injury or death.",
  essentialFeatures: [
    "Atypical sexual arousal pattern",
    "Involves solitary behaviour or consenting adults",
    "Causes marked distress or significant risk of harm"
  ],
  boundaryWithNormality: "Consensual atypical interests without distress or significant harm are not a disorder.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D51.0",
  disorderName: "Fetishistic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving the use of non-living objects (e.g., shoes, undergarments) or a highly specific focus on non-genital body parts.",
  essentialFeatures: [
    "Arousal from non-living objects or non-genital body parts",
    "Causes marked distress or impairment"
  ],
  boundaryWithNormality: "Use of fetishes that does not cause distress or impairment is not a disorder.",
  diagnosticRequirements: {
    required: [
      "Arousal from fetish object/body part",
      "Marked distress or impairment"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in adolescence.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Almost exclusively in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Distress, relationship issues.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D51.1",
  disorderName: "Fetishistic transvestic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving cross-dressing.",
  essentialFeatures: [
    "Arousal from cross-dressing",
    "Causes marked distress or impairment"
  ],
  boundaryWithNormality: "Cross-dressing for gender expression without sexual arousal/distress is not this disorder (see Gender Incongruence).",
  diagnosticRequirements: {
    required: [
      "Arousal from cross-dressing",
      "Marked distress or impairment"
    ],
    supporting: [],
    exclusions: [
      "Gender incongruence"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in childhood or adolescence.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Almost exclusively in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Distress, shame.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D51.2",
  disorderName: "Other paraphilic disorder involving consenting individuals",
  category: "Paraphilic disorders",
  description: "Another specified paraphilic disorder involving solitary behaviour or consenting adults that causes distress or risk of harm.",
  essentialFeatures: [
    "Atypical arousal pattern",
    "Distress or risk of harm"
  ],
  boundaryWithNormality: "Requires distress or harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D5Y",
  disorderName: "Other specified paraphilic disorder",
  category: "Paraphilic disorders",
  description: "Symptoms of a paraphilic disorder that cause marked distress or impairment, but do not meet the full criteria for a specific paraphilic disorder.",
  essentialFeatures: [
    "Atypical arousal pattern causing distress/impairment"
  ],
  boundaryWithNormality: "Requires distress or impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D5Z",
  disorderName: "Paraphilic disorder, unspecified",
  category: "Paraphilic disorders",
  description: "Symptoms of a paraphilic disorder are present but insufficient information is available.",
  essentialFeatures: [
    "Atypical arousal pattern causing distress/impairment"
  ],
  boundaryWithNormality: "Requires distress or impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D70",
  disorderName: "Enuresis",
  category: "Elimination disorders",
  description: "Repeated voiding of urine into clothes or bed, whether involuntary or intentional, occurring at an age when continence is expected.",
  essentialFeatures: [
    "Repeated voiding of urine into inappropriate places",
    "Chronological age is at least 5 years (or equivalent developmental level)"
  ],
  boundaryWithNormality: "Bedwetting is common in early childhood; diagnosis requires developmental age of at least 5 years and specific frequency.",
  diagnosticRequirements: {
    required: [
      "Repeated enuresis",
      "Age ≥ 5"
    ],
    supporting: [],
    exclusions: [
      "Due to a medical condition (e.g., UTI, diabetes)",
      "Due to a substance"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥2 times/week for 3 months, or clinically significant distress",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Delayed toilet training",
    "Psychosocial stress"
  ],
  severitySpecifiers: [
    "Nocturnal only",
    "Diurnal only",
    "Nocturnal and diurnal"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Typically diagnosed in childhood.",
  culturalConsiderations: "Toilet training expectations vary.",
  genderRelatedFeatures: "Nocturnal more common in males.",
  ageRelatedFeatures: "Often resolves by adolescence.",
  functionalImpact: "Social stigma, distress.",
  clinicalNotes: "Rule out medical causes first.",
  relatedDisorders: [
    "6D71"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D71",
  disorderName: "Encopresis",
  category: "Elimination disorders",
  description: "Repeated passage of faeces into inappropriate places (e.g., clothing, floor), whether involuntary or intentional, occurring at an age when bowel control is expected.",
  essentialFeatures: [
    "Repeated passage of faeces into inappropriate places",
    "Chronological age is at least 4 years (or equivalent developmental level)"
  ],
  boundaryWithNormality: "Diagnosis requires developmental age of at least 4 years.",
  diagnosticRequirements: {
    required: [
      "Repeated encopresis",
      "Age ≥ 4"
    ],
    supporting: [
      "Constipation with overflow incontinence"
    ],
    exclusions: [
      "Due to a medical condition (other than constipation)",
      "Due to a substance"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥1 event/month for 3 months",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Constipation",
    "Oppositional behaviour",
    "Painful defecation"
  ],
  severitySpecifiers: [
    "With constipation and overflow incontinence",
    "Without constipation and overflow incontinence"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Typically diagnosed in childhood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Social stigma, distress.",
  clinicalNotes: "Most cases involve constipation and require medical/behavioural management combined.",
  relatedDisorders: [
    "6D70"
  ],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D80",
  disorderName: "Sleep-wake disorder",
  category: "Sleep-wake disorders",
  description: "Conditions characterised by difficulties initiating or maintaining sleep, or excessive sleepiness, which cause clinically significant distress or impairment.",
  essentialFeatures: [
    "Sleep-related difficulties",
    "Causes distress or impairment"
  ],
  boundaryWithNormality: "Transient sleep issues due to acute stress are normal.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D80.0",
  disorderName: "Insomnia disorder",
  category: "Sleep-wake disorders",
  description: "A frequent and persistent difficulty initiating or maintaining sleep, or poor quality sleep, that occurs despite adequate opportunity and circumstances for sleep.",
  essentialFeatures: [
    "Difficulty initiating/maintaining sleep",
    "Occurs despite adequate opportunity",
    "Causes distress or impairment in daytime functioning"
  ],
  boundaryWithNormality: "Short-term insomnia is normal under stress. Diagnosis requires chronic pattern.",
  diagnosticRequirements: {
    required: [
      "Difficulty initiating/maintaining sleep",
      "Daytime impairment/distress",
      "Adequate opportunity for sleep"
    ],
    supporting: [
      "Fatigue",
      "Mood disturbance",
      "Cognitive impairment"
    ],
    exclusions: [
      "Sleep disturbance due to lack of opportunity"
    ],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥3 nights/week for ≥3 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Depression",
    "Anxiety"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Increases with age.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Fatigue, poor concentration.",
  clinicalNotes: "CBT-I is first-line treatment.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D80.1",
  disorderName: "Hypersomnolence disorder",
  category: "Sleep-wake disorders",
  description: "Excessive daytime sleepiness or an irrepressible need to sleep during the wake period, or an excessively long main sleep episode, occurring despite adequate sleep opportunity.",
  essentialFeatures: [
    "Excessive daytime sleepiness",
    "Not due to another sleep disorder (e.g., narcolepsy, sleep apnoea)"
  ],
  boundaryWithNormality: "Must not be due to simple sleep deprivation.",
  diagnosticRequirements: {
    required: [
      "Excessive sleepiness despite adequate sleep"
    ],
    supporting: [
      "Difficulty waking up fully (sleep inertia)"
    ],
    exclusions: [
      "Narcolepsy",
      "Obstructive sleep apnoea"
    ],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥3 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in adolescence or early adulthood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Risk of accidents, occupational issues.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D80.2",
  disorderName: "Circadian rhythm sleep-wake disorder",
  category: "Sleep-wake disorders",
  description: "A persistent or recurrent pattern of sleep disturbance due primarily to an alteration of the circadian timing system or a misalignment between the endogenous circadian rhythm and the sleep-wake schedule required by an individual’s environment.",
  essentialFeatures: [
    "Misalignment of sleep-wake schedule",
    "Leads to insomnia or excessive sleepiness"
  ],
  boundaryWithNormality: "Normal jet lag is transient.",
  diagnosticRequirements: {
    required: [
      "Circadian misalignment",
      "Insomnia/hypersomnolence"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    "Delayed sleep phase",
    "Advanced sleep phase",
    "Irregular sleep-wake rhythm",
    "Non-24-hour sleep-wake rhythm",
    "Shift work type"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Delayed phase common in adolescents.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Social/occupational impairment.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D81",
  disorderName: "Parasomnia",
  category: "Sleep-wake disorders",
  description: "Disorders characterised by abnormal behavioural, experiential, or physiological events occurring in association with sleep, specific sleep stages, or sleep-wake transitions.",
  essentialFeatures: [
    "Abnormal events during sleep/transitions"
  ],
  boundaryWithNormality: "Occasional sleep talking or hypnic jerks are normal.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D81.0",
  disorderName: "Nightmare disorder",
  category: "Sleep-wake disorders",
  description: "Repeated occurrences of extended, extremely dysphoric, and well-remembered dreams that usually involve efforts to avoid threats to survival, security, or physical integrity.",
  essentialFeatures: [
    "Recurrent, highly dysphoric dreams",
    "Upon awakening, individual rapidly becomes oriented and alert"
  ],
  boundaryWithNormality: "Occasional nightmares are normal.",
  diagnosticRequirements: {
    required: [
      "Recurrent nightmares",
      "Rapid orientation on awakening"
    ],
    supporting: [],
    exclusions: [
      "Due to a substance or medication"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "PTSD"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Common in childhood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More reported in females.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Distress, sleep avoidance.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D81.1",
  disorderName: "Sleep terror disorder",
  category: "Sleep-wake disorders",
  description: "Recurrent episodes of abrupt terror arousals from sleep, usually beginning with a panicky scream. There is intense fear and signs of autonomic arousal during each episode.",
  essentialFeatures: [
    "Abrupt terror arousals",
    "Relative unresponsiveness to comforting",
    "Amnesia for the episode"
  ],
  boundaryWithNormality: "Must be recurrent and cause significant distress/impairment.",
  diagnosticRequirements: {
    required: [
      "Recurrent terror arousals",
      "Unresponsiveness",
      "Amnesia"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Common in children; usually resolves by adolescence.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Distress for family.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D81.2",
  disorderName: "Sleepwalking disorder",
  category: "Sleep-wake disorders",
  description: "Repeated episodes of rising from bed during sleep and walking about.",
  essentialFeatures: [
    "Recurrent sleepwalking",
    "Blank, staring face",
    "Relatively unresponsive",
    "Amnesia for the episode"
  ],
  boundaryWithNormality: "Must cause distress or significant risk of harm.",
  diagnosticRequirements: {
    required: [
      "Recurrent sleepwalking",
      "Unresponsiveness/amnesia"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Common in children.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Risk of injury.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D82",
  disorderName: "Sleep-related movement disorder",
  category: "Sleep-wake disorders",
  description: "Relatively simple, usually stereotyped movements that disturb sleep or its onset.",
  essentialFeatures: [
    "Movements during sleep causing disturbance"
  ],
  boundaryWithNormality: "Must cause disturbance or impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D82.0",
  disorderName: "Restless legs syndrome",
  category: "Sleep-wake disorders",
  description: "An urge to move the legs, usually accompanied or caused by uncomfortable sensations in the legs, beginning or worsening during rest and partially or totally relieved by movement.",
  essentialFeatures: [
    "Urge to move legs",
    "Worsens during rest/evening",
    "Relieved by movement"
  ],
  boundaryWithNormality: "Normal leg cramps are painful, not an urge to move.",
  diagnosticRequirements: {
    required: [
      "Urge to move legs",
      "Worse at rest/evening",
      "Relieved by movement"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 3,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥3 times/week for 3 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Iron deficiency"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Increases with age.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in females.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Sleep onset insomnia.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D82.1",
  disorderName: "Sleep bruxism",
  category: "Sleep-wake disorders",
  description: "Repeated clenching or grinding of the teeth during sleep.",
  essentialFeatures: [
    "Tooth grinding/clenching during sleep",
    "Causes tooth wear or jaw pain"
  ],
  boundaryWithNormality: "Occasional grinding is normal.",
  diagnosticRequirements: {
    required: [
      "Tooth grinding",
      "Clinical consequences (wear, pain, sounds)"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Recurrent",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Common in children and young adults.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Dental damage, TMJ pain.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D82.2",
  disorderName: "Periodic limb movement disorder",
  category: "Sleep-wake disorders",
  description: "Repeated, highly stereotyped limb movements during sleep that cause clinical sleep disturbance.",
  essentialFeatures: [
    "Periodic limb movements during sleep",
    "Clinical sleep disturbance"
  ],
  boundaryWithNormality: "Must cause disturbance.",
  diagnosticRequirements: {
    required: [
      "PLMS on polysomnography",
      "Sleep disturbance"
    ],
    supporting: [],
    exclusions: [
      "Restless legs syndrome"
    ],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Recurrent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D83",
  disorderName: "Narcolepsy",
  category: "Sleep-wake disorders",
  description: "Recurrent periods of an irrepressible need to sleep, lapsing into sleep, or napping occurring within the same day, typically accompanied by cataplexy and/or hypocretin deficiency.",
  essentialFeatures: [
    "Irrepressible need to sleep/sleep attacks",
    "Cataplexy (in Type 1)"
  ],
  boundaryWithNormality: "Distinct from simple sleep deprivation.",
  diagnosticRequirements: {
    required: [
      "Irrepressible sleep need"
    ],
    supporting: [
      "Cataplexy",
      "Hypnagogic hallucinations",
      "Sleep paralysis"
    ],
    exclusions: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 90,
    durationLabel: "≥3 months",
    minSeverity: 3,
    severityLabel: "Severe"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    "Type 1 (with cataplexy/hypocretin deficiency)",
    "Type 2"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Typically begins in adolescence or early adulthood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe occupational and safety risks.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D84",
  disorderName: "Breathing-related sleep disorder",
  category: "Sleep-wake disorders",
  description: "Sleep disruption leading to excessive sleepiness or insomnia that is due to a sleep-related breathing condition.",
  essentialFeatures: [
    "Sleep-related breathing issues",
    "Sleepiness or insomnia"
  ],
  boundaryWithNormality: "Simple snoring without apnoea/hypopnoea or daytime symptoms is not a disorder.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D84.0",
  disorderName: "Obstructive sleep apnoea",
  category: "Sleep-wake disorders",
  description: "Repeated episodes of upper airway obstruction during sleep.",
  essentialFeatures: [
    "Apnoeas/hypopnoeas on polysomnography",
    "Daytime sleepiness or unrefreshing sleep"
  ],
  boundaryWithNormality: "Requires minimum number of events per hour.",
  diagnosticRequirements: {
    required: [
      "Apnoeas/hypopnoeas",
      "Daytime symptoms OR high AHI"
    ],
    supporting: [
      "Loud snoring",
      "Witnessed apnoeas"
    ],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Obesity",
    "Hypertension"
  ],
  severitySpecifiers: [
    "Mild",
    "Moderate",
    "Severe"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Increases with age.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "More common in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Cardiovascular risk, fatigue.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D84.1",
  disorderName: "Central sleep apnoea",
  category: "Sleep-wake disorders",
  description: "Repeated episodes of apnoea and hypopnoea during sleep caused by variability in respiratory effort, without evidence of airway obstruction.",
  essentialFeatures: [
    "Central apnoeas on polysomnography"
  ],
  boundaryWithNormality: "Pathological by definition.",
  diagnosticRequirements: {
    required: [
      "Central apnoeas"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Heart failure",
    "Opioid use"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Fatigue, poor sleep.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D84.2",
  disorderName: "Sleep-related hypoventilation",
  category: "Sleep-wake disorders",
  description: "Episodes of decreased respiration associated with elevated CO2 levels during sleep.",
  essentialFeatures: [
    "Hypoventilation during sleep"
  ],
  boundaryWithNormality: "Pathological by definition.",
  diagnosticRequirements: {
    required: [
      "Hypoventilation"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 1,
    minSupporting: 0,
    minDurationDays: 30,
    durationLabel: "Persistent",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Obesity",
    "Neuromuscular disorders"
  ],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D8Y",
  disorderName: "Other specified sleep-wake disorder",
  category: "Sleep-wake disorders",
  description: "Symptoms of a sleep-wake disorder causing distress but not meeting full criteria.",
  essentialFeatures: [
    "Sleep disturbance causing impairment"
  ],
  boundaryWithNormality: "Requires impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6D8Z",
  disorderName: "Sleep-wake disorder, unspecified",
  category: "Sleep-wake disorders",
  description: "Unspecified sleep-wake disorder.",
  essentialFeatures: [
    "Sleep disturbance causing impairment"
  ],
  boundaryWithNormality: "Requires impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6E40",
  disorderName: "Premature ejaculation",
  category: "Sexual dysfunctions",
  description: "A persistent or recurrent pattern of ejaculation occurring during partnered sexual activity within approximately 1 minute following vaginal penetration or before the individual wishes it.",
  essentialFeatures: [
    "Early ejaculation",
    "Causes distress"
  ],
  boundaryWithNormality: "Occasional early ejaculation is normal.",
  diagnosticRequirements: {
    required: [
      "Early ejaculation",
      "Distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [
    "Anxiety"
  ],
  severitySpecifiers: [
    "Lifelong",
    "Acquired",
    "Generalized",
    "Situational"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Males only.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Relationship distress.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6E41",
  disorderName: "Delayed ejaculation",
  category: "Sexual dysfunctions",
  description: "A persistent or recurrent inability to achieve ejaculation, or marked delay in achieving ejaculation, during partnered sexual activity.",
  essentialFeatures: [
    "Delayed or absent ejaculation",
    "Causes distress"
  ],
  boundaryWithNormality: "Occasional delay is normal.",
  diagnosticRequirements: {
    required: [
      "Delayed/absent ejaculation",
      "Distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    "Lifelong",
    "Acquired",
    "Generalized",
    "Situational"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Males only.",
  ageRelatedFeatures: "Can increase with age.",
  functionalImpact: "Relationship distress.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
},
  {
  icdCode: "6E42",
  disorderName: "Erectile dysfunction",
  category: "Sexual dysfunctions",
  description: "A persistent or recurrent inability to attain or maintain a penile erection until completion of the sexual activity.",
  essentialFeatures: [
    "Difficulty obtaining/maintaining erection",
    "Causes distress"
  ],
  boundaryWithNormality: "Occasional difficulty is normal.",
  diagnosticRequirements: {
    required: [
      "Erectile difficulty",
      "Distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 1,
    severityLabel: "Mild"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    "Lifelong",
    "Acquired",
    "Generalized",
    "Situational"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Males only.",
  ageRelatedFeatures: "Increases with age.",
  functionalImpact: "Distress, relationship issues.",
  clinicalNotes: "Rule out medical causes.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D10.Z",
  disorderName: "Personality disorder, unspecified severity",
  category: "Personality disorders and related traits",
  description: "Meets criteria for personality disorder, but severity is unspecified.",
  essentialFeatures: [
    "Meets criteria for Personality Disorder"
  ],
  boundaryWithNormality: "Clinically significant impairment.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [
    "6D10"
  ],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32",
  disorderName: "Paraphilic disorders",
  category: "Paraphilic disorders",
  description: "Conditions characterised by persistent and intense atypical sexual arousal patterns, manifested by sexual thoughts, fantasies, urges, or behaviours, which involve non-consenting individuals, cause significant distress, or entail significant risk of injury or death.",
  essentialFeatures: [
    "Atypical sexual arousal pattern",
    "Involves non-consenting individuals, distress, or risk of harm"
  ],
  boundaryWithNormality: "Atypical sexual interests (paraphilias) are not disorders unless they cause distress/impairment, involve non-consenting parties, or risk severe harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "Parent category.",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.0",
  disorderName: "Exhibitionistic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving the exposure of one’s genitals to an unsuspecting or non-consenting individual.",
  essentialFeatures: [
    "Arousal from exposing genitals to non-consenting persons",
    "Has acted on these urges or is markedly distressed by them"
  ],
  boundaryWithNormality: "Consensual exposure within a willing relationship is not a disorder.",
  diagnosticRequirements: {
    required: [
      "Arousal from exposing to non-consenting person",
      "Acting on urges OR marked distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in adolescence or early adulthood.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Almost exclusively diagnosed in males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Legal consequences, distress.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.1",
  disorderName: "Voyeuristic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving observing an unsuspecting individual who is naked, in the process of disrobing, or engaging in sexual activity.",
  essentialFeatures: [
    "Arousal from observing unsuspecting/non-consenting persons",
    "Has acted on these urges or is markedly distressed by them"
  ],
  boundaryWithNormality: "Consensual observation (e.g., pornography, willing partners) is not a disorder.",
  diagnosticRequirements: {
    required: [
      "Arousal from observing unsuspecting person",
      "Acting on urges OR marked distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in adolescence.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Predominantly diagnosed in males.",
  ageRelatedFeatures: "Must be at least 18 years old to be diagnosed.",
  functionalImpact: "Legal issues.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.2",
  disorderName: "Pedophilic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving sexual attraction to prepubescent children (generally age 13 or younger).",
  essentialFeatures: [
    "Primary or exclusive sexual attraction to prepubescent children",
    "Has acted on these urges or is markedly distressed by them"
  ],
  boundaryWithNormality: "Pathological by definition.",
  diagnosticRequirements: {
    required: [
      "Attraction to prepubescent children",
      "Acting on urges OR marked distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 3,
    severityLabel: "Severe"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [
    "Exclusive",
    "Non-exclusive"
  ],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Predominantly males.",
  ageRelatedFeatures: "Individual must be at least 16 and at least 5 years older than the targeted child.",
  functionalImpact: "Severe legal and social consequences.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.3",
  disorderName: "Coercive sexual sadism disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving the infliction of physical or psychological suffering (e.g., humiliation, terror) on a non-consenting person.",
  essentialFeatures: [
    "Arousal from inflicting suffering on a non-consenting person",
    "Has acted on these urges"
  ],
  boundaryWithNormality: "Consensual BDSM practices among consenting adults are not a disorder.",
  diagnosticRequirements: {
    required: [
      "Arousal from inflicting suffering",
      "Involves non-consenting person"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 3,
    severityLabel: "Severe"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Predominantly males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Severe harm to victims, legal consequences.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.4",
  disorderName: "Frotteuristic disorder",
  category: "Paraphilic disorders",
  description: "A persistent, intense atypical sexual arousal pattern involving touching or rubbing against a non-consenting person.",
  essentialFeatures: [
    "Arousal from touching/rubbing against a non-consenting person",
    "Has acted on these urges or is markedly distressed"
  ],
  boundaryWithNormality: "Accidental contact in crowded places lacks the intentional arousal component.",
  diagnosticRequirements: {
    required: [
      "Arousal from rubbing against non-consenting person",
      "Acting on urges OR marked distress"
    ],
    supporting: [],
    exclusions: [],
    minRequired: 2,
    minSupporting: 0,
    minDurationDays: 180,
    durationLabel: "≥6 months",
    minSeverity: 2,
    severityLabel: "Moderate"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Usually begins in adolescence.",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Predominantly males.",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Legal consequences.",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.5",
  disorderName: "Other specified paraphilic disorder involving non-consenting individuals",
  category: "Paraphilic disorders",
  description: "A paraphilic disorder involving non-consenting individuals that does not meet criteria for a specific paraphilic disorder.",
  essentialFeatures: [
    "Arousal pattern involving non-consenting individuals"
  ],
  boundaryWithNormality: "Requires non-consent.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.6",
  disorderName: "Paraphilic disorder involving solitary behaviour or consenting individuals",
  category: "Paraphilic disorders",
  description: "A paraphilic disorder involving solitary behaviour or consenting individuals that causes significant distress or involves significant risk of injury or death (e.g., autoerotic asphyxia).",
  essentialFeatures: [
    "Atypical arousal pattern",
    "Causes significant distress OR risk of severe injury/death"
  ],
  boundaryWithNormality: "Atypical sexual interests are not a disorder unless they cause distress or risk severe physical harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.Y",
  disorderName: "Other specified paraphilic disorder",
  category: "Paraphilic disorders",
  description: "Other specified paraphilic disorder not covered by other categories.",
  essentialFeatures: [
    "Atypical arousal pattern causing distress/harm"
  ],
  boundaryWithNormality: "Requires distress or harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
, {
  icdCode: "6D32.Z",
  disorderName: "Paraphilic disorder, unspecified",
  category: "Paraphilic disorders",
  description: "Unspecified paraphilic disorder.",
  essentialFeatures: [
    "Atypical arousal pattern causing distress/harm"
  ],
  boundaryWithNormality: "Requires distress or harm.",
  diagnosticRequirements: {
    required: [],
    supporting: [],
    exclusions: [],
    minRequired: 0,
    minSupporting: 0,
    minDurationDays: 0,
    durationLabel: "Variable",
    minSeverity: 1,
    severityLabel: "Variable"
  },
  differentialDiagnoses: [],
  associatedFeatures: [],
  severitySpecifiers: [],
  courseSpecifiers: [],
  developmentalPresentation: "Variable",
  culturalConsiderations: "Variable",
  genderRelatedFeatures: "Variable",
  ageRelatedFeatures: "Variable",
  functionalImpact: "Variable",
  clinicalNotes: "",
  relatedDisorders: [],
  references: [
    "ICD-11 MMS"
  ]
}
];

export function getICD11Entry(code: string): ICD11KnowledgeEntry | undefined {
  return ICD11_KNOWLEDGE_BASE.find(e => e.icdCode === code);
}

export function getAllCodes(): string[] {
  return ICD11_KNOWLEDGE_BASE.map(e => e.icdCode);
}
