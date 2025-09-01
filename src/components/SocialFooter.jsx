import React from "react";

export default function SocialFooter() {
  return (
    <>
      <div className="social-bar" role="contentinfo" aria-label="Social links">
        {/* LinkedIn */}
        <a
          className="social-btn social-btn--ln"
          href="https://www.linkedin.com/in/gabriel-martins-cruz"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg viewBox="0 0 448 512" aria-hidden="true">
            <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8A53.8 53.8 0 0 1 107.6 53.8c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448H158V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"/>
          </svg>
        </a>

        {/* GitHub */}
        <a
          className="social-btn social-btn--gh"
          href="https://github.com/gabriel131xd"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .5C5.73.5.98 5.25.98 11.52c0 4.85 3.14 8.96 7.49 10.41.55.1.75-.24.75-.53 0-.26-.01-.94-.01-1.85-3.05.66-3.69-1.47-3.69-1.47-.5-1.27-1.22-1.6-1.22-1.6-1-.68.08-.66.08-.66 1.11.08 1.7 1.14 1.7 1.14.98 1.68 2.57 1.19 3.19.9.1-.71.39-1.19.71-1.46-2.44-.28-5-1.22-5-5.41 0-1.19.43-2.16 1.13-2.92-.11-.27-.49-1.37.11-2.85 0 0 .92-.29 3.01 1.11a10.52 10.52 0 0 1 5.48 0c2.08-1.4 3-1.11 3-1.11.6 1.48.22 2.58.11 2.85.7.76 1.13 1.73 1.13 2.92 0 4.2-2.56 5.12-5.01 5.39.4.35.76 1.05.76 2.11 0 1.52-.01 2.75-.01 3.12 0 .29.2.64.76.53a10.54 10.54 0 0 0 7.49-10.41C23.02 5.25 18.27.5 12 .5z"/>
          </svg>
        </a>
      </div>

      <footer className="brand">Created by Gabriel</footer>
    </>
  );
}
