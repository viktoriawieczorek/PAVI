import type { IncomingMessage, ServerResponse } from 'http';
import {
  COOKIE_ACCESS,
  COOKIE_EXPIRY,
  COOKIE_REFRESH,
  COOKIE_STATE,
  clearCookie,
  exchangeCodeForTokens,
  parseCookies,
  redirectUri,
  setCookie,
} from '../../_lib/google';

function redirectTo(res: ServerResponse, path: string) {
  res.statusCode = 302;
  res.setHeader('Location', path);
  res.end();
}

export default async function handler(
  req: IncomingMessage & { url: string },
  res: ServerResponse,
) {
  const url = new URL(req.url, 'http://localhost');
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const error = url.searchParams.get('error');

  const cookies = parseCookies(req);
  clearCookie(res, COOKIE_STATE);

  if (error) return redirectTo(res, `/connect?error=${encodeURIComponent(error)}`);
  if (!code || !state || state !== cookies[COOKIE_STATE]) {
    return redirectTo(res, '/connect?error=invalid_state');
  }

  try {
    const tokens = await exchangeCodeForTokens(code, redirectUri(req));
    setCookie(res, COOKIE_ACCESS, tokens.access_token, { maxAge: tokens.expires_in });
    setCookie(res, COOKIE_EXPIRY, String(Date.now() + tokens.expires_in * 1000), {
      maxAge: tokens.expires_in,
    });
    if (tokens.refresh_token) {
      setCookie(res, COOKIE_REFRESH, tokens.refresh_token, { maxAge: 60 * 60 * 24 * 180 });
    }
    return redirectTo(res, '/agent?connected=1');
  } catch (err) {
    console.error('Google OAuth callback failed', err);
    return redirectTo(res, '/connect?error=token_exchange_failed');
  }
}
