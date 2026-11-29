import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';

jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({children}: {children: React.ReactNode}) => children,
}));

jest.mock('@react-navigation/stack', () => {
  const ReactModule = require('react');
  const {View} = require('react-native');
  const Stack = {
    Navigator: ({children}: {children: React.ReactNode}) =>
      ReactModule.createElement(View, null, children),
    Screen: () => null,
  };
  return {createStackNavigator: () => Stack};
});

import App from '../App';

it('renders the rebuilt app', () => {
  renderer.create(<App />);
});
