import { cases } from '../src/data/caseCatalog.js';
import { caseFeatures } from '../src/data/caseFeatures.js';
import { fromBuiltIn, validateCase, levelIds } from '../src/lib/caseDocuments.js';
import { extraTranslations } from '../src/data/cases/extraCases.js';
import { hardFollowups } from '../src/data/cases/hardFollowups.js';

let failed = false;
const seen = new Map();
for (const item of cases) {
  const document = fromBuiltIn(item, caseFeatures[item.id]);
  const errors = validateCase(document);
  for (const level of levelIds) {
    if (!document.data.caseVariants[level]?.solutionDetails?.trim())
      errors.push(level + ' — отсутствует подробный разбор способа преступления.');
  }
  const hardFollowup = hardFollowups[item.id];
  if (
    !hardFollowup ||
    !document.data.people.some((person) => person.id === hardFollowup.personId) ||
    !hardFollowup.interview?.question?.ru ||
    !hardFollowup.interview?.answer?.ru ||
    !hardFollowup.evidence?.title?.ru ||
    !hardFollowup.evidence?.details?.ru
  ) {
    errors.push('Для сложного уровня не настроены уточняющий допрос и дополнительный материал.');
  }
  if (Number(item.number) >= 5) {
    const variants = levelIds.map((level) => document.data.caseVariants[level]);
    if (new Set(variants.map((variant) => variant.culprit)).size !== levelIds.length) {
      errors.push('Для каждой сложности нужен свой виновник.');
    }
    for (const [index, level] of levelIds.entries()) {
      const visible = document.data.evidence.filter(
        (clue) => !clue.levels || clue.levels.includes(level),
      );
      if (visible.length !== 6 + index) errors.push(level + ' — неверное число доступных улик.');
      const visibleIds = new Set(visible.map((clue) => clue.id));
      for (const id of document.features.review[level].keyEvidence) {
        if (!visibleIds.has(id)) errors.push(level + ' — разбор содержит скрытую улику ' + id);
      }
      const fields = [
        ...document.data.people.flatMap((person) => [
          person.role,
          person.outfit,
          person.build,
          person.hair,
        ]),
        ...document.data.people.flatMap((person) =>
          (variants[index].topics[person.id] || []).map((topic) => topic.answer),
        ),
        ...visible.flatMap((clue) => [
          clue.title,
          clue.summary,
          variants[index].evidence[clue.id].details,
          variants[index].evidence[clue.id].conclusion,
        ]),
        variants[index].motive,
        variants[index].solution,
        variants[index].solutionDetails,
      ];
      for (const field of fields) {
        if (!field || !extraTranslations[field])
          errors.push(level + ' — отсутствует перевод: ' + field);
      }
    }
  }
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
