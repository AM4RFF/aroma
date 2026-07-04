import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';

/**
 * Handles two scroll scenarios:
 * 1. Cross-page navigation with a hash  → wait for render, then scroll to section
 * 2. Same-page hash link click           → listen to native hashchange event
 *
 * Note: useLocation from wouter returns only the pathname, so we read
 * window.location.hash directly and also listen to the native hashchange event.
 */
export function ScrollToHash() {
  const [location] = useLocation(); // pathname only
  const lastPath = useRef<string>('');

  // Utility: find element and scroll into view
  const scrollToHash = (hash: string) => {
    if (!hash) return;
    const id = setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150); // give React time to paint
    return id;
  };

  // Route changed (different pathname) → scroll to hash or top
  useEffect(() => {
    const hash = window.location.hash;
    let timer: ReturnType<typeof setTimeout> | undefined;

    if (location !== lastPath.current) {
      lastPath.current = location;
      if (hash) {
        timer = scrollToHash(hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    return () => { if (timer !== undefined) clearTimeout(timer); };
  }, [location]);

  // Same-page hash link → the browser fires hashchange but pathname stays the same
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash) scrollToHash(hash);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return null;
}
