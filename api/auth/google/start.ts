import type { IncomingMessage, ServerResponse } from 'http';
import crypto from 'crypto';
import { GOOGLE_AUTH_URL, COOKIE_STATE, SCOPE, getEnv, redirectUri, setCookie } from '../../_lib/google';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const state = crypto.randomBytes(16).toString('hex');
  setCookie(res, COOKIE_STATE, state, { maxAge: 600 });

  const params = new URLSearchParams({
    client_id: getEnv('GOOGLE_CLIENT_ID'),
    redirect_uri: redirectUri(req),
    response_type: 'code',
    scope: SCOPE,
    access_type: 'offline',
    prompt: 'consent',
    state,
  });

  res.statusCode = 302;
  res.setHeader('Location', `${GOOGLE_AUTH_URL}?${params.toString()}`);
  res.end();
}
