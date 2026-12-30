import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import HoverableWord from './HoverableWord';
import { wordKey } from '../lib/practice';

const Container = styled.div`
  display: inline;
`;

const TranslatableText = ({ text, hints }) => {
  const [isAltMode, setIsAltMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Only activate if Alt/Command is pressed alone (no other keys)
      if ((e.key === 'Alt' || e.key === 'Meta') && 
          !e.shiftKey && 
          !e.ctrlKey) {
        setIsAltMode(true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'Alt' || e.key === 'Meta') {
        setIsAltMode(false);
      }
    };

    // With Cmd-Tab the key is released in another app, and this page does not hear it.
    const handleBlur = () => setIsAltMode(false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  const words = text.split(/(\s+)/);

  return (
    <Container>
      {words.map((word, index) => {
        if (word.trim() === '') {
          return word; // Return spaces and other whitespace as-is
        }
        return (
          <HoverableWord
            key={index}
            word={word}
            hint={hints[wordKey(word)]}
            isAltMode={isAltMode}
          />
        );
      })}
    </Container>
  );
};

TranslatableText.propTypes = {
  text: PropTypes.string.isRequired,
  hints: PropTypes.objectOf(PropTypes.arrayOf(PropTypes.string)).isRequired
};

export default TranslatableText; 