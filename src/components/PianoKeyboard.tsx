import React from 'react';
import Svg, {Rect, Text as SvgText} from 'react-native-svg';
import {
  normalizePitchClass,
  PitchClass,
  pitchLabel,
} from '../domain/musicTheory';

interface PianoKeyboardProps {
  markedKeys: readonly PitchClass[];
  root?: PitchClass;
  showLabels?: boolean;
}

const BLACK_PITCH_CLASSES = new Set([1, 3, 6, 8, 10]);
const START_PITCH: PitchClass = 0;

const PianoKeyboard: React.FC<PianoKeyboardProps> = ({
  markedKeys,
  root,
  showLabels = true,
}) => {
  const keyWidth = 25;
  const whiteKeyHeight = 112;
  const markedSet = new Set(markedKeys);

  return (
    <Svg width={keyWidth * 14} height={whiteKeyHeight}>
      {Array.from({length: 14}, (_, index) => {
        const pitch = normalizePitchClass(START_PITCH + index);
        const isMarked = markedSet.has(pitch);
        const isRoot = root === pitch;
        const isBlack = BLACK_PITCH_CLASSES.has(pitch);
        if (isBlack) {
          return null;
        }

        return (
          <React.Fragment key={`white-${index}`}>
            <Rect
              x={index * keyWidth}
              y={0}
              width={keyWidth}
              height={whiteKeyHeight}
              rx={2}
              fill={isRoot ? '#2563eb' : isMarked ? '#60a5fa' : '#ffffff'}
              stroke="#172033"
              strokeWidth={1}
            />
            {showLabels && isMarked && (
              <SvgText
                x={index * keyWidth + keyWidth / 2}
                y={whiteKeyHeight - 12}
                fill="#ffffff"
                fontSize={10}
                fontWeight="700"
                textAnchor="middle">
                {pitchLabel(pitch)}
              </SvgText>
            )}
          </React.Fragment>
        );
      })}
      {Array.from({length: 14}, (_, index) => {
        const pitch = normalizePitchClass(START_PITCH + index);
        const isMarked = markedSet.has(pitch);
        const isRoot = root === pitch;
        const isBlack = BLACK_PITCH_CLASSES.has(pitch);
        if (!isBlack) {
          return null;
        }

        return (
          <React.Fragment key={`black-${index}`}>
            <Rect
              x={index * keyWidth - keyWidth * 0.32}
              y={0}
              width={keyWidth * 0.64}
              height={68}
              rx={2}
              fill={isRoot ? '#2563eb' : isMarked ? '#60a5fa' : '#172033'}
            />
            {showLabels && isMarked && (
              <SvgText
                x={index * keyWidth}
                y={58}
                fill="#ffffff"
                fontSize={8}
                fontWeight="700"
                textAnchor="middle">
                {pitchLabel(pitch)}
              </SvgText>
            )}
          </React.Fragment>
        );
      })}
    </Svg>
  );
};

export default PianoKeyboard;
