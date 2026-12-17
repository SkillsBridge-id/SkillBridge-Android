import { useFonts } from 'expo-font';
import { router, Stack, usePathname } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View, Button } from 'react-native';
import { AuthProvider, useAuth } from '../auth/AuthContext';
import { isMockMode } from '../mock/config';
import { MockAuthProvider } from '../mock/MockAuthProvider';

/**
 * Prototype mode swaps in a filler-backed session so every protected screen
 * renders without Supabase. Both providers publish the same AuthContext shape.
 */
const AppAuthProvider = isMockMode ? MockAuthProvider : AuthProvider;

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
    <AppAuthProvider>
      <AuthenticatedNavigator />
    </AppAuthProvider>
  );
}

const GUEST_ROUTES = new Set(['/', '/sign-in', '/register']);

function AuthenticatedNavigator() {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();
  const onGuestRoute = GUEST_ROUTES.has(pathname);

  // All screens stay registered and auth only decides where we land. Toggling
  // Stack.Protected changes the route set after mount, which surfaces a
  // "ROUTE_NAMES_CHANGED ... was not handled by any navigator" warning.
  useEffect(() => {
    if (isLoading) return;
    if (isAuthenticated && onGuestRoute) {
      router.replace('/home');
    } else if (!isAuthenticated && !onGuestRoute) {
      router.replace('/sign-in');
    }
  }, [isAuthenticated, isLoading, onGuestRoute]);

  const waiting = isLoading || (isAuthenticated ? onGuestRoute : !onGuestRoute);

  return (
    <View style={styles.flex}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="sign-in" />
        <Stack.Screen name="register" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="history" />
        <Stack.Screen name="journey" />
        <Stack.Screen name="mission/[id]" />
        <Stack.Screen name="progress" />
        <Stack.Screen name="quiz" />
        <Stack.Screen name="rewards" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="submission/[id]" />
      </Stack>
      {waiting ? (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator color="#15AD76" accessibilityLabel="Loading your session" />
        </View>
      ) : null}
    </View>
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
  flex: { flex: 1 },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    backgroundColor: '#F7F8F4',
    justifyContent: 'center',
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
