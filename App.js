import React, { useState, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged, signOut } from 'firebase/auth';

import { auth } from './src/config/firebase';
import LoginScreen from './src/screens/LoginScreen';
import MyBooksScreen from './src/screens/MyBooksScreen';
import AddBookScreen from './src/screens/AddBookScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="MyBooks">
              {props => (
                <MyBooksScreen
                  {...props}
                  user={user}
                  onSignOut={() => signOut(auth)}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="AddBook">
              {props => (
                <AddBookScreen {...props} user={user} />
              )}
            </Stack.Screen>
          </>
        ) : (
          <Stack.Screen name="Login">
            {props => (
              <LoginScreen {...props} onLoginSuccess={setUser} />
            )}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}