import { cases } from '../src/data/caseCatalog.js';
import { caseFeatures } from '../src/data/caseFeatures.js';
import { fromBuiltIn, validateCase, levelIds } from '../src/lib/caseDocuments.js';

let failed = false;
const seen = new Map();
for (const item of cases) {
  const document = fromBuiltIn(item, caseFeatures[item.id]);
  const errors = validateCase(document);
  for (const level of levelIds) {
    const solution = document.data.caseVariants[level]?.solution?.trim();
    if (!solution) continue;
    const previous = seen.get(solution);
    if (previous && previous !== item.id) errors.push('Точное совпадение решения с ' + previous);
    seen.set(solution, item.id);
  }
  if (errors.length) {
    failed = true;
    console.error(item.id + '\n' + errors.join('\n'));
  } else console.log(item.id + ' · структура и ссылки согласованы');
}
if (failed) process.exitCode = 1;
