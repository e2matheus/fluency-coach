import { useState } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { wordKey } from '../lib/practice';

const WordContainer = styled.span`
  position: relative;
  text-decoration: ${props => props.$hinted ? 'dashed underline' : 'none'};
  text-underline-offset: 3px;
  cursor: ${props => props.$hinted ? 'help' : 'inherit'};
`;

const TranslationPopup = styled.div`
  position: fixed;
  left: ${props => props.position.x}px;
  top: ${props => props.position.y}px;
  transform: translateY(-100%) translateX(-50%);
  background-color: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  white-space: normal;
  max-width: 250px;
  z-index: 9999;
  
  &:after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: rgba(0, 0, 0, 0.9);
  }

  .title {
    font-size: 16px;
    font-weight: bold;
    color: white;
    margin-bottom: 8px;
    text-transform: lowercase;
  }

  .translation {
    color: #ffd700;
    margin-bottom: 4px;
  }

  .explanation {
    font-size: 13px;
    line-height: 1.4;
    color: #cccccc;
  }
`;

const HoverableWord = ({ word, hint, isAltMode }) => {
  const [showTranslation, setShowTranslation] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const hinted = isAltMode && Boolean(hint);

  const handleMouseEnter = (e) => {
    if (!hinted) return;

    const rect = e.target.getBoundingClientRect();
    setPosition({
      x: rect.left + (rect.width / 2),
      y: rect.top - 10
    });
    setShowTranslation(true);
  };

  return (
    <WordContainer 
      $hinted={hinted}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setShowTranslation(false)}
    >
      {word}
      {showTranslation && hinted && (
        <TranslationPopup position={position}>
          <div className="title">{wordKey(word)}</div>
          <div className="translation">{hint[0]}</div>
          <div className="explanation">{hint[1]}</div>
        </TranslationPopup>
      )}
    </WordContainer>
  );
};

HoverableWord.propTypes = {
  word: PropTypes.string.isRequired,
  hint: PropTypes.arrayOf(PropTypes.string),
  isAltMode: PropTypes.bool.isRequired
};

export default HoverableWord; 