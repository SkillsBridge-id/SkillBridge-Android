import { account, profile } from './fixtures';
import { AuthContext } from '../auth/AuthContext';
import { useCallback, useMemo, useState } from 'react';

/** @typedef {import('@supabase/supabase-js').Session} Session */
/** @typedef {import('@supabase/supabase-js').User} User */

/** @type {User} */
const mockUser = /** @type {User} */ (
  /** @type {unknown} */ ({
    app_metadata: {},
    aud: 'authenticated',
    created_at: profile.createdAt,
    email: account.email,
    id: account.id,
    user_metadata: { display_name: account.displayName },
  })
);

/** @type {Session} */
const mockSession = /** @type {Session} */ (
  /** @type {unknown} */ ({
    access_token: 'mock-access-token',
    expires_at: 4102444800,
    expires_in: 3600,
    refresh_token: 'mock-refresh-token',
    token_type: 'bearer',
    user: mockUser,
  })
);

/**
 * Prototype-only auth provider: starts signed in as the filler student so
 * protected screens render for screenshots, and lets the sign-in / sign-out
 * flows be demonstrated without Supabase.
 *
 * @param {{ children: React.ReactNode }} props
 */
export function MockAuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [authError, setAuthError] = useState(/** @type {string | null} */ (null));

  const signIn = useCallback(async () => {
    setAuthError(null);
    setIsAuthenticated(true);
  }, []);

  const signUp = useCallback(async () => {
    setAuthError(null);
    setIsAuthenticated(true);
    return { needsEmailConfirmation: false };
  }, []);

  const completeEmailConfirmation = useCallback(async () => {
    setAuthError(null);
    setIsAuthenticated(true);
    return { status: /** @type {const} */ ('signed-in') };
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    setIsAuthenticated(false);
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const value = useMemo(
    () => ({
      authError,
      clearAuthError,
      completeEmailConfirmation,
      isAuthenticated,
      isConfigured: true,
      isLoading: false,
      session: isAuthenticated ? mockSession : null,
      signIn,
      signOut,
      signUp,
      user: isAuthenticated ? mockUser : null,
    }),
    [authError, clearAuthError, completeEmailConfirmation, isAuthenticated, signIn, signOut, signUp],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
