import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'skillbridge.pendingSignupEmail';

/**
 * The password for a pending signup only lives in memory, but the email is
 * remembered so a confirmation link can prefill the login form even after the
 * app reloads.
 * @param {string} email
 */
export async function savePendingEmail(email) {
  try {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, email);
      return;
    }
    await SecureStore.setItemAsync(KEY, email);
  } catch {
    // Prefilling is a convenience; failing to persist it must not break signup.
  }
}

export async function readPendingEmail() {
  try {
    if (Platform.OS === 'web') {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    }
    return await SecureStore.getItemAsync(KEY);
  } catch {
    return null;
  }
}

export async function clearPendingEmail() {
  try {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(KEY);
      return;
    }
    await SecureStore.deleteItemAsync(KEY);
  } catch {
    // Nothing to do: a stale email is harmless.
  }
}
