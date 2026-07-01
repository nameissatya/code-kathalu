import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

function LogoMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="ftBookGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00b4d8" />
          <stop offset="50%" stopColor="#4361ee" />
          <stop offset="100%" stopColor="#9d00ff" />
        </linearGradient>
        <linearGradient id="ftBookShade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="ftBulbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#c026d3" />
        </linearGradient>
      </defs>
      <path d="M100 145 L28 108 L28 72 L100 95 L172 72 L172 108 Z" fill="url(#ftBookShade)" opacity="0.4" />
      <path d="M100 140 L30 105 L30 68 L100 92 Z" fill="url(#ftBookGrad)" opacity="0.92" />
      <path d="M100 140 L170 105 L170 68 L100 92 Z" fill="url(#ftBookGrad)" opacity="0.82" />
      <path d="M100 92 L100 140" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      <path d="M30 105 Q100 128 170 105" stroke="url(#ftBookShade)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <text x="57" y="106" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="28" fill="white" opacity="0.95">&lt;</text>
      <text x="143" y="106" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize="28" fill="white" opacity="0.95">&gt;</text>
      <circle cx="100" cy="53" r="15" fill="url(#ftBulbGrad)" />
      <rect x="95" y="67" width="10" height="3.5" rx="1.5" fill="url(#ftBulbGrad)" opacity="0.85" />
      <rect x="97" y="70" width="6" height="3" rx="1.5" fill="url(#ftBulbGrad)" opacity="0.7" />
      <line x1="100" y1="73" x2="100" y2="93" stroke="url(#ftBulbGrad)" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="31" x2="100" y2="25" stroke="#c026d3" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <line x1="82" y1="36" x2="78" y2="30" stroke="#9d00ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1="118" y1="36" x2="122" y2="30" stroke="#c026d3" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <LogoMark className="h-10 w-10 shrink-0" />
              <div className="leading-none">
                <div
                  className="font-bold text-base"
                  style={{
                    background: 'linear-gradient(90deg, #1d4ed8, #7c3aed)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Code Kathalu
                </div>
                <div className="text-[10px] text-text-muted"></div>
              </div>
            </Link>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs">
              Learn programming through Telugu stories. Concepts made simple with analogies and live interactive demos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold text-text-main uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', to: '/' },
                { label: 'Episodes', to: '/episodes' },
                { label: 'About', to: '/about' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-text-muted hover:text-primary transition-colors font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Topics */}
          <div>
            <h3 className="text-xs font-bold text-text-main uppercase tracking-wider mb-4">
              Top Topics
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Virtual DOM (HTML vs React)', to: '/episode/html-vs-react' },
                { label: 'React State', to: '/episode/variables-vs-state' },
                { label: 'Props Flow', to: '/episode/props-vs-state' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-text-muted hover:text-primary transition-colors font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Code Kathalu. All rights reserved.
          </p>
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for Telugu Developers.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
