import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SignUpScreen from '../screens/SignUpScreen';
import SearchMapScreen from '../screens/SearchMapScreen';
import DogWalkerProfileScreen from '../screens/DogWalkerProfileScreen';

export type RootTabParamList = {
  SignUp: undefined;
  SearchMap: undefined;
  DogWalkerProfile: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="SignUp" component={SignUpScreen} options={{ title: 'Sign Up' }} />
        <Tab.Screen name="SearchMap" component={SearchMapScreen} options={{ title: 'Search' }} />
        <Tab.Screen
          name="DogWalkerProfile"
          component={DogWalkerProfileScreen}
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
