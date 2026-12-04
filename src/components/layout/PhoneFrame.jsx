import React from 'react';

/**
 * Responsive shell container:
 * - On phones (< 768px) and tablets (768-1024px): full-bleed #app-shell
 * - On desktop (>= 1025px with hover & fine pointer): centered 390x844 phone bezel frame
 *   displaying the exact same #app-shell inside, scaled via CSS --frame-scale.
 */
export default function PhoneFrame({ children }) {
  return (
    <div className="phone-bezel-wrapper">
      <div className="phone-bezel">
        <div className="phone-screen-viewport">
          <div className="phone-notch" aria-hidden="true" />
          <div id="app-shell">{children}</div>
          <div className="phone-home-indicator" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
