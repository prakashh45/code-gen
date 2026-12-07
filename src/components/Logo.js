import React from 'react';
import { Link } from 'react-router-dom';

// Loads src/assets/logo.png when present. require.context does not fail the
// build if the file is missing, so a text wordmark is shown as a fallback.
const assetContext = require.context('../assets', false, /^\.\/logo\.png$/);
const logoSrc = assetContext.keys().length
  ? assetContext(assetContext.keys()[0])
  : null;

function Logo({ variant = 'default', onClick }) {
  return (
    <Link
      to="/"
      className={`logo logo--${variant}`}
      aria-label="CodeGen Technologies home"
      onClick={onClick}
    >
      {logoSrc ? (
        <img src={logoSrc} alt="CodeGen Technologies" className="logo__img" />
      ) : (
        <span className="logo__text">
          <span className="logo__mark">&lt;/&gt;</span>
          <span className="logo__words">
            <span className="logo__name">CodeGen</span>
            <span className="logo__sub">Technologies</span>
          </span>
        </span>
      )}
    </Link>
  );
}

export default Logo;
