/** What the coach remembers between visits, and which story comes next. No React in here. */

export const PHASES = [1, 2, 3];

const KEY = 'fluency-coach:practice';

export const START = { storyId: null, phase: 1, level: 'easy', seen: [], saved: {} };

/** A word as the hints know it: without case or the punctuation around it. */
export const wordKey = (word) => word.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');

/**
 * The next story of a level: one not seen yet, or any other one when all were seen. Never the current
 * story, unless the level has no other.
 */
export function nextStory(stories, { level, seen, storyId }, random = Math.random) {
  const others = stories.filter((story) => story.level === level && story.id !== storyId);
  const unseen = others.filter((story) => !seen.includes(story.id));
  const options = unseen.length ? unseen : others;
  return options[Math.floor(random() * options.length)] ?? stories.find((story) => story.id === storyId);
}

/** The state with a story open. A saved story opens in the phase it was saved in. */
export const openStory = (state, story) => ({
  ...state,
  storyId: story.id,
  level: story.level,
  phase: state.saved[story.id] ?? 1,
  seen: state.seen.includes(story.id) ? state.seen : [...state.seen, story.id]
});

export const saveStory = (state) => ({
  ...state,
  saved: { ...state.saved, [state.storyId]: state.phase }
});

export function removeSaved(state, id) {
  const saved = { ...state.saved };
  delete saved[id];
  return { ...state, saved };
}

/**
 * What was stored, without anything this version does not know: a removed story, a broken value.
 * `getStorage` is a function because a browser that blocks site data throws when it is asked for it.
 */
export function readState(getStorage, stories, levels) {
  let stored;
  try {
    stored = JSON.parse(getStorage().getItem(KEY));
  } catch {
    return START;
  }
  if (!stored || typeof stored !== 'object') return START;
  const known = (id) => stories.some((story) => story.id === id);
  const saved = Object.entries(stored.saved ?? {}).filter(
    ([id, phase]) => known(id) && PHASES.includes(phase)
  );
  return {
    storyId: known(stored.storyId) ? stored.storyId : null,
    phase: PHASES.includes(stored.phase) ? stored.phase : 1,
    level: levels.some(({ id }) => id === stored.level) ? stored.level : START.level,
    seen: Array.isArray(stored.seen) ? stored.seen.filter(known) : [],
    saved: Object.fromEntries(saved)
  };
}

/**
 * The state with what another window saved or opened. The story and phase on screen stay. It is the
 * same object when nothing changed, so two windows do not answer each other forever.
 */
export function syncState(state, { saved, seen }) {
  const same = JSON.stringify([saved, seen]) === JSON.stringify([state.saved, state.seen]);
  return same ? state : { ...state, saved, seen };
}

/** Whether it could be stored: a private window can refuse. */
export function writeState(getStorage, state) {
  try {
    getStorage().setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
