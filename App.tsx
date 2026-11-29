import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {StatusBar} from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ChordsScreen from './src/screens/ChordsScreen';
import ScalesScreen from './src/screens/ScalesScreen';
import ProgressionsScreen from './src/screens/ProgressionsScreen';

export type RootStackParamList = {
  Home: undefined;
  Chords: undefined;
  Scales: undefined;
  Progressions: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App = () => (
  <>
    <StatusBar barStyle="dark-content" backgroundColor="#f4f7fb" />
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          headerStyle: {backgroundColor: '#f4f7fb'},
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{title: 'Tonepath'}}
        />
        <Stack.Screen name="Chords" component={ChordsScreen} />
        <Stack.Screen name="Scales" component={ScalesScreen} />
        <Stack.Screen name="Progressions" component={ProgressionsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  </>
);

export default App;
