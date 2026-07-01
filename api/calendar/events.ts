import type { IncomingMessage, ServerResponse } from 'http';
import {
  CALENDAR_EVENTS_URL,
  COOKIE_ACCESS,
  COOKIE_EXPIRY,
  COOKIE_REFRESH,
  parseCookies,
  refreshAccessToken,
  setCookie,
} from '../_lib/google';

interface GEvent {
  id: string;
  summary?: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
}

function toHourFloat(iso: string) {
  const d = new Date(iso);
  return d.getHours() + d.getMinutes() / 60;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse & { json?: (body: unknown) => void },
) {
  const cookies = parseCookies(req);
  let accessToken = cookies[COOKIE_ACCESS];
  const refreshToken = cookies[COOKIE_REFRESH];
  const expiry = Number(cookies[COOKIE_EXPIRY] || 0);

  if (!refreshToken) {
    res.statusCode = 401;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ connected: false, error: 'not_connected' }));
    return;
  }

  try {
    if (!accessToken || Date.now() > expiry - 30_000) {
      const refreshed = await refreshAccessToken(refreshToken);
      accessToken = refreshed.access_token;
      setCookie(res, COOKIE_ACCESS, accessToken, { maxAge: refreshed.expires_in });
      setCookie(res, COOKIE_EXPIRY, String(Date.now() + refreshed.expires_in * 1000), {
        maxAge: refreshed.expires_in,
      });
    }

    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);

    const params = new URLSearchParams({
      timeMin: startOfDay.toISOString(),
      timeMax: endOfDay.toISOString(),
      singleEvents: 'true',
      orderBy: 'startTime',
    });

    const gRes = await fetch(`${CALENDAR_EVENTS_URL}?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!gRes.ok) throw new Error(`Calendar API error: ${gRes.status} ${await gRes.text()}`);
    const data: { items: GEvent[] } = await gRes.json();

    const events = data.items
      .filter((e) => e.start.dateTime && e.end.dateTime)
      .map((e) => ({
        id: `g-${e.id}`,
        title: e.summary || '(Ohne Titel)',
        type: 'meeting' as const,
        synced: true,
        start: toHourFloat(e.start.dateTime!),
        dur: toHourFloat(e.end.dateTime!) - toHourFloat(e.start.dateTime!),
      }));

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ connected: true, events }));
  } catch (err) {
    console.error('Failed to fetch calendar events', err);
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ connected: true, error: 'fetch_failed' }));
  }
}
