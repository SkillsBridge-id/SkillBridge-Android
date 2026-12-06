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

/**
 * Supabase sends confirmation results in both the query string and the hash
 * fragment. Read both without assuming which one the platform preserved.
 * @param {string | null} url
 */
function readUrlParams(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const params = new URLSearchParams(parsed.hash.slice(1));
    parsed.searchParams.forEach((value, key) => {
      if (!params.has(key)) params.set(key, value);
    });
    return params;
  } catch {
    return null;
  }
}

/**
 * @typedef {Record<string, string | string[] | undefined> | null} RouteParams
 *
 * @typedef {{
 *   isConfirmation: boolean,
 *   hasError: boolean,
 *   code: string | null,
 *   accessToken: string | null,
 *   refreshToken: string | null,
 * }} Confirmation
 */

/**
 * @param {URLSearchParams} params
 * @param {RouteParams} routeParams
 */
function mergeRouteParams(params, routeParams) {
  if (!routeParams) return params;
  for (const [key, value] of Object.entries(routeParams)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first != null && !params.has(key)) params.set(key, String(first));
  }
  return params;
}

/**
 * Reads a confirmation deep link from the raw URL, the router params, or both.
 * Expo Go does not expose the launch URL to `Linking.useURL`, but the router
 * still receives the query parameters, so params are the reliable source there.
 *
 * @param {{ url?: string | null, params?: RouteParams }} [source]
 * @returns {Confirmation}
 */
export function readConfirmation(source = {}) {
  const { url = null, params: routeParams = null } = source;
  const empty = { isConfirmation: false, hasError: false, code: null, accessToken: null, refreshToken: null };

  if (!url && !routeParams) return empty;
  const urlParams = readUrlParams(url);
  if (url && !urlParams) return { ...empty, hasError: true };

  const params = mergeRouteParams(urlParams ?? new URLSearchParams(), routeParams);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  const code = params.get('code');

  return {
    isConfirmation: params.get('confirmed') === '1' || Boolean(code) || Boolean(accessToken),
    hasError: ['error', 'error_code', 'error_description'].some((key) => params.has(key)),
    code: code || null,
    accessToken: accessToken || null,
    refreshToken: refreshToken || null,
  };
}
