import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');

const planSrc = fs.readFileSync(path.join(srcDir, 'config/plan.ts'), 'utf8');
const demoSrc = fs.readFileSync(path.join(srcDir, 'components/DemoDeck.tsx'), 'utf8');
const pricingSrc = fs.readFileSync(path.join(srcDir, 'components/Pricing.tsx'), 'utf8');

const expectedConstants = {
  PRICE_PER_BED_MONTHLY: 29,
  STRIKE_PER_BED_MONTHLY: 49,
  PRICE_PER_BED_YEARLY: 290,
  STRIKE_PER_BED_YEARLY: 490,
};

const failures = [];

for (const [name, expected] of Object.entries(expectedConstants)) {
  const match = planSrc.match(new RegExp(`export\\s+const\\s+${name}\\s*=\\s*(\\d+)\\s*;`));
  if (!match || Number(match[1]) !== expected) {
    failures.push(`src/config/plan.ts must export ${name} = ${expected}`);
  }
}

const lineThroughMatches = [...demoSrc.matchAll(/<span[^>]*className="[^"]*line-through[^"]*"[^>]*>(.*?)<\/span>/gs)];
if (lineThroughMatches.length === 0) {
  failures.push('src/components/DemoDeck.tsx is missing a line-through strike price element');
} else {
  for (const m of lineThroughMatches) {
    const inner = m[1].trim();
    if (!inner.includes('STRIKE_PER_BED_MONTHLY') && !inner.includes('49')) {
      failures.push(`DemoDeck.tsx line-through element "${inner}" must render STRIKE_PER_BED_MONTHLY (49)`);
    }
  }
}

for (const [label, src] of [
  ['DemoDeck.tsx', demoSrc],
  ['Pricing.tsx', pricingSrc],
]) {
  if (/\b29\s*\*/.test(src)) {
    failures.push(`${label} still contains a bare "29 *" literal instead of PRICE_PER_BED_MONTHLY`);
  }
  if (/\bstrikePerBed:\s*(?:49|490)\b/.test(src) || /\bpricePerBed:\s*(?:29|290)\b/.test(src)) {
    failures.push(`${label} still contains a bare pricePerBed/strikePerBed numeric literal`);
  }
}

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx|js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(srcDir)) {
  if (path.basename(file) === 'mockJobs.ts') continue;
  const content = fs.readFileSync(file, 'utf8');
  if (/\b(Pro|Lite) Plan\b/.test(content)) {
    failures.push(`${path.relative(rootDir, file)} contains forbidden "Pro Plan" or "Lite Plan" wording`);
  }
}

if (failures.length > 0) {
  console.error('❌ Pricing verification failed:\n' + failures.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}

console.log('✅ Landing pricing constants, DemoDeck strike (₹49 over ₹29), and plan naming verified.');
