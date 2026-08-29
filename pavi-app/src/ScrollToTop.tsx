import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Browsers restore the last scroll position on reload/back-forward by default
 * (history.scrollRestoration = "auto"), which makes a reloaded page open
 * mid-scroll instead of at the top. We manage scroll ourselves: jump to top
 * on every route change (ignoring in-page hash links, which should keep the
 * browser's native anchor-scroll behavior).
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
