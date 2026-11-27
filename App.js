// 📁 FILE: App.js

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import LoginScreen   from './src/screens/LoginScreen';
import SignupScreen  from './src/screens/SignupScreen';
import BookingScreen from './src/screens/BookingScreen';
import StatusScreen  from './src/screens/StatusScreen';
import RatingScreen  from './src/screens/RatingScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTintColor: '#0F6E56',
          headerTitleStyle: { fontWeight: '600' },
        }}
      >
        <Stack.Screen name="Login"   component={LoginScreen}   options={{ headerShown: false }} />
        <Stack.Screen name="Signup"  component={SignupScreen}  options={{ headerShown: false }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Book Cleaning' }} />
        <Stack.Screen name="Status"  component={StatusScreen}  options={{ title: 'My Bookings' }} />
        <Stack.Screen name="Rating"  component={RatingScreen}  options={{ title: 'Rate Service' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}