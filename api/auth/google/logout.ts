import type { IncomingMessage, ServerResponse } from 'http';
import { COOKIE_ACCESS, COOKIE_EXPIRY, COOKIE_REFRESH, clearCookie } from '../../_lib/google';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  clearCookie(res, COOKIE_ACCESS);
  clearCookie(res, COOKIE_REFRESH);
  clearCookie(res, COOKIE_EXPIRY);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ connected: false }));
}
