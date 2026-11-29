export type PitchClass = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export interface IntervalDefinition {
  id: string;
  name: string;
  symbol: string;
  intervals: readonly number[];
}

export const NOTE_NAMES = [
  'C',
  'C♯',
  'D',
  'D♯',
  'E',
  'F',
  'F♯',
  'G',
  'G♯',
  'A',
  'A♯',
  'B',
] as const;
export const FLAT_NOTE_NAMES = [
  'C',
  'D♭',
  'D',
  'E♭',
  'E',
  'F',
  'G♭',
  'G',
  'A♭',
  'A',
  'B♭',
  'B',
] as const;

export const CHORD_QUALITIES: readonly IntervalDefinition[] = [
  {id: 'major', name: 'Major', symbol: '', intervals: [0, 4, 7]},
  {id: 'minor', name: 'Minor', symbol: 'm', intervals: [0, 3, 7]},
  {id: 'diminished', name: 'Diminished', symbol: 'dim', intervals: [0, 3, 6]},
  {id: 'augmented', name: 'Augmented', symbol: 'aug', intervals: [0, 4, 8]},
  {id: 'sus2', name: 'Suspended 2', symbol: 'sus2', intervals: [0, 2, 7]},
  {id: 'sus4', name: 'Suspended 4', symbol: 'sus4', intervals: [0, 5, 7]},
  {id: 'major7', name: 'Major 7', symbol: 'maj7', intervals: [0, 4, 7, 11]},
  {id: 'minor7', name: 'Minor 7', symbol: 'm7', intervals: [0, 3, 7, 10]},
  {id: 'dominant7', name: 'Dominant 7', symbol: '7', intervals: [0, 4, 7, 10]},
];

export const SCALES: readonly IntervalDefinition[] = [
  {id: 'major', name: 'Major', symbol: '', intervals: [0, 2, 4, 5, 7, 9, 11]},
  {
    id: 'natural-minor',
    name: 'Natural Minor',
    symbol: 'm',
    intervals: [0, 2, 3, 5, 7, 8, 10],
  },
  {
    id: 'minor-pentatonic',
    name: 'Minor Pentatonic',
    symbol: '5',
    intervals: [0, 3, 5, 7, 10],
  },
  {
    id: 'major-pentatonic',
    name: 'Major Pentatonic',
    symbol: '5',
    intervals: [0, 2, 4, 7, 9],
  },
  {id: 'blues', name: 'Blues', symbol: 'blues', intervals: [0, 3, 5, 6, 7, 10]},
  {
    id: 'dorian',
    name: 'Dorian',
    symbol: 'Dor',
    intervals: [0, 2, 3, 5, 7, 9, 10],
  },
  {
    id: 'mixolydian',
    name: 'Mixolydian',
    symbol: 'Mix',
    intervals: [0, 2, 4, 5, 7, 9, 10],
  },
];

export const normalizePitchClass = (pitch: number): PitchClass =>
  (((pitch % 12) + 12) % 12) as PitchClass;

export const transpose = (
  root: PitchClass,
  intervals: readonly number[],
): PitchClass[] => [
  ...new Set(intervals.map(interval => normalizePitchClass(root + interval))),
];

export const getChordName = (
  root: PitchClass,
  quality: IntervalDefinition,
): string => `${NOTE_NAMES[root]}${quality.symbol}`;

export const pitchLabel = (pitch: PitchClass, preferFlats = false): string =>
  preferFlats ? FLAT_NOTE_NAMES[pitch] : NOTE_NAMES[pitch];
