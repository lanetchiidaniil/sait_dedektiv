import five from './case5.js';
import six from './case6.js';
import seven from './case7.js';
import eight from './case8.js';
import nine from './case9.js';
import ten from './case10.js';
import eleven from './case11.js';
import twelve from './case12.js';

export const extraCases = [five, six, seven, eight, nine, ten, eleven, twelve];
export const extraFeatures = Object.fromEntries(
  extraCases.map((item) => [item.catalog.id, item.features]),
);
export const extraTranslations = Object.assign({}, ...extraCases.map((item) => item.translations));
