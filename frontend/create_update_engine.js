import fs from 'fs';
const content = fs.readFileSync('add_details.js', 'utf8');
const fullEntriesStr = content.substring(content.indexOf('const FULL_ENTRIES = {'), content.indexOf('// Read the file'));

const appendCode = `
import fs from 'fs';
const fileMapping = { '6A0': 'neurodevelopmental.ts', '6A2': 'schizophrenia.ts', '6A4': 'schizophrenia.ts', '6A6': 'mood.ts', '6A7': 'mood.ts', '6A8': 'mood.ts', '6B0': 'anxiety.ts', '6B2': 'ocd.ts', '6B4': 'trauma.ts', '6B6': 'dissociative.ts' };

const toCamelCase = (str) => { 
  return str.replace(/(?:^\\w|[A-Z]|\\b\\w|\\s+)/g, (match, index) => { 
    if (+match === 0) return ''; 
    return index === 0 ? match.toLowerCase() : match.toUpperCase(); 
  }).replace(/[^a-zA-Z0-9]/g, ''); 
};

let injections = {};
for (const [code, data] of Object.entries(FULL_ENTRIES)) {
  const prefix = code.substring(0, 3);
  const targetFile = fileMapping[prefix];
  if (!targetFile) continue;
  if (!injections[targetFile]) injections[targetFile] = [];

  const req = data.diagnosticRequirements.required.map(toCamelCase);
  const sup = data.diagnosticRequirements.supporting.map(toCamelCase);
  const exc = data.diagnosticRequirements.exclusions.map(toCamelCase);
  const diff = data.differentialDiagnoses.map(d => d.code);
  const spec = data.severitySpecifiers.map(s => s.level).concat(data.courseSpecifiers);

  const entry = \`
  {
    code: '\${code}', name: '\${data.disorderName.replace(/'/g, "\\\\'")}',
    dsm5Code: 'N/A', dsm5Name: 'N/A',
    description: '\${data.description.replace(/'/g, "\\\\'")}',
    required: \${JSON.stringify(req)},
    supporting: \${JSON.stringify(sup)},
    exclusions: \${JSON.stringify(exc)},
    contradictory: [],
    minRequired: \${data.diagnosticRequirements.minRequired}, minSupporting: \${data.diagnosticRequirements.minSupporting}, minDurationDays: \${data.diagnosticRequirements.minDurationDays}, durationLabel: '\${data.diagnosticRequirements.durationLabel.replace(/'/g, "\\\\'")}',
    minSeverity: \${data.diagnosticRequirements.minSeverity}, severityLabel: '\${data.diagnosticRequirements.severityLabel}',
    differential: \${JSON.stringify(diff)},
    specifiers: \${JSON.stringify(spec)}
  }\`;
  
  injections[targetFile].push({ code, entry });
}

const dir = 'src/data/diagnoses/';
for (const file of Object.keys(injections)) {
  const path = dir + file;
  if (fs.existsSync(path)) {
    let content = fs.readFileSync(path, 'utf8');
    const toInject = injections[file].filter(i => !content.includes(\`code: '\${i.code}'\`));
    if (toInject.length > 0) {
      const generated = toInject.map(i => i.entry).join(',');
      content = content.replace(/\\]\\s*;?\\s*$/, ',' + generated + '\\n];');
      fs.writeFileSync(path, content);
      console.log('Injected ' + toInject.length + ' into ' + file);
    }
  }
}
`;

fs.writeFileSync('update_engine.js', fullEntriesStr + appendCode);
console.log('update_engine.js created successfully.');
