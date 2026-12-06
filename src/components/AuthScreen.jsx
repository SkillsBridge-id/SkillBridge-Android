import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../auth/AuthContext';
import { readConfirmation } from '../auth/pendingSignup';
import { SproutLogo } from './WelcomeIllustration';

/** @param {{ register?: boolean }} props */
export default function AuthScreen({ register = false }) {
  const { authError, clearAuthError, completeEmailConfirmation, isConfigured, signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorText, setErrorText] = useState('');
  const params = useLocalSearchParams();
  const { access_token: accessToken, code, confirmed, refresh_token: refreshToken } = params;
  const callbackUrl = Linking.useURL();
  const handledConfirmation = useRef(false);

  // Synchronize the form with an external deep-link event, including cold starts.
  // Expo Go does not expose the launch URL, so the router params are also read.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (register || handledConfirmation.current) return;
    const source = {
      url: callbackUrl,
      params: { access_token: accessToken, code, confirmed, refresh_token: refreshToken },
    };
    if (!readConfirmation(source).isConfirmation) return;
    handledConfirmation.current = true;
    setSubmitting(true);
    setFeedback('Confirming your email…');
    completeEmailConfirmation(source)
      .then((result) => {
        if (result.status === 'signed-in') {
          // The root navigator opens the app once the session is available.
          return;
        }
        setSubmitting(false);
        if (result.status === 'invalid') {
          setFeedback('');
          setErrorText(
            'This confirmation link is invalid or expired. Please try signing in or request a new confirmation email.',
          );
          return;
        }
        if (result.email) setEmail(result.email);
        setFeedback('Your email is confirmed. Enter your password to finish signing in.');
      })
      .catch(() => {
        setSubmitting(false);
        setFeedback('');
        setErrorText('We could not confirm your email. Please try signing in.');
      });
  }, [accessToken, callbackUrl, code, completeEmailConfirmation, confirmed, refreshToken, register]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleSubmit = async () => {
    if (submitting || !isConfigured) return;
    setErrorText('');
    clearAuthError();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail) || !password) {
      setErrorText('Enter a valid email address and password.');
      return;
    }
    if (register && password.length < 8) {
      setErrorText('Choose a password with at least 8 characters.');
      return;
    }
    if (register && password !== confirmation) {
      setErrorText('Your passwords do not match.');
      return;
    }
    setSubmitting(true);
    setFeedback('');
    try {
      if (register) {
        const result = await signUp(trimmedEmail, password);
        if (result.needsEmailConfirmation) {
          setFeedback('Check your email to confirm your account. The link will reopen SkillBridge and sign you in.');
          setPassword('');
          setConfirmation('');
        }
      } else {
        await signIn(trimmedEmail, password);
      }
      // The root navigator opens the app only after a session is available.
    } catch (error) {
      setErrorText(error instanceof Error ? error.message : 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView behavior="padding" style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        >
          <View style={styles.brand}>
            <SproutLogo />
            <Text style={styles.brandTitle}>SkillBridge</Text>
            <Text style={styles.heading}>{register ? 'Create your account' : 'Welcome back'}</Text>
            <Text style={styles.description}>{register ? 'Start your learning journey today.' : 'Log in to continue your learning journey.'}</Text>
          </View>
          {!isConfigured ? (
            <View style={styles.noticeCard}>
              <Text style={styles.noticeText}>Sign-in is temporarily unavailable. Please try again later.</Text>
            </View>
          ) : null}
          <View style={styles.formCard}>
            {authError || errorText ? (
              <View style={styles.errorBox} accessibilityLiveRegion="polite">
                <Ionicons color="#C0392B" name="alert-circle-outline" size={18} />
                <Text style={styles.errorText}>{errorText || authError}</Text>
              </View>
            ) : null}
            {feedback ? (
              <View style={styles.successBox} accessibilityLiveRegion="polite">
                <Text style={styles.successText}>{feedback}</Text>
              </View>
            ) : null}
            <Text style={styles.label}>Email</Text>
            <TextInput accessibilityLabel="Email" autoCapitalize="none" autoCorrect={false} autoComplete="email" keyboardType="email-address" editable={!submitting} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor="#91A09F" style={styles.input} value={email} />
            <Text style={styles.label}>Password</Text>
            <TextInput accessibilityLabel="Password" autoCapitalize="none" autoCorrect={false} autoComplete={register ? 'new-password' : 'current-password'} editable={!submitting} onChangeText={setPassword} placeholder={register ? 'At least 8 characters' : 'Enter your password'} placeholderTextColor="#91A09F" secureTextEntry style={styles.input} value={password} />
            {register ? (
              <>
                <Text style={styles.label}>Confirm password</Text>
                <TextInput accessibilityLabel="Confirm password" autoCapitalize="none" autoCorrect={false} autoComplete="new-password" editable={!submitting} onChangeText={setConfirmation} placeholder="Enter your password again" placeholderTextColor="#91A09F" secureTextEntry style={styles.input} value={confirmation} />
              </>
            ) : null}
            <Pressable accessibilityRole="button" accessibilityLabel={register ? 'Create account' : 'Log in'} accessibilityState={{ disabled: submitting || !isConfigured, busy: submitting }} disabled={submitting || !isConfigured} onPress={handleSubmit} style={[styles.primaryButton, (submitting || !isConfigured) && styles.buttonDisabled]}>
              {submitting ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.primaryLabel}>{register ? 'Create Account' : 'Log In'}</Text>}
            </Pressable>
            <Pressable accessibilityRole="link" disabled={submitting} onPress={() => { clearAuthError(); router.replace(register ? '/sign-in' : '/register'); }} style={styles.switchButton}>
              <Text style={styles.switchText}>{register ? 'Already have an account? Log in' : 'New to SkillBridge? Create an account'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#F7FAF8', flex: 1 },
  flex: { flex: 1 },
  content: { padding: 20, paddingBottom: 32, flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 480, alignSelf: 'center' },
  brand: { alignItems: 'center' },
  brandTitle: { fontFamily: 'InterBold', fontSize: 34, color: '#11474F', letterSpacing: -1 },
  heading: { fontSize: 24, fontWeight: '700', color: '#173038', marginTop: 24 },
  description: { color: '#5F7177', textAlign: 'center', marginTop: 8 },
  noticeCard: {
    backgroundColor: '#FFF7E8',
    borderColor: '#F3DFB8',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    padding: 14,
  },
  noticeBody: { flex: 1 },
  noticeTitle: { color: '#7D4E07', fontSize: 13, fontWeight: '800' },
  noticeText: { color: '#7D5C2B', fontSize: 12, lineHeight: 17, marginTop: 4 },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EEEC',
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 22,
    padding: 18,
  },
  signedInCard: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EEEC',
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 22,
    padding: 20,
  },
  signedInTitle: { color: '#173038', fontSize: 18, fontWeight: '800' },
  signedInEmail: { color: '#5F7177', fontSize: 14, marginTop: 4 },
  signedInActions: { gap: 10, marginTop: 18 },
  label: { color: '#263A41', fontSize: 13, fontWeight: '700', marginBottom: 6, marginTop: 12 },
  input: {
    backgroundColor: '#F7FAF8',
    borderColor: '#DCE7E4',
    borderRadius: 14,
    borderWidth: 1,
    color: '#173038',
    fontSize: 15,
    height: 48,
    paddingHorizontal: 14,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: '#16B276',
    borderRadius: 16,
    height: 48,
    justifyContent: 'center',
    marginTop: 18,
  },
  buttonDisabled: { opacity: 0.5 },
  primaryLabel: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#EFF5F3',
    borderRadius: 16,
    height: 46,
    justifyContent: 'center',
  },
  secondaryLabel: { color: '#173038', fontSize: 14, fontWeight: '700' },
  switchButton: { alignItems: 'center', marginTop: 16, paddingVertical: 6 },
  switchText: { color: '#16A873', fontSize: 13, fontWeight: '700' },
  errorBox: {
    alignItems: 'center',
    backgroundColor: '#FDEDEC',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    padding: 10,
  },
  errorText: { color: '#922B21', flex: 1, fontSize: 12, lineHeight: 17 },
  successBox: {
    alignItems: 'center',
    backgroundColor: '#E7F7F0',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 8,
    padding: 10,
  },
  successText: { color: '#138E62', flex: 1, fontSize: 12, lineHeight: 17 },
  browseLink: { alignItems: 'center', marginTop: 22 },
  browseText: { color: '#5F7177', fontSize: 13, fontWeight: '600' },
});
