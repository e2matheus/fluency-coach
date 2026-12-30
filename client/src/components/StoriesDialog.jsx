import PropTypes from 'prop-types';
import Dialog from './Dialog';
import { LEVELS, STORIES } from '../data/stories';

/** Every story by level, with the phase of the saved ones. */
const StoriesDialog = ({ saved, currentId, onOpen, onRemove, onClose }) => (
    <Dialog title="Stories" onClose={onClose}>
        {LEVELS.map((level) => (
            <section key={level.id}>
                <h4>{level.name}</h4>
                <ul className="story-list">
                    {STORIES.filter((story) => story.level === level.id).map((story) => (
                        <li key={story.id}>
                            <button
                                type="button"
                                className="story-item"
                                aria-current={story.id === currentId ? 'true' : undefined}
                                onClick={() => onOpen(story)}
                            >
                                <span>{story.title}</span>
                                <small>{story.focus}</small>
                                {saved[story.id] && <small className="saved-mark">Saved in phase {saved[story.id]}</small>}
                            </button>
                            {saved[story.id] && (
                                <button
                                    type="button"
                                    title="Remove from saved"
                                    aria-label={`Remove ${story.title} from saved`}
                                    onClick={() => onRemove(story.id)}
                                >
                                    ✕
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
            </section>
        ))}
    </Dialog>
);

StoriesDialog.propTypes = {
    saved: PropTypes.objectOf(PropTypes.number).isRequired,
    currentId: PropTypes.string,
    onOpen: PropTypes.func.isRequired,
    onRemove: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired
};

export default StoriesDialog;
