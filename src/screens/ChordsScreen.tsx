import React, {useMemo, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import PianoKeyboard from '../components/PianoKeyboard';
import {
  CHORD_QUALITIES,
  getChordName,
  NOTE_NAMES,
  PitchClass,
  transpose,
} from '../domain/musicTheory';

const ChordsScreen = () => {
  const [root, setRoot] = useState<PitchClass>(0);
  const [qualityId, setQualityId] = useState('major');
  const quality =
    CHORD_QUALITIES.find(item => item.id === qualityId) ?? CHORD_QUALITIES[0];
  const notes = useMemo(
    () => transpose(root, quality.intervals),
    [root, quality],
  );

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.container}>
      <Text style={styles.title}>Chord Explorer</Text>
      <Text style={styles.subtitle}>
        Choose a root and quality to reveal the chord tones.
      </Text>

      <Text style={styles.label}>Root note</Text>
      <View style={styles.pickerFrame}>
        <Picker
          selectedValue={root}
          onValueChange={value => setRoot(value as PitchClass)}>
          {NOTE_NAMES.map((name, index) => (
            <Picker.Item key={name} label={name} value={index} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Chord quality</Text>
      <View style={styles.chips}>
        {CHORD_QUALITIES.map(item => (
          <TouchableOpacity
            key={item.id}
            style={[styles.chip, qualityId === item.id && styles.chipActive]}
            onPress={() => setQualityId(item.id)}>
            <Text
              style={[
                styles.chipText,
                qualityId === item.id && styles.chipTextActive,
              ]}>
              {item.symbol || item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.chordName}>{getChordName(root, quality)}</Text>
        <PianoKeyboard markedKeys={notes} root={root} />
        <View style={styles.notesRow}>
          {notes.map((note, index) => (
            <View
              key={`${note}-${index}`}
              style={[styles.noteBadge, index === 0 && styles.rootBadge]}>
              <Text style={[styles.noteText, index === 0 && styles.rootText]}>
                {NOTE_NAMES[note]}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>{quality.name}</Text>
        <Text style={styles.infoCopy}>
          Intervals from the root: {quality.intervals.join(', ')}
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
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
    color: '#475569',
    marginBottom: 8,
    marginTop: 8,
  },
  pickerFrame: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    overflow: 'hidden',
  },
  chips: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#dbe4f0',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginRight: 4,
    marginBottom: 8,
  },
  chipActive: {backgroundColor: '#2563eb', borderColor: '#2563eb'},
  chipText: {color: '#475569', fontWeight: '700'},
  chipTextActive: {color: '#fff'},
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginTop: 18,
    padding: 16,
    alignItems: 'center',
  },
  chordName: {
    fontSize: 44,
    lineHeight: 52,
    fontWeight: '800',
    color: '#172033',
    marginBottom: 10,
  },
  notesRow: {flexDirection: 'row', marginTop: 16},
  noteBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  rootBadge: {backgroundColor: '#2563eb'},
  noteText: {fontWeight: '800', color: '#1e40af'},
  rootText: {color: '#fff'},
  infoCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#eaf1ff',
  },
  infoTitle: {fontWeight: '800', color: '#172033', marginBottom: 4},
  infoCopy: {color: '#475569'},
});

export default ChordsScreen;
