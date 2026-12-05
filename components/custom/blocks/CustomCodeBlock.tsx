'use client';

import React, { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Atom,
  Braces,
  Check,
  CodeXml,
  Copy,
  Database,
  FileCode,
  FileJson,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';

export interface CodeTab {
  code: string;
  language: string;
  fileName: string;
  accent?: 'default' | 'danger' | 'success';
  note?: string;
}

export interface CustomCodeBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'code'> {
  code?: string;
  language?: string;
  fileName?: string;
  tabs?: CodeTab[];
  accent?: 'default' | 'danger' | 'success';
  caption?: string;
}

const LanguageIcon = ({ language }: { language: string }) => {
  const lang = language.toLowerCase();
  const iconClass = 'w-4 h-4 shrink-0';
  if (lang === 'javascript' || lang === 'js' || lang === 'jsx') {
    return <Braces className={cn(iconClass, 'text-amber-500 dark:text-yellow-400')} />;
  }
  if (lang === 'typescript' || lang === 'ts' || lang === 'tsx') {
    return <FileCode className={cn(iconClass, 'text-blue-500 dark:text-sky-400')} />;
  }
  if (lang === 'react') {
    return <Atom className={cn(iconClass, 'text-sky-500 dark:text-sky-400')} />;
  }
  if (lang === 'sql' || lang === 'postgresql') {
    return <Database className={cn(iconClass, 'text-emerald-500 dark:text-emerald-400')} />;
  }
  if (lang === 'java') {
    return <FileCode className={cn(iconClass, 'text-orange-500 dark:text-orange-400')} />;
  }
  if (lang === 'yaml' || lang === 'yml' || lang === 'json') {
    return <FileJson className={cn(iconClass, 'text-violet-500 dark:text-violet-400')} />;
  }
  if (lang === 'architecture') {
    return <Layers className={cn(iconClass, 'text-violet-500 dark:text-violet-400')} />;
  }
  if (lang === 'html' || lang === 'xml') {
    return <CodeXml className={cn(iconClass, 'text-orange-500')} />;
  }
  if (lang === 'css') {
    return <Palette className={cn(iconClass, 'text-blue-400')} />;
  }
  if (lang === 'bash' || lang === 'sh' || lang === 'dockerfile') {
    return <Terminal className={cn(iconClass, 'text-slate-500 dark:text-slate-400')} />;
  }
  return <FileCode className={cn(iconClass, 'text-slate-500 dark:text-slate-400')} />;
};

const formatLanguageName = (language: string) => {
  const lang = language.toLowerCase();
  if (lang === 'javascript' || lang === 'js' || lang === 'jsx') return 'JavaScript';
  if (lang === 'typescript' || lang === 'ts' || lang === 'tsx') return 'TypeScript';
  if (lang === 'react') return 'React';
  if (lang === 'sql' || lang === 'postgresql') return 'SQL';
  if (lang === 'java') return 'Java';
  if (lang === 'yaml' || lang === 'yml') return 'YAML';
  if (lang === 'html' || lang === 'xml') return 'HTML';
  if (lang === 'css') return 'CSS';
  if (lang === 'bash' || lang === 'sh') return 'Terminal';
  return language;
};

const highlightCode = (code: string, language: string) => {
  const lang = language.toLowerCase();
  let html = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Atom One Light for Light Mode, One Dark Pro for Dark Mode (Avara UI palette)
  const colors = {
    keyword: 'text-[#A626A4] dark:text-[#C678DD] font-medium',
    string: 'text-[#50A14F] dark:text-[#98C379]',
    function: 'text-[#4078F2] dark:text-[#61AFEF]',
    number: 'text-[#986801] dark:text-[#D19A66]',
    property: 'text-[#E45649] dark:text-[#E5C07B]',
    tag: 'text-[#E45649] dark:text-[#E06C75]',
    component: 'text-[#C18401] dark:text-[#E5C07B] font-semibold',
    operator: 'text-[#383A42] dark:text-[#ABB2BF]',
    comment: 'text-[#8C929A] dark:text-[#6B7394] italic',
    punctuation: 'text-[#383A42] dark:text-[#ABB2BF]',
    stringContent: 'text-[#50A14F] dark:text-[#98C379]',
  };

  if (lang === 'html' || lang === 'xml') {
    return html.replace(
      /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([a-zA-Z0-9-]+)|([a-zA-Z0-9-]+)(=)(["'])(.*?)\6|(\/&gt;|&gt;)/g,
      (match, comment, brackets, tagName, attr, eq, quote, content, closer) => {
        if (comment) return `<span class="${colors.comment}">${comment}</span>`;
        if (brackets !== undefined) {
          return `<span class="${colors.punctuation}">${brackets}</span><span class="${colors.tag}">${tagName}</span>`;
        }
        if (attr !== undefined) {
          return `<span class="${colors.property}">${attr}</span><span class="${colors.operator}">${eq}</span><span class="${colors.property}">${quote}</span><span class="${colors.stringContent}">${content}</span><span class="${colors.property}">${quote}</span>`;
        }
        if (closer) return `<span class="${colors.punctuation}">${closer}</span>`;
        return match;
      }
    );
  }

  if (lang === 'css') {
    return html.replace(
      /(\/\*[\s\S]*?\*\/)|(@[a-zA-Z-]+)|([^\s{}/;][^{}/;]*?)(?=\s*\{)|([a-zA-Z-]+)(\s*:)([^;{}]+)(;?)|([{}])/g,
      (match, comment, atRule, selector, prop, colon, val, semi, brace) => {
        if (comment) return `<span class="${colors.comment}">${comment}</span>`;
        if (atRule) return `<span class="${colors.keyword}">${atRule}</span>`;
        if (selector !== undefined) return `<span class="${colors.tag}">${selector}</span>`;
        if (prop !== undefined) {
          return `<span class="${colors.property}">${prop}</span><span class="${colors.punctuation}">${colon}</span><span class="${colors.stringContent}">${val}</span><span class="${colors.punctuation}">${semi}</span>`;
        }
        if (brace) return `<span class="${colors.punctuation}">${brace}</span>`;
        return match;
      }
    );
  }

  if (lang === 'sql' || lang === 'postgresql') {
    return html.replace(
      /(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:\\'|[^'])*')|(\b(?:SELECT|FROM|WHERE|AND|OR|NOT|IN|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|INDEX|ON|PRIMARY|KEY|UNIQUE|CHECK|DEFAULT|NULL|BIGINT|INT|UUID|VARCHAR|TIMESTAMPTZ|TIMESTAMP|FLOAT|SERIAL|ORDER|BY|DESC|ASC|LIMIT|OFFSET|JOIN|LEFT|INNER|FETCH|EXPLAIN|ANALYZE|NOW|AS|FOR|LOCK)\b)|(:[a-zA-Z_][a-zA-Z0-9_]*)|(\b\d+\.?\d*\b)/gi,
      (match, comment, str, keyword, param, num) => {
        if (comment) return `<span class="${colors.comment}">${comment}</span>`;
        if (str) return `<span class="${colors.stringContent}">${str}</span>`;
        if (keyword) return `<span class="${colors.keyword}">${keyword}</span>`;
        if (param) return `<span class="${colors.property}">${param}</span>`;
        if (num) return `<span class="${colors.number}">${num}</span>`;
        return match;
      }
    );
  }

  if (lang === 'yaml' || lang === 'yml') {
    return html.replace(
      /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(^[ \t]*[a-zA-Z0-9_.-]+)(?=[ \t]*:)|(\b(?:true|false|null|\d+[a-z]*)\b)/gm,
      (match, comment, str, key, val) => {
        if (comment) return `<span class="${colors.comment}">${comment}</span>`;
        if (str) return `<span class="${colors.stringContent}">${str}</span>`;
        if (key) return `<span class="${colors.property}">${key}</span>`;
        if (val) return `<span class="${colors.number}">${val}</span>`;
        return match;
      }
    );
  }

  if (lang === 'bash' || lang === 'sh' || lang === 'dockerfile') {
    return html.replace(
      /(#[^\n]*)|("[^"\n]*"|'[^'\n]*')|(\b(?:npm|yarn|pnpm|npx|node|git|cd|ls|rm|mkdir|echo|cat|docker|mvn|gradle|FROM|WORKDIR|COPY|RUN|USER|EXPOSE|CMD)\b)|(\s--?[a-zA-Z0-9][a-zA-Z0-9-]*)/g,
      (match, comment, str, command, flag) => {
        if (comment) return `<span class="${colors.comment}">${comment}</span>`;
        if (str) return `<span class="${colors.stringContent}">${str}</span>`;
        if (command) return `<span class="${colors.function}">${command}</span>`;
        if (flag) return `<span class="${colors.property}">${flag}</span>`;
        return match;
      }
    );
  }

  // JS / TS / JSX / TSX / Java / Architecture — linear single-line string matching (no ReDoS)
  html = html.replace(
    /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(@[A-Za-z_][A-Za-z0-9_]*)|(&lt;\/?[a-zA-Z0-9_-]+)|(\/&gt;|&lt;|&gt;|&amp;)|([a-zA-Z0-9_-]+)(?=\s*[:=])|(\b\d+\.?\d*\b)|(\b(?:const|let|var|function|return|if|else|for|while|import|export|from|default|class|extends|implements|new|this|typeof|instanceof|switch|case|break|continue|try|catch|finally|async|await|interface|type|public|private|protected|readonly|final|static|void|throw|throws|package|int|boolean|long|record)\b)|([a-zA-Z_$][a-zA-Z0-9_$]*)(?=\s*\()|(\b[A-Z][a-zA-Z0-9_$]*\b)|([=+\-*/!|{}()[\]]+)/g,
    (
      match,
      str,
      comment,
      decorator,
      jsxTag,
      jsxBracket,
      attrKey,
      num,
      keyword,
      func,
      comp,
      operator
    ) => {
      if (str) {
        const quote = str[0];
        if (["'", '"', '`'].includes(quote)) {
          const inside = str.slice(1, -1);
          const endQuote = str[str.length - 1];
          return `<span class="${colors.property}">${quote}</span><span class="${colors.stringContent}">${inside}</span><span class="${colors.property}">${endQuote}</span>`;
        }
        return `<span class="${colors.string}">${str}</span>`;
      }
      if (comment) return `<span class="${colors.comment}">${comment}</span>`;
      if (decorator) return `<span class="${colors.property}">${decorator}</span>`;
      if (jsxTag) {
        const isClosing = jsxTag.includes('/');
        const brackets = isClosing ? '&lt;/' : '&lt;';
        const tagName = jsxTag.replace(brackets, '');
        const isComponent = /^[A-Z]/.test(tagName);
        const tagColor = isComponent ? colors.component : colors.tag;
        return `<span class="${colors.punctuation}">${brackets}</span><span class="${tagColor}">${tagName}</span>`;
      }
      if (jsxBracket) return `<span class="${colors.punctuation}">${jsxBracket}</span>`;
      if (attrKey) return `<span class="${colors.property}">${attrKey}</span>`;
      if (num) return `<span class="${colors.number}">${num}</span>`;
      if (keyword) return `<span class="${colors.keyword}">${keyword}</span>`;
      if (func) return `<span class="${colors.function}">${func}</span>`;
      if (comp) return `<span class="${colors.component}">${comp}</span>`;
      if (operator) return `<span class="${colors.operator}">${operator}</span>`;
      return match;
    }
  );

  html = html.replace(
    /\b(true|false|null|undefined)\b/g,
    `<span class="${colors.number}">$1</span>`
  );
  return html;
};

export function CustomCodeBlock({
  code,
  language = 'typescript',
  fileName,
  tabs,
  accent = 'default',
  caption,
  className,
  ...props
}: CustomCodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  const safeTab =
    tabs && tabs.length > 0 ? tabs[Math.min(activeTabIndex, tabs.length - 1)] : null;
  const activeCode = safeTab ? safeTab.code : code || '';
  const activeLanguage = safeTab ? safeTab.language : language;
  const activeFileName = safeTab ? safeTab.fileName : fileName;
  const activeAccent = safeTab?.accent ?? accent;
  const activeCaption = safeTab?.note ?? caption;

  const highlightedCode = useMemo(
    () => highlightCode(activeCode, activeLanguage),
    [activeCode, activeLanguage]
  );

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1800);
    } catch {
      setIsCopied(false);
    }
  };

  const lines = (highlightedCode || activeCode).trim().split('\n');

  const borderClass =
    activeAccent === 'danger'
      ? 'border-rose-500/35 dark:border-rose-500/35'
      : activeAccent === 'success'
        ? 'border-emerald-500/40 dark:border-emerald-500/35'
        : 'border-slate-200 dark:border-[#241E3D]';

  const headerTintClass =
    activeAccent === 'danger'
      ? 'bg-rose-500/[0.06] dark:bg-rose-500/[0.08]'
      : activeAccent === 'success'
        ? 'bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]'
        : 'bg-slate-100/90 dark:bg-[#130F24]';

  return (
    <div
      className={cn('w-full flex flex-col gap-2.5 font-sans', className)}
      {...props}
    >
      {/* Multi-file Tabs Above (Avara UI signature) */}
      {tabs && tabs.length > 0 && (
        <div className="flex flex-wrap items-center gap-1 bg-slate-100/80 dark:bg-[#130F24] p-1 rounded-lg w-max max-w-full border border-slate-200 dark:border-[#241E3D]">
          {tabs.map((tab, idx) => (
            <button
              key={`${tab.fileName}-${idx}`}
              type="button"
              onClick={() => setActiveTabIndex(idx)}
              className={cn(
                'cursor-pointer flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all',
                activeTabIndex === idx
                  ? 'bg-white dark:bg-[#211A3B] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              )}
            >
              <LanguageIcon language={tab.language} />
              <span className="truncate max-w-[220px]">
                {tab.fileName || formatLanguageName(tab.language)}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Main macOS Code Window */}
      <div
        className={cn(
          'w-full rounded-xl overflow-hidden border bg-white dark:bg-[#0B0818] flex flex-col flex-1',
          borderClass
        )}
      >
        {/* Header Bar */}
        <div
          className={cn(
            'flex items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-[#211C38]',
            headerTintClass
          )}
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* macOS Window Dots */}
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/85" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/85" />
            </div>

            {/* File Name / Language Badge */}
            <div className="flex items-center gap-2 px-2.5 py-1 bg-white/80 dark:bg-[#0B0818]/90 border border-slate-200/80 dark:border-[#292246] rounded-md min-w-0 overflow-hidden">
              <LanguageIcon language={activeLanguage} />
              <span className="text-xs font-mono font-medium text-slate-800 dark:text-slate-200 truncate">
                {activeFileName || formatLanguageName(activeLanguage)}
              </span>
            </div>
          </div>

          {/* Copy Button */}
          <button
            type="button"
            onClick={copyToClipboard}
            aria-label={isCopied ? 'Đã sao chép mã nguồn' : 'Sao chép mã nguồn'}
            className="cursor-pointer flex items-center justify-center shrink-0 w-8 h-8 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white/80 dark:bg-[#0B0818]/90 border border-slate-200/80 dark:border-[#292246] hover:border-violet-500/50 transition-colors"
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Syntax-Highlighted Code Body with Line Numbers */}
        <div className="relative flex-1 overflow-x-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-400/25 hover:[&::-webkit-scrollbar-thumb]:bg-slate-400/40 [&::-webkit-scrollbar-thumb]:rounded-full">
          <pre className="p-4 text-[12.5px] sm:text-[13px] leading-relaxed font-mono whitespace-pre min-w-fit">
            <code className="block text-slate-800 dark:text-slate-200">
              {lines.map((line, i) => (
                <div key={i} className="flex min-h-[1.45rem]">
                  <span className="shrink-0 w-9 text-right pr-3.5 mr-3.5 select-none text-slate-400 dark:text-slate-600 border-r border-slate-200/80 dark:border-[#1E1933] tabular-nums">
                    {i + 1}
                  </span>
                  <span dangerouslySetInnerHTML={{ __html: line || ' ' }} />
                </div>
              ))}
            </code>
          </pre>
        </div>

        {/* Optional Explanatory Footer Note */}
        {activeCaption && (
          <div className="border-t border-slate-200/80 dark:border-[#1E1933] bg-slate-50/70 dark:bg-[#0E0A1D] px-4 py-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {activeCaption}
          </div>
        )}
      </div>
    </div>
  );
}
