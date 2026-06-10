import fs from 'fs';

const rawTable = `
| 1   | 6A00        | Disorders of intellectual development                                  |
| 2   | 6A00.0      | Mild disorder of intellectual development                              |
| 3   | 6A00.1      | Moderate disorder of intellectual development                          |
| 4   | 6A00.2      | Severe disorder of intellectual development                            |
| 5   | 6A00.3      | Profound disorder of intellectual development                          |
| 6   | 6A00.4      | Provisional disorder of intellectual development                       |
| 7   | 6A01        | Developmental speech or language disorders                             |
| 8   | 6A01.0      | Developmental speech sound disorder                                    |
| 9   | 6A01.1      | Developmental speech fluency disorder                                  |
| 10  | 6A01.2      | Developmental language disorder                                        |
| 11  | 6A01.20     | Receptive and expressive language disorder                             |
| 12  | 6A01.21     | Mainly expressive language disorder                                    |
| 13  | 6A01.22     | Pragmatic language disorder                                            |
| 14  | 6A01.23     | Other developmental language disorder                                  |
| 15  | 6A02        | Autism spectrum disorder                                               |
| 16  | 6A02.0      | ASD without intellectual disability and mild language impairment       |
| 17  | 6A02.1      | ASD without intellectual disability and functional language impairment |
| 18  | 6A02.2      | ASD with intellectual disability and mild language impairment          |
| 19  | 6A02.3      | ASD with intellectual disability and functional language impairment    |
| 20  | 6A02.5      | ASD with intellectual disability and absent language                   |
| 21  | 6A03        | Developmental learning disorder                                        |
| 22  | 6A03.0      | Reading disorder                                                       |
| 23  | 6A03.1      | Written expression disorder                                            |
| 24  | 6A03.2      | Mathematics disorder                                                   |
| 25  | 6A03.3      | Mixed developmental learning disorder                                  |
| 26  | 6A04        | Developmental motor coordination disorder                              |
| 27  | 6A05        | Attention deficit hyperactivity disorder                               |
| 28  | 6A05.0      | ADHD, predominantly inattentive                                        |
| 29  | 6A05.1      | ADHD, predominantly hyperactive-impulsive                              |
| 30  | 6A05.2      | ADHD, combined presentation                                            |
| 31  | 6A06        | Stereotyped movement disorder                                          |
| 32  | 6A0Z        | Other specified neurodevelopmental disorder                            |
| 33  | 6A20        | Schizophrenia                                                          |
| 34  | 6A20.0      | First episode schizophrenia                                            |
| 35  | 6A20.1      | Multiple episode schizophrenia                                         |
| 36  | 6A20.2      | Continuous schizophrenia                                               |
| 37  | 6A21        | Schizoaffective disorder                                               |
| 38  | 6A22        | Schizotypal disorder                                                   |
| 39  | 6A23        | Acute and transient psychotic disorder                                 |
| 40  | 6A24        | Delusional disorder                                                    |
| 41  | 6A25        | Other primary psychotic disorder                                       |
| 42  | 6A2Z        | Unspecified primary psychotic disorder                                 |
| 43  | 6A40        | Catatonia associated with another mental disorder                      |
| 44  | 6A41        | Catatonia induced by substances                                        |
| 45  | 6A42        | Secondary catatonia syndrome                                           |
| 46  | 6A4Z        | Catatonia, unspecified                                                 |
| 47  | 6A60        | Bipolar type I disorder                                                |
| 48  | 6A60.0      | Bipolar I, current manic episode                                       |
| 49  | 6A60.1      | Bipolar I, current depressive episode                                  |
| 50  | 6A60.2      | Bipolar I, mixed episode                                               |
| 51  | 6A61        | Bipolar type II disorder                                               |
| 52  | 6A62        | Cyclothymic disorder                                                   |
| 53  | 6A70        | Single episode depressive disorder                                     |
| 54  | 6A70.0      | Mild depressive episode                                                |
| 55  | 6A70.1      | Moderate depressive episode                                            |
| 56  | 6A70.2      | Severe depressive episode                                              |
| 57  | 6A71        | Recurrent depressive disorder                                          |
| 58  | 6A72        | Dysthymic disorder                                                     |
| 59  | 6A73        | Mixed depressive and anxiety disorder                                  |
| 60  | 6A7Z        | Other specified mood disorder                                          |
| 61  | 6A8Z        | Mood disorder, unspecified                                             |
| 62  | 6B00        | Generalized anxiety disorder                                           |
| 63  | 6B01        | Panic disorder                                                         |
| 64  | 6B02        | Agoraphobia                                                            |
| 65  | 6B03        | Specific phobia                                                        |
| 66  | 6B04        | Social anxiety disorder                                                |
| 67  | 6B05        | Separation anxiety disorder                                            |
| 68  | 6B06        | Selective mutism                                                       |
| 69  | 6B0Y        | Other specified anxiety disorder                                       |
| 70  | 6B0Z        | Anxiety disorder, unspecified                                          |
| 71  | 6B20        | Obsessive-compulsive disorder                                          |
| 72  | 6B21        | Body dysmorphic disorder                                               |
| 73  | 6B22        | Olfactory reference disorder                                           |
| 74  | 6B23        | Hypochondriasis                                                        |
| 75  | 6B24        | Hoarding disorder                                                      |
| 76  | 6B25        | Body-focused repetitive behaviour disorder                             |
| 77  | 6B25.0      | Trichotillomania                                                       |
| 78  | 6B25.1      | Excoriation disorder                                                   |
| 79  | 6B2Y        | Other specified OCD-related disorder                                   |
| 80  | 6B2Z        | OCD-related disorder, unspecified                                      |
| 81  | 6B40        | Post-traumatic stress disorder                                         |
| 82  | 6B41        | Complex post-traumatic stress disorder                                 |
| 83  | 6B42        | Prolonged grief disorder                                               |
| 84  | 6B43        | Adjustment disorder                                                    |
| 85  | 6B44        | Reactive attachment disorder                                           |
| 86  | 6B45        | Disinhibited social engagement disorder                                |
| 87  | 6B4Y        | Other specified stress disorder                                        |
| 88  | 6B4Z        | Stress disorder, unspecified                                           |
| 89  | 6B60        | Dissociative neurological symptom disorder                             |
| 90  | 6B60.0      | With motor symptoms                                                    |
| 91  | 6B60.1      | With sensory symptoms                                                  |
| 92  | 6B60.2      | With seizures                                                          |
| 93  | 6B61        | Dissociative amnesia                                                   |
| 94  | 6B62        | Trance disorder                                                        |
| 95  | 6B63        | Possession trance disorder                                             |
| 96  | 6B64        | Depersonalization-derealization disorder                               |
| 97  | 6B65        | Dissociative identity disorder                                         |
| 98  | 6B66        | Partial dissociative identity disorder                                 |
| 99  | 6B6Y        | Other specified dissociative disorder                                  |
| 100 | 6B6Z        | Dissociative disorder, unspecified                                     |
`;

const lines = rawTable.split('\\n').filter(l => l.includes('|'));
const missingCodes = [
  '6A00', '6A00.0', '6A00.1', '6A00.2', '6A00.3', '6A00.4',
  '6A01', '6A01.0', '6A01.1', '6A01.2', '6A01.20', '6A01.21', '6A01.22', '6A01.23',
  '6A02.0', '6A02.1', '6A02.2', '6A02.3', '6A02.5',
  '6A03', '6A03.0', '6A03.1', '6A03.2', '6A03.3',
  '6A04', '6A05', '6A05.0', '6A05.1', '6A05.2',
  '6A06', '6A0Z',
  '6A20.0', '6A20.1', '6A20.2',
  '6A22', '6A24', '6A25', '6A2Z',
  '6A40', '6A41', '6A42', '6A4Z',
  '6A60.0', '6A60.1', '6A60.2',
  '6A61', '6A62',
  '6A70.0', '6A70.1', '6A70.2',
  '6A72', '6A7Z', '6A8Z',
  '6B02', '6B03', '6B05', '6B06', '6B0Y', '6B0Z',
  '6B20', '6B21', '6B22', '6B23', '6B24', '6B25', '6B25.0', '6B25.1', '6B2Y', '6B2Z',
  '6B40', '6B42', '6B43', '6B44', '6B45', '6B4Y', '6B4Z',
  '6B60', '6B60.0', '6B60.1', '6B60.2',
  '6B61', '6B62', '6B63', '6B65', '6B66', '6B6Y', '6B6Z'
];

let generated = '';

for (const line of lines) {
  const parts = line.split('|').map(p => p.trim());
  if (parts.length < 4) continue;
  const code = parts[2];
  const name = parts[3];
  
  if (missingCodes.includes(code)) {
    generated += `
  {
    icdCode: '${code}',
    disorderName: '${name.replace(/'/g, "\\'")}',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Diagnosis for ${name.replace(/'/g, "\\'")}.',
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
  },`;
  }
}

const icdFile = 'src/utils/icd11Knowledge.ts';
let icdContent = fs.readFileSync(icdFile, 'utf8');
icdContent = icdContent.replace('];', generated + '\\n];');
fs.writeFileSync(icdFile, icdContent);

console.log('Appended missing ICD codes.');
