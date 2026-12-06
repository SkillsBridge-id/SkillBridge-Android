// Passwords stay in process memory only, never in URLs or persistent storage.
export function createPendingSignupCache() {
  let credentials = /** @type {{ email: string, password: string, expiresAt: number } | null} */ (null);
  let timer = /** @type {ReturnType<typeof setTimeout> | undefined} */ (undefined);

  const clear = () => {
    credentials = null;
    clearTimeout(timer);
    timer = undefined;
  };

  return {
    clear,
    /** @param {string} email @param {string} password */
    save(email, password) {
      clear();
      credentials = { email, password, expiresAt: Date.now() + 15 * 60 * 1000 };
      timer = setTimeout(clear, 15 * 60 * 1000);
    },
    take() {
      const saved = credentials;
      clear();
      return saved && saved.expiresAt > Date.now() ? saved : null;
    },
  };
}

export const pendingSignup = createPendingSignupCache();

/** @param {string | null} url */
export function hasConfirmationError(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    const fragment = new URLSearchParams(parsed.hash.slice(1));
    return ['error', 'error_code', 'error_description'].some(
      (key) => parsed.searchParams.has(key) || fragment.has(key),
    );
  } catch {
    return true;
  }
}
