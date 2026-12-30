import { useEffect, useMemo, useState } from 'react';
import HelpDialog from './HelpDialog';
import StoriesDialog from './StoriesDialog';
import TranslatableText from './TranslatableText';
import { LEVELS, STORIES } from '../data/stories';
import {
    PHASES, nextStory, openStory, readState, removeSaved, saveStory, syncState, writeState
} from '../lib/practice';
import createSpeaker from '../lib/speaker';

const browserStorage = () => window.localStorage;
const speechSupported = 'speechSynthesis' in window;

/** The address of the server's audio for a text, or null to use the browser's voice. */
const synthesize = async (text, language) => {
    try {
        const response = await fetch('/api/tts/synthesize', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, language }),
        });
        if (response.headers.get('content-type')?.includes('audio/mpeg')) {
            return URL.createObjectURL(await response.blob());
        }
        console.warn('OpenAI TTS message:', (await response.json()).message);
    } catch (error) {
        console.error('Speech synthesis error:', error);
    }
    return null;
};

const PracticeScreen = () => {
    const [practice, setPractice] = useState(() => readState(browserStorage, STORIES, LEVELS));
    const [dialog, setDialog] = useState(null);
    const [notice, setNotice] = useState('');
    const [isReadingStory, setIsReadingStory] = useState(false);
    const [ttsEnabled, setTtsEnabled] = useState(false);

    const story = STORIES.find(({ id }) => id === practice.storyId);
    const { phase } = practice;
    const canPlay = speechSupported || ttsEnabled;

    const speaker = useMemo(
        () => createSpeaker(ttsEnabled ? synthesize : async () => null),
        [ttsEnabled]
    );
    useEffect(() => () => speaker.stop(), [speaker]);

    useEffect(() => {
        fetch('/api/tts/status')
            .then((response) => response.json())
            .then((status) => setTtsEnabled(status.enabled === true))
            .catch((error) => console.error('Failed to check TTS status:', error));
    }, []);

    useEffect(() => {
        writeState(browserStorage, practice);
    }, [practice]);

    useEffect(() => {
        const handleStorage = () =>
            setPractice((current) => syncState(current, readState(browserStorage, STORIES, LEVELS)));
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    /** Moves to another state of the practice, in silence. */
    const change = (next) => {
        speaker.stop();
        setNotice('');
        setPractice(next);
    };

    const handleOpen = (nextToOpen) => {
        change(openStory(practice, nextToOpen));
        setDialog(null);
    };

    /** With a story open, another level also opens one of its stories. */
    const handleLevel = (level) => {
        if (level === practice.level) return;
        const next = { ...practice, level };
        if (story) handleOpen(nextStory(STORIES, next));
        else setPractice(next);
    };

    const handleSave = () => {
        const next = saveStory(practice);
        setPractice(next);
        setNotice(
            writeState(browserStorage, next)
                ? `Saved in phase ${phase}.`
                : 'This browser did not let the coach save the story.'
        );
    };

    const handleReadStory = async () => {
        if (isReadingStory) {
            speaker.stop();
            return;
        }
        setIsReadingStory(true);
        await speaker.read(story.sentences.map(({ english }) => english), 'en-US');
        setIsReadingStory(false);
    };

    const levelPicker = (
        <div className="level-picker" role="group" aria-label="Level">
            {LEVELS.map(({ id, name }) => (
                <button
                    key={id}
                    type="button"
                    aria-pressed={practice.level === id}
                    onClick={() => handleLevel(id)}
                >
                    {name}
                </button>
            ))}
        </div>
    );

    return (
        <>
            {!ttsEnabled && (
                <div className="warning-banner">
                    Tu aplicación no tiene acceso a una llave de OpenAI para usar su servicio de lectura.
                    Para mejorar la experiencia, te recomendamos que uses una.
                </div>
            )}
            <div className="app-container">
                <div className="practice-container">
                    <div className="top-controls">
                        {story && (
                            <>
                                <button
                                    type="button"
                                    title="New story"
                                    aria-label="New story"
                                    onClick={() => handleOpen(nextStory(STORIES, practice))}
                                >
                                    ✏️
                                </button>
                                <button type="button" title="Save story" aria-label="Save story" onClick={handleSave}>
                                    💾
                                </button>
                            </>
                        )}
                        <button type="button" title="Stories" aria-label="Stories" onClick={() => setDialog('stories')}>
                            📚
                        </button>
                        <button type="button" title="Help" aria-label="Help" onClick={() => setDialog('help')}>
                            ❓
                        </button>
                        {story && levelPicker}
                    </div>
                    <p role="status" className="notice">{notice}</p>

                    <div className="content">
                        {!story ? (
                            <div className="empty-state">
                                <p>Welcome to Fluency Coach!</p>
                                <p>Choose a level and start with a short story.</p>
                                {levelPicker}
                                <button
                                    type="button"
                                    className="create-story-btn"
                                    onClick={() => handleOpen(nextStory(STORIES, practice))}
                                >
                                    Start a story
                                </button>
                                {!canPlay && (
                                    <p className="warning">⚠️ Your browser cannot read aloud, so there is no audio.</p>
                                )}
                            </div>
                        ) : (
                            <div className="story-container">
                                <h2>{story.title}</h2>
                                <p className="story-focus">{story.focus}</p>
                                {phase <= 2 && story.sentences.map((sentence) => (
                                    <div key={sentence.english} className="sentence-container">
                                        <div className="english-text">
                                            <span className="language-indicator" role="img" aria-label="English">🇺🇸</span>
                                            <div className="sentence-content">
                                                <TranslatableText text={sentence.english} hints={story.words} />
                                                <button
                                                    type="button"
                                                    className="play-button"
                                                    title="Play in English"
                                                    aria-label="Play in English"
                                                    disabled={!canPlay}
                                                    onClick={() => speaker.read([sentence.english], 'en-US')}
                                                >
                                                    ▶️
                                                </button>
                                            </div>
                                        </div>
                                        {phase === 1 && (
                                            <div className="spanish-text">
                                                <span className="language-indicator" role="img" aria-label="Spanish">🇪🇸</span>
                                                <div className="sentence-content">
                                                    <span lang="es">{sentence.spanish}</span>
                                                    <button
                                                        type="button"
                                                        className="play-button"
                                                        title="Play in Spanish"
                                                        aria-label="Play in Spanish"
                                                        disabled={!canPlay}
                                                        onClick={() => speaker.read([sentence.spanish], 'es-ES')}
                                                    >
                                                        ▶️
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button type="button" className="read-story" disabled={!canPlay} onClick={handleReadStory}>
                                    {isReadingStory ? '⏹️ Stop' : '🔊 Play the whole story'}
                                </button>
                            </div>
                        )}
                    </div>

                    {story && (
                        <div className="phase-controls">
                            {PHASES.map((number) => (
                                <button
                                    key={number}
                                    type="button"
                                    aria-pressed={phase === number}
                                    onClick={() => change({ ...practice, phase: number })}
                                >
                                    Phase {number}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {dialog === 'help' && <HelpDialog onClose={() => setDialog(null)} />}
            {dialog === 'stories' && (
                <StoriesDialog
                    saved={practice.saved}
                    currentId={practice.storyId}
                    onOpen={handleOpen}
                    onRemove={(id) => setPractice(removeSaved(practice, id))}
                    onClose={() => setDialog(null)}
                />
            )}
        </>
    );
};

export default PracticeScreen;
