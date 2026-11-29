import React, {useMemo, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import PianoKeyboard from '../components/PianoKeyboard';
import {
  CHORD_QUALITIES,
  getChordName,
  NOTE_NAMES,
  PitchClass,
  SCALES,
  transpose,
} from '../domain/musicTheory';

const PRESETS = [
  {
    name: 'I — IV — V — I',
    key: 0,
    degrees: [
      [0, 'major'],
      [5, 'major'],
      [7, 'major'],
      [0, 'major'],
    ] as const,
  },
  {
    name: 'Jazz ii — V — I',
    key: 2,
    degrees: [
      [2, 'minor7'],
      [7, 'dominant7'],
      [0, 'major7'],
    ] as const,
  },
  {
    name: 'Minor pop',
    key: 9,
    degrees: [
      [0, 'minor'],
      [3, 'major'],
      [7, 'major'],
      [5, 'major'],
    ] as const,
  },
  {
    name: 'Rhythm change start',
    key: 0,
    degrees: [
      [0, 'major7'],
      [11, 'dominant7'],
      [4, 'minor7'],
      [7, 'dominant7'],
    ] as const,
  },
];

const ProgressionsScreen = () => {
  const [presetIndex, setPresetIndex] = useState(0);
  const preset = PRESETS[presetIndex];
  const chordNames = preset.degrees.map(([offset, qualityId]) => {
    const root = ((preset.key + offset) % 12) as PitchClass;
    const quality =
      CHORD_QUALITIES.find(item => item.id === qualityId) ?? CHORD_QUALITIES[0];
    return getChordName(root, quality);
  });

  const compatibleNotes = useMemo(() => {
    const scale = SCALES.find(item => item.id === 'major') ?? SCALES[0];
    return transpose(preset.key as PitchClass, scale.intervals);
  }, [preset.key]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Progression Trainer</Text>
      <Text style={styles.subtitle}>
        Study a progression and see the shared tonal center.
      </Text>

      {PRESETS.map((item, index) => (
        <TouchableOpacity
          key={item.name}
          style={[styles.preset, presetIndex === index && styles.presetActive]}
          onPress={() => setPresetIndex(index)}>
          <Text
            style={[
              styles.presetText,
              presetIndex === index && styles.presetTextActive,
            ]}>
            {item.name}
          </Text>
        </TouchableOpacity>
      ))}

      <View style={styles.progressionCard}>
        <Text style={styles.sectionLabel}>CHORDS</Text>
        <View style={styles.chordRow}>
          {chordNames.map((name, index) => (
            <View
              key={`${name}-${index}`}
              style={[styles.chordBadge, index === 0 && styles.firstChord]}>
              <Text
                style={[
                  styles.chordText,
                  index === 0 && styles.firstChordText,
                ]}>
                {name}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.sectionLabel}>COMPATIBLE MAJOR-SCALE NOTES</Text>
        <PianoKeyboard
          markedKeys={compatibleNotes}
          root={preset.key as PitchClass}
        />
        <View style={styles.notesRow}>
          {compatibleNotes.map(note => (
            <Text key={note} style={styles.note}>
              {NOTE_NAMES[note]}
            </Text>
          ))}
        </View>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Practice prompt</Text>
        <Text style={styles.tipCopy}>
          Outline the chord tones first, then add scale approaches and resolve
          to the next chord's root.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  page: {flex: 1, backgroundColor: '#f4f7fb'},
  container: {padding: 20, paddingBottom: 40},
  title: {fontSize: 28, fontWeight: '800', color: '#172033'},
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748b',
    marginTop: 6,
    marginBottom: 18,
  },
  preset: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 8,
  },
  presetActive: {backgroundColor: '#172033', borderColor: '#172033'},
  presetText: {fontWeight: '800', color: '#475569'},
  presetTextActive: {color: '#fff'},
  progressionCard: {
    marginTop: 16,
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#64748b',
    marginBottom: 12,
  },
  chordRow: {flexDirection: 'row', flexWrap: 'wrap'},
  chordBadge: {
    minWidth: 74,
    height: 64,
    borderRadius: 12,
    backgroundColor: '#eaf1ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 8,
  },
  firstChord: {backgroundColor: '#2563eb'},
  chordText: {fontSize: 16, fontWeight: '800', color: '#1e40af'},
  firstChordText: {color: '#fff'},
  resultCard: {
    marginTop: 14,
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 16,
    alignItems: 'center',
  },
  notesRow: {
    flexDirection: 'row',
    marginTop: 14,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  note: {
    fontWeight: '800',
    color: '#2563eb',
    marginHorizontal: 8,
    marginVertical: 3,
  },
  tipCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#eaf1ff',
  },
  tipTitle: {fontWeight: '800', color: '#172033', marginBottom: 4},
  tipCopy: {color: '#475569', lineHeight: 21},
});

export default ProgressionsScreen;
