/**
 * Reads sentences aloud, one after another. `getAudio(text, lang)` resolves to an audio address, or to
 * null to use the browser's own voice. A new reading, or `stop`, ends the one in progress.
 */
export default function createSpeaker(getAudio) {
  let reading = 0;
  let endCurrent = () => {};

  const stop = () => {
    reading += 1;
    window.speechSynthesis?.cancel();
    endCurrent();
  };

  const playAudio = (url) =>
    new Promise((resolve) => {
      const audio = new Audio(url);
      const end = () => {
        audio.pause();
        URL.revokeObjectURL(url);
        resolve();
      };
      endCurrent = end;
      audio.onended = end;
      audio.onerror = end;
      audio.play().catch(end);
    });

  const playVoice = (text, lang) =>
    new Promise((resolve) => {
      if (!window.speechSynthesis) {
        resolve();
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9;
      utterance.onend = resolve;
      utterance.onerror = resolve;
      endCurrent = resolve;
      window.speechSynthesis.speak(utterance);
    });

  /** Resolves when everything was read, or when the reading was ended. */
  const read = async (texts, lang) => {
    stop();
    const mine = reading;
    for (const text of texts) {
      const pending = getAudio(text, lang);
      const ended = new Promise((resolve) => { endCurrent = () => resolve(null); });
      const url = await Promise.race([pending, ended]);
      if (mine !== reading) {
        pending.then((late) => late && URL.revokeObjectURL(late));
        return;
      }
      await (url ? playAudio(url) : playVoice(text, lang));
      if (mine !== reading) return;
    }
  };

  return { read, stop };
}
