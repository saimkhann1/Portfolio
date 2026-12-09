import React, { useState } from 'react';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

const GitHubIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const SunIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon = () => (
  <svg
    className="w-4 h-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const Navbar = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 bg-canvas border-b border-hairline transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Name + Live Availability Pill */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-ink hover:text-accent transition-colors duration-150 whitespace-nowrap"
          >
            Saim Khan
          </a>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-hairline text-[11px] font-mono text-slate whitespace-nowrap transition-colors duration-150">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            Available for Full-Time / Remote
          </span>
        </div>

        {/* Right: Navigation Links, Theme Toggle, GitHub & LinkedIn Icons */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="editorial-link text-sm font-medium text-slate hover:text-ink transition-colors duration-150"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-hairline" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to Warm Editorial Light Mode' : 'Switch to Matte Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-md text-slate hover:text-ink bg-surface border border-hairline hover:border-hairline-hover active:scale-95 transition-all duration-150 cursor-pointer"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <a
              href="https://github.com/saimkhann1"
              target="_blank"
              rel="noreferrer"
              aria-label="Saim Khan on GitHub"
              className="p-2 rounded-md text-slate hover:text-ink bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/saim-khan-1ab2c3"
              target="_blank"
              rel="noreferrer"
              aria-label="Saim Khan on LinkedIn"
              className="p-2 rounded-md text-slate hover:text-ink bg-surface border border-hairline hover:border-hairline-hover transition-colors duration-150"
            >
              <LinkedInIcon />
            </a>
          </div>
        </nav>

        {/* Mobile Actions: Theme Toggle + Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Warm Editorial Light Mode' : 'Switch to Matte Dark Mode'}
            className="p-2 rounded-md border border-hairline bg-surface text-slate hover:text-ink hover:border-hairline-hover active:scale-95 transition-all duration-150 cursor-pointer"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-md border border-hairline bg-surface text-ink hover:border-hairline-hover transition-colors cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            >
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-hairline px-5 py-4 space-y-3 transition-colors duration-150">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-nested border border-hairline text-[11px] font-mono text-slate">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            Available for Full-Time / Remote
          </div>

          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-ink border-b border-hairline last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-2 flex items-center gap-2">
            <a
              href="https://github.com/saimkhann1"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-nested border border-hairline text-xs font-medium text-slate hover:text-ink"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/saim-khan-1ab2c3"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-nested border border-hairline text-xs font-medium text-slate hover:text-ink"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
