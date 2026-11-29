import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../App';

interface Props {
  navigation: StackNavigationProp<RootStackParamList, 'Home'>;
}

const HomeScreen: React.FC<Props> = ({navigation}) => (
  <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.eyebrow}>IMPROVISATION WORKSPACE</Text>
    <Text style={styles.title}>See the theory. Hear the possibilities.</Text>
    <Text style={styles.subtitle}>
      Explore chords, scales and progressions in one focused practice flow.
    </Text>

    {(
      [
        [
          'Chords',
          'Chord Explorer',
          'Build any chord and see every interval on the piano',
        ],
        [
          'Scales',
          'Scale Explorer',
          'Compare modes and pentatonics in your chosen key',
        ],
        [
          'Progressions',
          'Progression Trainer',
          'Analyze a progression and find compatible notes',
        ],
      ] as const
    ).map(([route, title, copy]) => (
      <TouchableOpacity
        key={route}
        style={styles.card}
        onPress={() => navigation.navigate(route)}>
        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardCopy}>{copy}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {flexGrow: 1, padding: 24, backgroundColor: '#f4f7fb'},
  eyebrow: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  title: {
    color: '#172033',
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    maxWidth: 330,
  },
  subtitle: {
    color: '#64748b',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 28,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: {
    color: '#172033',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardCopy: {color: '#64748b', maxWidth: 270, lineHeight: 20},
  arrow: {color: '#2563eb', fontSize: 38, lineHeight: 38},
});

export default HomeScreen;
