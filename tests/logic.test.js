import test from 'node:test';
import assert from 'node:assert/strict';
import { cases, difficulties } from '../src/data/caseCatalog.js';
import { caseFeatures } from '../src/data/caseFeatures.js';
import { hasDuplicateConnection, sameConnectionPair } from '../src/lib/boardUtils.js';

test('each case difficulty points to a valid culprit and correct answer', () => {
  for (const item of cases) {
    const { caseVariants, people, reasons, evidence } = item.data;
    for (const level of difficulties) {
      const variant = caseVariants[level.id];
      assert.ok(variant, `${item.id} has ${level.id}`);
      assert.ok(
        people.some((person) => person.id === variant.culprit),
        `${item.id}/${level.id} culprit exists`,
      );
      assert.ok(
        reasons.some(
          (reason) => reason.id === variant.reason && reason.suspect === variant.culprit,
        ),
        `${item.id}/${level.id} solution reason matches culprit`,
      );
      assert.ok(
        variant.motive?.trim(),
        `${item.id}/${level.id} has an explicit motive explanation`,
      );
      for (const evidenceItem of evidence)
        assert.ok(
          variant.evidence[evidenceItem.id],
          `${item.id}/${level.id} configures ${evidenceItem.id}`,
        );
    }
  }
});

test('case map paths reference rooms and include the kitchen', () => {
  for (const [caseId, features] of Object.entries(caseFeatures)) {
    const rooms = features.map?.rooms || [];
    const roomIds = new Set(rooms.map((room) => room.id));
    for (const [from, to] of features.map?.paths || []) {
      assert.ok(roomIds.has(from), `${caseId} path starts at known room ${from}`);
      assert.ok(roomIds.has(to), `${caseId} path ends at known room ${to}`);
    }
  }
  assert.ok(caseFeatures['case-04'].map.rooms.some((room) => room.id === 'kitchen'));
});

test('board connections are unique regardless of direction', () => {
  assert.equal(sameConnectionPair('clue-a', 'clue-b', 'clue-b', 'clue-a'), true);
  const threads = [{ id: 'one', from: 'clue-a', to: 'clue-b' }];
  assert.equal(hasDuplicateConnection(threads, 'clue-b', 'clue-a'), true);
  assert.equal(hasDuplicateConnection(threads, 'clue-a', 'clue-c'), false);
  assert.equal(hasDuplicateConnection(threads, 'clue-b', 'clue-a', 'one'), false);
});
