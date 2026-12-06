import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import WelcomeIllustration, { SproutLogo } from '../components/WelcomeIllustration';

const colors = {
  background: '#F7F8F4',
  ink: '#11474F',
  muted: '#11474F',
  green: '#15AD76',
  greenPressed: '#0F8E60',
};

export default function LandingScreen() {
  const handleGetStarted = () => {
    router.replace('/home');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <SproutLogo />
          <Text style={styles.title}>SkillBridge</Text>
          <Text style={styles.subtitle}>Learn. Practice. Build. Transcend.</Text>
        </View>

        <View style={styles.illustration} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <WelcomeIllustration />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Get Started"
          onPress={handleGetStarted}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <View style={styles.buttonContent}>
            <Text style={styles.buttonLabel}>Get Started</Text>
            <View style={styles.buttonArrow}>
              <View style={styles.arrowLine} />
              <View style={styles.arrowHead} />
            </View>
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 36,
    paddingBottom: 24,
  },
  hero: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  illustration: {
    width: '100%',
    maxWidth: 460,
    aspectRatio: 360 / 310,
  },
  title: {
    color: colors.ink,
    fontFamily: 'MarlinSoftBasicBlack',
    fontSize: 46,
    letterSpacing: -0.6,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.muted,
    fontFamily: 'MarlinSoftBasic',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.2,
    textAlign: 'center',
  },
  button: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.green,
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 58,
    width: '78%',
    maxWidth: 360,
  },
  buttonPressed: {
    backgroundColor: colors.greenPressed,
    transform: [{ scale: 0.985 }],
  },
  buttonContent: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontFamily: 'MarlinSoftBasic',
    fontSize: 18,
    fontWeight: '700',
  },
  buttonArrow: {
    height: 16,
    marginLeft: 10,
    position: 'relative',
    width: 20,
  },
  arrowLine: {
    backgroundColor: '#FFFFFF',
    height: 2,
    left: 0,
    position: 'absolute',
    right: 1,
    top: 7,
  },
  arrowHead: {
    borderColor: '#FFFFFF',
    borderRightWidth: 2,
    borderTopWidth: 2,
    height: 9,
    position: 'absolute',
    right: 0,
    top: 3,
    transform: [{ rotate: '45deg' }],
    width: 9,
  },
});
