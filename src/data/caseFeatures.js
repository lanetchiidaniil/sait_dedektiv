import { extraFeatures } from './cases/extraCases.js';
import { case01Features } from './cases/features/case01Features.js';
import { case02Features } from './cases/features/case02Features.js';
import { case03Features } from './cases/features/case03Features.js';
import { case04Features } from './cases/features/case04Features.js';

// Chronology entries appear after their source evidence or testimony is studied.
export const caseFeatures = {
  ...extraFeatures,
  'case-01': case01Features,
  'case-02': case02Features,
  'case-03': case03Features,
  'case-04': case04Features,
};
