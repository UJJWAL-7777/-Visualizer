import { useState } from 'react';
import { Code2 } from 'lucide-react';

const LANGUAGES = [
  { id: 'cpp', label: 'C++' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'pseudocode', label: 'Pseudocode' },
];

export default function CodeSyncPanel({ code = {}, activeLine = null }) {
  const [language, setLanguage] = useState('cpp');
  const source = code[language] || code.cpp || '';
  const lines = source.split('\n');

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
      <div className="px-4 py-3 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Code2 className="w-4 h-4 text-blue-400" />
          <span>Implementation</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setLanguage(lang.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                language === lang.id
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 overflow-x-auto bg-slate-50 dark:bg-space-950/90 font-mono text-xs sm:text-[13px] leading-6">
        {lines.map((line, idx) => {
          const lineNumber = idx + 1;
          const isHighlighted = activeLine === lineNumber;
          return (
            <div
              key={lineNumber}
              className={`flex items-start gap-3 px-2 rounded transition-colors ${
                isHighlighted
                  ? 'bg-blue-100 dark:bg-blue-500/20 border-l-2 border-blue-500 dark:border-blue-400 text-slate-950 dark:text-white font-semibold'
                  : 'text-slate-800 dark:text-slate-300 border-l-2 border-transparent'
              }`}
            >
              <span className="w-6 shrink-0 text-right select-none text-slate-500">
                {lineNumber}
              </span>
              <pre className="whitespace-pre font-mono">{line}</pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
