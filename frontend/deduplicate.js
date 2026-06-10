import fs from 'fs';
import path from 'path';

// ============================================================
// The strategy:
// For each file, parse out all entries, deduplicate by code
// (keeping only the FIRST occurrence = the richest/original),
// then rewrite the file with the clean array.
// Additionally fix cross-file issues:
//   - 6B20, 6B21  → keep in somatoform.ts, remove from ocd.ts
//   - 6C20-6C23   → keep in somatoform.ts, remove from substance.ts
//   - 6C40, 6C90-6C92 → keep in substance.ts, remove from disruptive.ts (6C90-6C92) and substance.ts(6C40)
//   - 6D70, 6D71  → keep in elimination.ts, remove from neurocognitive.ts
//   - 6D80        → keep in sleep.ts, remove from neurocognitive.ts
//   - 6A61, 6A62  → keep in mood.ts, remove from neurodevelopmental.ts
// ============================================================

function parseEntries(content) {
  // We'll extract each DiagnosisDefinition object as a raw text block
  // by balancing curly braces
  const entries = [];
  const arrayMatch = content.match(/\[\s*([\s\S]*)\s*\];/);
  if (!arrayMatch) return entries;
  
  let text = arrayMatch[1].trim();
  let depth = 0;
  let start = -1;
  
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (text[i] === '}') {
      depth--;
      if (depth === 0 && start !== -1) {
        entries.push(text.slice(start, i + 1));
        start = -1;
      }
    }
  }
  return entries;
}

function extractCode(entryText) {
  const m = entryText.match(/code:\s*'([^']+)'/);
  return m ? m[1] : null;
}

function deduplicateFile(filePath, codesToRemove = []) {
  const content = fs.readFileSync(filePath, 'utf8');
  const entries = parseEntries(content);
  
  const seen = new Set();
  const cleaned = [];
  let removedCount = 0;
  
  for (const entry of entries) {
    const code = extractCode(entry);
    if (!code) continue;
    
    // Remove if code is in the explicit remove list OR already seen (dup within file)
    if (codesToRemove.includes(code)) {
      removedCount++;
      continue;
    }
    if (seen.has(code)) {
      removedCount++;
      continue;
    }
    seen.add(code);
    cleaned.push(entry);
  }
  
  if (removedCount === 0) {
    console.log(`  ✓ ${path.basename(filePath)}: No changes needed.`);
    return;
  }
  
  // Reconstruct file
  // Extract header (import lines and export const ... = [)
  const headerMatch = content.match(/^([\s\S]*?\[)\s*/);
  const footerMatch = content.match(/\s*\];[\s\S]*$/);
  const header = headerMatch ? headerMatch[1] : '';
  const footer = footerMatch ? footerMatch[0] : '];';
  
  const newContent = header + '\n  ' + cleaned.join(',\n  ') + '\n' + footer;
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`  ✓ ${path.basename(filePath)}: Removed ${removedCount} duplicate(s). Now has ${cleaned.length} entries.`);
}

const base = 'src/data/diagnoses';

console.log('\n=== Step 1: Fix internal duplicates ===');
deduplicateFile(path.join(base, 'disruptive.ts'));
deduplicateFile(path.join(base, 'impulse.ts'));
deduplicateFile(path.join(base, 'personality.ts'));
deduplicateFile(path.join(base, 'substance.ts'));

console.log('\n=== Step 2: Fix cross-file duplicates ===');

// 6B20, 6B21 (Factitious) — already in somatoform.ts, remove from ocd.ts
console.log('6B20, 6B21: removing from ocd.ts (kept in somatoform.ts)');
deduplicateFile(path.join(base, 'ocd.ts'), ['6B20', '6B21']);

// 6C20-6C23 (Bodily distress) were added to somatoform.ts in batch2 BUT they belong to somatoform.
// They also got added to substance.ts in batch2. Remove from substance.ts.
console.log('6C20-6C23: removing from substance.ts (kept in somatoform.ts)');
deduplicateFile(path.join(base, 'substance.ts'), ['6C20', '6C21', '6C22', '6C23']);

// 6C90-6C92 (Disruptive/ODD/Conduct) — belong in disruptive.ts, remove from substance.ts
console.log('6C90, 6C91, 6C92: removing from substance.ts (kept in disruptive.ts)');
deduplicateFile(path.join(base, 'substance.ts'), ['6C90', '6C91', '6C92']);

// 6D70, 6D71 (Elimination) — belong in elimination.ts, remove from neurocognitive.ts
console.log('6D70, 6D71: removing from neurocognitive.ts (kept in elimination.ts)');
deduplicateFile(path.join(base, 'neurocognitive.ts'), ['6D70', '6D71']);

// 6D80 (Sleep) — belong in sleep.ts, remove from neurocognitive.ts
console.log('6D80: removing from neurocognitive.ts (kept in sleep.ts)');
deduplicateFile(path.join(base, 'neurocognitive.ts'), ['6D80']);

// 6A61, 6A62 — check which are more complete: mood.ts vs neurodevelopmental.ts
// They are mood codes (Cyclothymia, etc.), keep in mood.ts
console.log('6A61, 6A62: removing from neurodevelopmental.ts (kept in mood.ts)');
deduplicateFile(path.join(base, 'neurodevelopmental.ts'), ['6A61', '6A62']);

console.log('\n=== Step 3: Final verification ===');
const allFiles = fs.readdirSync(base).filter(f => f.endsWith('.ts') && f !== 'index.ts');
const globalCodes = new Map();
let finalDuplicates = 0;

for (const file of allFiles) {
  const content = fs.readFileSync(path.join(base, file), 'utf8');
  const regex = /code:\s*'([^']+)'/g;
  let m;
  while ((m = regex.exec(content)) !== null) {
    if (globalCodes.has(m[1])) {
      console.log(`  ⚠ Remaining duplicate: ${m[1]} in ${file} (also in ${globalCodes.get(m[1])})`);
      finalDuplicates++;
    } else {
      globalCodes.set(m[1], file);
    }
  }
}

if (finalDuplicates === 0) {
  console.log(`  ✓ All clean! ${globalCodes.size} unique codes across all files.`);
} else {
  console.log(`  ⚠ ${finalDuplicates} remaining duplicate(s) need manual review.`);
}

// Also verify icd11Knowledge.ts
const kbContent = fs.readFileSync('src/utils/icd11Knowledge.ts', 'utf8');
const kbCodes = [];
const kbDups = [];
const kbRegex = /icdCode:\s*'([^']+)'/g;
let kbMatch;
while ((kbMatch = kbRegex.exec(kbContent)) !== null) {
  if (kbCodes.includes(kbMatch[1])) {
    kbDups.push(kbMatch[1]);
  } else {
    kbCodes.push(kbMatch[1]);
  }
}
if (kbDups.length === 0) {
  console.log(`  ✓ icd11Knowledge.ts: clean (${kbCodes.length} unique codes)`);
} else {
  console.log(`  ⚠ icd11Knowledge.ts duplicates: ${kbDups.join(', ')}`);
}
