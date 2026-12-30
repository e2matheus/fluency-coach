import { useEffect, useId, useRef } from 'react';
import PropTypes from 'prop-types';

/** A window over the page. The browser keeps the focus inside it and closes it with Escape. */
const Dialog = ({ title, onClose, children }) => {
    const ref = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog.open) dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={ref}
            className="dialog"
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <h3 id={titleId}>{title}</h3>
            {children}
            <button type="button" className="dialog-close" onClick={onClose}>Close</button>
        </dialog>
    );
};

Dialog.propTypes = {
    title: PropTypes.string.isRequired,
    onClose: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired
};

export default Dialog;
