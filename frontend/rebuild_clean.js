import fs from 'fs';
import path from 'path';

// Fully rewrite each diagnoses file from scratch with clean, valid TS syntax
// Strategy: parse all entries by brace-balancing, deduplicate by code (keep first),
// then output with proper TS header/footer.

function parseEntries(content) {
  const entries = [];
  // Find the opening bracket of the array
  const startIdx = content.indexOf('[');
  if (startIdx === -1) return entries;
  
  let text = content.slice(startIdx + 1);
  let depth = 0;
  let start = -1;
  
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (text[i] === '}') {
      depth--;
      if (depth === 0 && start !== -1) {
        entries.push(text.slice(start, i + 1).trim());
        start = -1;
      }
    }
  }
  return entries;
}

function extractCode(entryText) {
  const m = entryText.match(/code:\s*['"]([^'"]+)['"]/);
  return m ? m[1] : null;
}

function extractExportName(content) {
  const m = content.match(/export const (\w+)/);
  return m ? m[1] : 'DIAGNOSES';
}

function rebuildFile(filePath, codesToRemove = []) {
  const content = fs.readFileSync(filePath, 'utf8');
  const exportName = extractExportName(content);
  const entries = parseEntries(content);
  
  const seen = new Set();
  const cleaned = [];
  let removedCount = 0;
  
  for (const entry of entries) {
    const code = extractCode(entry);
    if (!code) continue;
    if (codesToRemove.includes(code) || seen.has(code)) {
      removedCount++;
      continue;
    }
    seen.add(code);
    cleaned.push(entry);
  }
  
  // Build proper TypeScript file
  const newContent = `import { DiagnosisDefinition } from '../../types';\n\nexport const ${exportName}: DiagnosisDefinition[] = [\n  ${cleaned.join(',\n  ')}\n];\n`;
  
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`  ✓ ${path.basename(filePath)}: ${cleaned.length} entries (removed ${removedCount})`);
}

const base = 'src/data/diagnoses';
const allFiles = fs.readdirSync(base).filter(f => f.endsWith('.ts') && f !== 'index.ts');

console.log('\n=== Rebuilding all diagnosis files with clean syntax ===\n');

// Define which codes to remove from which files
const removalMap = {
  'ocd.ts':               ['6B20', '6B21'],
  'substance.ts':         ['6C20', '6C21', '6C22', '6C23', '6C90', '6C91', '6C92'],
  'neurocognitive.ts':    ['6D70', '6D71', '6D80'],
  'neurodevelopmental.ts':['6A61', '6A62'],
};

for (const file of allFiles) {
  const filePath = path.join(base, file);
  const codesToRemove = removalMap[file] || [];
  rebuildFile(filePath, codesToRemove);
}

console.log('\n=== Final verification ===\n');
const globalCodes = new Map();
let duplicates = 0;

for (const file of allFiles) {
  const content = fs.readFileSync(path.join(base, file), 'utf8');
  const regex = /code:\s*['"]([^'"]+)['"]/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    if (globalCodes.has(m[1])) {
      console.log(`  ⚠ Duplicate: ${m[1]} in ${file} AND ${globalCodes.get(m[1])}`);
      duplicates++;
    } else {
      globalCodes.set(m[1], file);
    }
  }
}

if (duplicates === 0) {
  console.log(`  ✅ All clean! ${globalCodes.size} unique codes across ${allFiles.length} files.`);
} else {
  console.log(`  ⚠ ${duplicates} duplicate(s) remain.`);
}
