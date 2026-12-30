import PropTypes from 'prop-types';
import Dialog from './Dialog';

const HelpDialog = ({ onClose }) => (
    <Dialog title="How to practice" onClose={onClose}>
        <ol className="help-steps">
            <li><strong>Phase 1:</strong> listen and read the English text many times. Compare it with the Spanish one.</li>
            <li><strong>Phase 2:</strong> the Spanish text goes away. Listen, read and repeat out loud.</li>
            <li><strong>Phase 3:</strong> the text goes away. Listen to the whole story and repeat it without reading.</li>
        </ol>
        <p>Hold <kbd>⌘</kbd> or <kbd>Alt</kbd> and move over an underlined word to see what it means.</p>
        <p>The coach remembers your story and your phase. Save a story to come back to it later.</p>
        <p>Short and often works better than long and rarely: repeat one story a few times every day.</p>
    </Dialog>
);

HelpDialog.propTypes = { onClose: PropTypes.func.isRequired };

export default HelpDialog;
