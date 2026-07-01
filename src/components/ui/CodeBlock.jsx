import React, { useState } from 'react';
import { Clipboard, Check } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

function CodeBlock({ code, language = 'javascript', filename }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  // Custom styling for SyntaxHighlighter to match our UI theme
  const customStyle = {
    ...vscDarkPlus,
    'pre[class*="language-"]': {
      ...vscDarkPlus['pre[class*="language-"]'],
      background: '#0F172A', // card color
      margin: 0,
      borderRadius: '0 0 12px 12px',
      border: '1px solid #1E293B',
      borderTop: 'none',
      fontSize: '0.875rem',
      fontFamily: "'JetBrains Mono', monospace",
    },
  };

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border shadow-2xl">
      {/* CodeBlock Header */}
      <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 border-b border-border">
        <div className="flex items-center space-x-2">
          {/* Windows/VS Code window controls mock */}
          <div className="flex space-x-1.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-yellow-500/80"></span>
            <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
          </div>
          {filename && (
            <span className="ml-3 font-mono text-xs text-text-muted select-none">
              {filename}
            </span>
          )}
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-text-muted hover:bg-slate-800 hover:text-primary transition-all duration-200"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" />
              <span className="text-success font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Clipboard className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
      </button>
      </div>

      {/* Code body */}
      <SyntaxHighlighter
        language={language}
        style={customStyle}
        customStyle={{ padding: '1.25rem' }}
        showLineNumbers={true}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default CodeBlock;
