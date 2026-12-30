import assert from 'node:assert/strict';
import { test } from 'node:test';

import { LEVELS, STORIES } from '../data/stories.js';
import {
  START, nextStory, openStory, readState, removeSaved, saveStory, syncState, wordKey, writeState
} from './practice.js';

const memory = (value = null) => {
  let stored = value;
  return () => ({ getItem: () => stored, setItem: (_key, next) => { stored = next; } });
};
const byId = (id) => STORIES.find((story) => story.id === id);

test('every story is complete, and every hint is a word of its story', () => {
  assert.equal(new Set(STORIES.map(({ id }) => id)).size, STORIES.length);
  for (const story of STORIES) {
    assert.ok(LEVELS.some(({ id }) => id === story.level), story.id);
    assert.ok(story.title && story.focus && story.sentences.length >= 2, story.id);
    for (const { english, spanish } of story.sentences) assert.ok(english && spanish, story.id);
    const words = story.sentences.flatMap(({ english }) => english.split(/\s+/).map(wordKey));
    for (const [word, hint] of Object.entries(story.words)) {
      assert.ok(words.includes(word), `${story.id}: «${word}» is not in the text`);
      assert.equal(hint.length, 2, `${story.id}: ${word}`);
    }
  }
});

test('a hint is found with punctuation and capitals around the word', () => {
  assert.equal(wordKey('"Would'), 'would');
  assert.equal(wordKey('Thursday.'), 'thursday');
  assert.equal(wordKey('too?"'), 'too');
});

test('a level shows every story before one repeats, and never the current one', () => {
  for (const { id: level } of LEVELS) {
    const total = STORIES.filter((story) => story.level === level).length;
    let state = { ...START, level };
    const shown = [];
    for (let i = 0; i < total; i += 1) {
      state = openStory(state, nextStory(STORIES, state, () => 0.99));
      shown.push(state.storyId);
    }
    assert.equal(new Set(shown).size, total, level);
    assert.notEqual(nextStory(STORIES, state, () => 0).id, state.storyId);
  }
});

test('a saved story comes back in its phase, also after closing the app', () => {
  const storage = memory();
  let state = saveStory({ ...openStory(START, byId('the-lost-key')), phase: 3 });
  state = openStory(state, byId('rainy-day'));
  assert.equal(state.phase, 1);
  assert.equal(writeState(storage, state), true);

  const later = readState(storage, STORIES, LEVELS);
  assert.deepEqual(later, state);
  assert.equal(openStory(later, byId('the-lost-key')).phase, 3);
  assert.deepEqual(removeSaved(later, 'the-lost-key').saved, {});
});

test('starts clean when nothing usable is stored', () => {
  assert.deepEqual(readState(memory(), STORIES, LEVELS), START);
  assert.deepEqual(readState(memory('not json'), STORIES, LEVELS), START);
  const old = JSON.stringify({ storyId: 'gone', phase: 9, level: 'x', seen: 'x', saved: { gone: 2, 'the-sun': 7 } });
  assert.deepEqual(readState(memory(old), STORIES, LEVELS), START);
  const full = () => ({ setItem: () => { throw new Error('full'); } });
  const blocked = () => { throw new Error('blocked'); };
  assert.equal(writeState(full, START), false);
  assert.equal(writeState(blocked, START), false);
  assert.deepEqual(readState(blocked, STORIES, LEVELS), START);
});

test('another window adds its saved stories without changing what is on screen', () => {
  const mine = openStory(START, byId('the-sun'));
  const other = saveStory({ ...openStory(mine, byId('rainy-day')), phase: 2 });
  const synced = syncState(mine, other);
  assert.deepEqual(synced.saved, { 'rainy-day': 2 });
  assert.equal(synced.storyId, 'the-sun');
  assert.equal(synced.phase, 1);
  assert.equal(syncState(synced, other), synced);
});
