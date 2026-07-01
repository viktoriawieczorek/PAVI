import type { IncomingMessage, ServerResponse } from 'http';
import { COOKIE_REFRESH, parseCookies } from '../../_lib/google';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const cookies = parseCookies(req);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ connected: Boolean(cookies[COOKIE_REFRESH]) }));
}
