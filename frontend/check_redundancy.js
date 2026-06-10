import fs from 'fs';
import path from 'path';

function checkIcd11() {
  const content = fs.readFileSync('src/utils/icd11Knowledge.ts', 'utf8');
  const codes = [];
  const duplicates = new Set();
  
  const regex = /icdCode:\s*'([^']+)'/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    if (codes.includes(match[1])) {
      duplicates.add(match[1]);
    } else {
      codes.push(match[1]);
    }
  }
  
  console.log('--- icd11Knowledge.ts ---');
  if (duplicates.size > 0) {
    console.log('Duplicates found:', Array.from(duplicates));
  } else {
    console.log('No duplicates found.');
  }
}

function checkDiagnoses() {
  const dir = 'src/data/diagnoses';
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts') && f !== 'index.ts');
  
  const allCodes = new Map();
  const crossFileDuplicates = new Set();
  
  for (const file of files) {
    const content = fs.readFileSync(path.join(dir, file), 'utf8');
    const regex = /code:\s*'([^']+)'/g;
    const fileCodes = [];
    const fileDuplicates = new Set();
    
    let match;
    while ((match = regex.exec(content)) !== null) {
      if (fileCodes.includes(match[1])) {
        fileDuplicates.add(match[1]);
      } else {
        fileCodes.push(match[1]);
      }
      
      if (allCodes.has(match[1])) {
        crossFileDuplicates.add({ code: match[1], files: [allCodes.get(match[1]), file] });
      } else {
        allCodes.set(match[1], file);
      }
    }
    
    if (fileDuplicates.size > 0) {
      console.log(`--- ${file} ---`);
      console.log('Internal duplicates:', Array.from(fileDuplicates));
    }
  }
  
  if (crossFileDuplicates.size > 0) {
    console.log('--- Cross-file Duplicates ---');
    crossFileDuplicates.forEach(d => console.log(`${d.code} found in ${d.files.join(' and ')}`));
  } else {
    console.log('No cross-file duplicates found.');
  }
}

checkIcd11();
checkDiagnoses();
