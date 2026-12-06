/**
 * Supabase's auth gateway returns bare-text 5xx responses (for example
 * "upstream request timeout" when its SMTP provider hangs), which surface as
 * "Gateway Timeout" and mean nothing to a learner. Map those to a retry hint
 * while keeping actionable messages such as "email rate limit exceeded".
 *
 * @param {unknown} error
 */
export function describeAuthError(error) {
  const status =
    typeof error === 'object' && error !== null && 'status' in error ? Number(error.status) : 0;
  const message = error instanceof Error ? error.message : typeof error === 'string' ? error : '';

  const unavailable =
    status >= 500 ||
    /upstream request timeout|gateway timeout|network request failed|fetch failed|http 5\d\d/i.test(
      message,
    );

  if (unavailable) {
    return 'The sign-in service is unavailable right now. Please try again in a moment.';
  }

  return message || 'Something went wrong. Please try again.';
}
