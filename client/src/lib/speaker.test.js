import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import createSpeaker from './speaker.js';

const useVoice = async () => null;
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

let said;
let speaking;

/** A voice that speaks until the test ends the sentence, and that a cancel ends too, as in Chrome. */
beforeEach(() => {
  said = [];
  speaking = null;
  const end = () => {
    const done = speaking;
    speaking = null;
    done?.onend();
  };
  globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  globalThis.window = {
    speechSynthesis: {
      speak: (utterance) => { said.push(utterance.text); speaking = utterance; },
      cancel: end
    }
  };
  globalThis.endSentence = async () => { end(); await settle(); };
});

test('reads the sentences in order, each one after the last ends', async () => {
  const reading = createSpeaker(useVoice).read(['one', 'two'], 'en-US');
  await settle();
  assert.deepEqual(said, ['one']);
  await globalThis.endSentence();
  assert.deepEqual(said, ['one', 'two']);
  await globalThis.endSentence();
  await reading;
});

test('stop ends the reading and leaves the rest unread', async () => {
  const speaker = createSpeaker(useVoice);
  const reading = speaker.read(['one', 'two'], 'en-US');
  await settle();
  speaker.stop();
  await reading;
  assert.deepEqual(said, ['one']);
});

test('a new reading ends the one in progress', async () => {
  const speaker = createSpeaker(useVoice);
  const first = speaker.read(['one', 'two'], 'en-US');
  await settle();
  speaker.read(['three'], 'en-US');
  await first;
  await settle();
  assert.deepEqual(said, ['one', 'three']);
});

test('stop does not wait for an audio request, and frees audio that comes late', async (t) => {
  const revoke = t.mock.method(URL, 'revokeObjectURL', () => {});
  let answer;
  const speaker = createSpeaker(() => new Promise((resolve) => { answer = resolve; }));
  const reading = speaker.read(['one'], 'en-US');
  speaker.stop();
  await reading;
  answer('blob:late');
  await settle();
  assert.deepEqual(revoke.mock.calls.map(({ arguments: [url] }) => url), ['blob:late']);
  assert.deepEqual(said, []);
});
