import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';

// Resets scroll position on route change and re-scans the new page for AOS elements.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const timer = setTimeout(() => AOS.refreshHard(), 350);
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default ScrollToTop;
