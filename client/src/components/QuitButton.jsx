import { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * Stops the local server. The installed app also closes its window; a browser tab cannot close
 * itself, so it says that it can be closed.
 */
const QuitButton = ({ stopped, onStopped }) => {
    const [failed, setFailed] = useState(false);

    const handleQuit = async () => {
        const response = await fetch('/__quit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: '{}',
        }).catch(() => null);
        // No answer at all means that the server is already stopped, for example from another window.
        if (response && !response.ok) {
            setFailed(true);
            return;
        }
        onStopped();
        window.close();
    };

    if (stopped) {
        return <p role="status" className="quit-message">Fluency Coach stopped. You can close this window.</p>;
    }

    return (
        <>
            <button type="button" className="quit-button" onClick={handleQuit}>Quit</button>
            {failed && (
                <p role="alert" className="quit-message">The coach did not stop. Try again.</p>
            )}
        </>
    );
};

QuitButton.propTypes = {
    stopped: PropTypes.bool.isRequired,
    onStopped: PropTypes.func.isRequired
};

export default QuitButton;
