import assert from 'node:assert/strict';
import test from 'node:test';
import { TOPICS_DATA } from '../data/topicsData';
import {
  computeCourseProgress,
  flattenSubItems,
  getPaginationState,
  isTopicCompleted,
  stepFontScale,
} from './viewerState';

test('flattenSubItems preserves session ordering across all 7 sessions (15 sub-items)', () => {
  const flat = flattenSubItems(TOPICS_DATA);
  assert.equal(flat.length, 15);
  assert.equal(flat[0].subItem.id, 'topic-01-notes');
  assert.equal(flat[1].subItem.id, 'topic-01-quiz');
  assert.equal(flat[2].subItem.id, 'topic-02-notes');
  assert.equal(flat[3].subItem.id, 'topic-02-quiz');
  assert.equal(flat[4].subItem.id, 'topic-03-notes');
  assert.equal(flat[5].subItem.id, 'topic-03-quiz');
  assert.equal(flat[6].subItem.id, 'topic-04-studio');
  assert.equal(flat[7].subItem.id, 'topic-05-notes');
  assert.equal(flat[8].subItem.id, 'topic-05-quiz');
  assert.equal(flat[9].subItem.id, 'topic-05-assignment');
  assert.equal(flat[10].subItem.id, 'topic-06-notes');
  assert.equal(flat[11].subItem.id, 'topic-06-assignment');
  assert.equal(flat[12].subItem.id, 'topic-07-notes');
  assert.equal(flat[13].subItem.id, 'topic-07-quiz');
  assert.equal(flat[14].subItem.id, 'topic-07-examples');
  assert.equal(flat[14].index, 14);
});

test('getPaginationState resolves previous and next boundaries accurately across all pages', () => {
  const flat = flattenSubItems(TOPICS_DATA);

  const first = getPaginationState(flat, 'topic-01-notes');
  assert.equal(first.currentIndex, 0);
  assert.equal(first.prevItem, null);
  assert.equal(first.nextItem?.subItem.id, 'topic-01-quiz');

  const middle = getPaginationState(flat, 'topic-03-notes');
  assert.equal(middle.currentIndex, 4);
  assert.equal(middle.prevItem?.subItem.id, 'topic-02-quiz');
  assert.equal(middle.nextItem?.subItem.id, 'topic-03-quiz');

  const last = getPaginationState(flat, 'topic-07-examples');
  assert.equal(last.currentIndex, 14);
  assert.equal(last.prevItem?.subItem.id, 'topic-07-quiz');
  assert.equal(last.nextItem, null);

  // Unknown id falls back safely to index 0
  const fallback = getPaginationState(flat, 'non-existent-id');
  assert.equal(fallback.currentIndex, 0);
});

test('stepFontScale clamps properly at min (sm) and max (xl)', () => {
  assert.equal(stepFontScale('md', -1), 'sm');
  assert.equal(stepFontScale('sm', -1), 'sm');
  assert.equal(stepFontScale('md', 1), 'lg');
  assert.equal(stepFontScale('lg', 1), 'xl');
  assert.equal(stepFontScale('xl', 1), 'xl');
});

test('computeCourseProgress and isTopicCompleted track completion accurately', () => {
  const flat = flattenSubItems(TOPICS_DATA);
  const topic = TOPICS_DATA[0];

  const none = new Set<string>();
  assert.deepEqual(computeCourseProgress(flat, none), {
    completedCount: 0,
    totalCount: 15,
    percent: 0,
  });
  assert.equal(isTopicCompleted(topic, none), false);

  const partialTopic = new Set<string>(['topic-01-notes']);
  assert.equal(isTopicCompleted(topic, partialTopic), false);

  const doneTopic1 = new Set<string>(['topic-01-notes', 'topic-01-quiz']);
  assert.equal(isTopicCompleted(topic, doneTopic1), true);
  assert.deepEqual(computeCourseProgress(flat, doneTopic1), {
    completedCount: 2,
    totalCount: 15,
    percent: 13,
  });
});
