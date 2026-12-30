import { useState } from 'react';

/**
 * Stops the local server. The installed app also closes its window; a browser tab cannot close
 * itself, so it says that it can be closed.
 */
const QuitButton = () => {
    const [state, setState] = useState('open');

    const handleQuit = async () => {
        try {
            const response = await fetch('/__quit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: '{}',
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            window.speechSynthesis?.cancel();
            setState('stopped');
            window.close();
        } catch (error) {
            console.error('Could not stop the coach:', error);
            setState('failed');
        }
    };

    if (state === 'stopped') {
        return <p role="status" className="quit-message">Fluency Coach stopped. You can close this window.</p>;
    }

    return (
        <>
            <button type="button" className="quit-button" onClick={handleQuit}>Quit</button>
            {state === 'failed' && (
                <p role="alert" className="quit-message">The coach did not stop. Try again.</p>
            )}
        </>
    );
};

export default QuitButton;
