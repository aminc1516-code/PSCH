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

const fileMapping = {
  '6A0': 'neurodevelopmental.ts',
  '6A2': 'schizophrenia.ts',
  '6A4': 'schizophrenia.ts',
  '6A6': 'mood.ts',
  '6A7': 'mood.ts',
  '6A8': 'mood.ts',
  '6B0': 'anxiety.ts',
  '6B2': 'ocd.ts',
  '6B4': 'trauma.ts',
  '6B6': 'dissociative.ts'
};

const lines = rawTable.split('\n').filter(l => l.includes('|'));

let injections = {};

for (const line of lines) {
  const parts = line.split('|').map(p => p.trim());
  if (parts.length < 4) continue;
  const code = parts[2];
  const name = parts[3];

  const prefix = code.substring(0, 3);
  const targetFile = fileMapping[prefix];

  if (!targetFile) continue;

  if (!injections[targetFile]) injections[targetFile] = [];

  const entry = `
  {
    code: '${code}', name: '${name.replace(/'/g, "\\'")}',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: 'Specific diagnosis for ${name.replace(/'/g, "\\'")}.',
    required: [], supporting: [], exclusions: [], contradictory: [],
    minRequired: 0, minSupporting: 0, minDurationDays: 0, durationLabel: 'Variable',
    minSeverity: 1, severityLabel: 'Mild',
    differential: [], specifiers: []
  }`;

  injections[targetFile].push({ code, entry });
}

const dir = 'src/data/diagnoses/';

for (const file of Object.keys(injections)) {
  const path = dir + file;
  if (fs.existsSync(path)) {
    let content = fs.readFileSync(path, 'utf8');
    
    // Filter out codes that are already explicitly defined in the file
    const toInject = injections[file].filter(i => !content.includes(`code: '${i.code}'`));

    if (toInject.length > 0) {
      const generated = toInject.map(i => i.entry).join(',');
      content = content.replace(/\];?\\s*$/, ',' + generated + '\\n];');
      fs.writeFileSync(path, content);
      console.log(`Injected ${toInject.length} into ${file}`);
    } else {
      console.log(`No new codes to inject into ${file}`);
    }
  }
}
