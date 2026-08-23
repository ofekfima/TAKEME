import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import SignUpScreen from '../screens/SignUpScreen';
import SearchMapScreen from '../screens/SearchMapScreen';
import UserProfileScreen from '../screens/UserProfileScreen';
import DogWalkerProfileScreen from '../screens/DogWalkerProfileScreen';
import BookingScreen from '../screens/BookingScreen';
import ChatScreen from '../screens/ChatScreen';
import LiveTrackingScreen from '../screens/LiveTrackingScreen';
import { colors } from '../theme/colors';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  SignUp: 'person-add-outline',
  Search: 'search-outline',
  MyProfile: 'person-circle-outline',
};

function MainTabs() {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontFamily: 'DMSans_600SemiBold', fontSize: 11 },
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen
        name="SignUp"
        component={SignUpScreen}
        options={{ title: t('nav.tabSignUp'), tabBarStyle: { display: 'none' } }}
      />
      <Tab.Screen name="Search" component={SearchMapScreen} options={{ title: t('nav.tabSearch') }} />
      <Tab.Screen
        name="MyProfile"
        component={UserProfileScreen}
        options={{ title: t('nav.tabProfile') }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="WalkerProfile" component={DogWalkerProfileScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen name="LiveTracking" component={LiveTrackingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
