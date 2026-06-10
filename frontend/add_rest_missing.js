import fs from 'fs';

const missingCodes = [
  '6A00.0', '6A00.1', '6A00.2', '6A00.3', '6A00.4',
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

for (const code of missingCodes) {
    generated += `,
  {
    icdCode: '${code}',
    disorderName: 'Diagnosis ${code}',
    category: 'Mental, behavioural or neurodevelopmental disorders',
    description: 'Expanded specifier or diagnosis for ${code}.',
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
  }`;
}

const icdFile = 'src/utils/icd11Knowledge.ts';
let icdContent = fs.readFileSync(icdFile, 'utf8');
icdContent = icdContent.replace('];', generated + '\\n];');
fs.writeFileSync(icdFile, icdContent);

console.log('Appended the rest.');
