import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

/* ──────────────────────────────────────────────
   Logo: Book + Bulb icon SVG (inline, matches
   the user's Code Kathalu brand image)
────────────────────────────────────────────── */
function LogoIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="navBookGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00b4d8" />
          <stop offset="50%" stopColor="#4361ee" />
          <stop offset="100%" stopColor="#9d00ff" />
        </linearGradient>
        <linearGradient id="navBookShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="navBulbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>
      </defs>

      {/* Book shadow layer */}
      <path d="M100 145 L28 108 L28 72 L100 95 L172 72 L172 108 Z" fill="url(#navBookShade)" opacity="0.4" />

      {/* Left page */}
      <path d="M100 140 L30 105 L30 68 L100 92 Z" fill="url(#navBookGrad)" opacity="0.92" />
      {/* Right page */}
      <path d="M100 140 L170 105 L170 68 L100 92 Z" fill="url(#navBookGrad)" opacity="0.82" />

      {/* Spine line */}
      <path d="M100 92 L100 140" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

      {/* Bottom book arc */}
      <path d="M30 105 Q100 128 170 105" stroke="url(#navBookShade)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 108 Q100 132 170 108" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.4" />

      {/* Code brackets */}
      <text x="57" y="106" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="28" fill="white" opacity="0.95">{'<'}</text>
      <text x="143" y="106" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="28" fill="white" opacity="0.95">{'>'}</text>

      {/* Lightbulb body */}
      <circle cx="100" cy="53" r="18" fill="url(#navBulbGrad)" opacity="0.15" />
      <circle cx="100" cy="53" r="15" fill="url(#navBulbGrad)" />
      <ellipse cx="94" cy="47" rx="4.5" ry="6" fill="white" opacity="0.22" transform="rotate(-15 94 47)" />

      {/* Bulb base */}
      <rect x="95" y="67" width="10" height="3.5" rx="1.5" fill="url(#navBulbGrad)" opacity="0.85" />
      <rect x="97" y="70" width="6" height="3" rx="1.5" fill="url(#navBulbGrad)" opacity="0.7" />

      {/* Filament */}
      <path d="M96 61 Q98 57 100 59 Q102 62 104 57" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.85" />

      {/* Stem to book */}
      <line x1="100" y1="73" x2="100" y2="93" stroke="url(#navBulbGrad)" strokeWidth="3" strokeLinecap="round" />

      {/* Rays */}
      <line x1="100" y1="31" x2="100" y2="25" stroke="#c026d3" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <line x1="82" y1="36" x2="78" y2="30" stroke="#9d00ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="118" y1="36" x2="122" y2="30" stroke="#c026d3" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="74" y1="48" x2="67" y2="46" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <line x1="126" y1="48" x2="133" y2="46" stroke="#c026d3" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Text wordmark with gradient matching logo
────────────────────────────────────────────── */
function LogoText() {
  return (
    <svg
      viewBox="0 0 200 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 w-auto"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="navTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y="26"
        fontFamily="'Inter', system-ui, sans-serif"
        fontWeight="800"
        fontSize="22"
        fill="url(#navTextGrad)"
        letterSpacing="-0.5"
      >
        Code Kathalu
      </text>
    </svg>
  );
}

/* ──────────────────────────────────────────────
   Navbar Component
────────────────────────────────────────────── */
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Episodes', path: '/episodes' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav
      className="sticky top-0 z-50 border-b border-border bg-card"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">

          {/* ── Logo ── */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            aria-label="Code Kathalu home"
          >
            <LogoIcon className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <LogoText />
          </Link>

          {/* ── Desktop Nav ── */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-150 ${isActive
                    ? 'text-primary'
                    : 'text-text-muted hover:text-text-main'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/episodes"
              id="navbar-start-learning"
              className="ml-2 rounded-md px-4 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #4361ee, #9d00ff)',
              }}
            >
              Start Learning
            </Link>
          </div>

          {/* ── Mobile menu button ── */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-text-muted hover:text-text-main hover:bg-card-hover transition-colors focus:outline-none"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 pt-3 pb-4 space-y-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
                  ? 'bg-card-hover text-primary'
                  : 'text-text-muted hover:bg-card-hover hover:text-text-main'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <div className="pt-3">
            <Link
              to="/episodes"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center rounded-md py-2 text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #4361ee, #9d00ff)' }}
            >
              Start Learning
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
