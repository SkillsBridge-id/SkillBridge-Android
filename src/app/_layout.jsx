import { useFonts } from 'expo-font';
import { router, Stack, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View, Button } from 'react-native';
import { AuthProvider, useAuth } from '../auth/AuthContext';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    InterBold: require('../../assets/fonts/Inter-Bold.ttf'),
    MarlinSoftBasic: require('../../assets/fonts/FontMesa - MarlinSoftBasic-Regular.otf'),
    MarlinSoftBasicBlack: require('../../assets/fonts/FontMesa - MarlinSoftBasic-Black.otf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <AuthProvider>
      <AuthenticatedNavigator />
    </AuthProvider>
  );
}

function AuthenticatedNavigator() {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();

  // A confirmation deep link lands on a guest route that disappears once the
  // session exists, so move to the signed-in home instead of "Page not found".
  useEffect(() => {
    if (isLoading || !isAuthenticated) return;
    if (pathname === '/' || pathname === '/sign-in' || pathname === '/register') {
      router.replace('/home');
    }
  }, [isAuthenticated, isLoading, pathname]);

  if (isLoading) {
    return (
      <View style={styles.content}>
        <ActivityIndicator color="#15AD76" accessibilityLabel="Loading your session" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="index" />
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="register" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="history" />
        <Stack.Screen name="journey" />
        <Stack.Screen name="mission/[id]" />
        <Stack.Screen name="progress" />
        <Stack.Screen name="quiz" />
        <Stack.Screen name="rewards" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="submission/[id]" />
      </Stack.Protected>
    </Stack>
  );
}

/**
 * @param {{ error?: Error, retry: () => void }} props
 */
export function ErrorBoundary({ error, retry }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>{error?.message ?? 'Please try again.'}</Text>
        <Button title="Try again" onPress={retry} color="#15AD76" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F7F8F4',
    flex: 1,
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#11474F',
    fontFamily: 'MarlinSoftBasicBlack',
    fontSize: 28,
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    color: '#11474F',
    fontFamily: 'MarlinSoftBasic',
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
});
