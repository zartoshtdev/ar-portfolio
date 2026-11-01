import type React from 'react';
import { safeExternalUrl } from '../lib/data';

// A deliberately small, safe README renderer: it never injects arbitrary HTML.
// Supports headings, bullet lists, fenced code, bold, inline code and HTTPS links.
function inline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const token = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let cursor = 0;
  for (const match of text.matchAll(token)) {
    if (match.index > cursor) parts.push(text.slice(cursor, match.index));
    const word = match[0];
    const key = match.index;
    if (word.startsWith('**')) parts.push(<strong key={key}>{word.slice(2,-2)}</strong>);
    else if (word.startsWith('`')) parts.push(<code key={key}>{word.slice(1,-1)}</code>);
    else {
      const m = word.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      const url = safeExternalUrl(m?.[2]);
      parts.push(url ? <a key={key} href={url} target="_blank" rel="noopener noreferrer">{m?.[1]}</a> : m?.[1] || word);
    }
    cursor = match.index + word.length;
  }
  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

export default function Markdown({text}: {text: string}) {
  const blocks: React.ReactNode[] = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length;) {
    const raw = lines[i].trim();
    if (!raw) { i++; continue; }
    if (raw.startsWith('```')) {
      const lang = raw.slice(3); const code: string[] = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) code.push(lines[i++]);
      if (i < lines.length) i++;
      blocks.push(<pre key={`code-${i}`}><code data-language={lang}>{code.join('\n')}</code></pre>);
      continue;
    }
    if (/^-\s+/.test(raw)) {
      const items: React.ReactNode[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) { items.push(<li key={i}>{inline(lines[i].trim().slice(2))}</li>); i++; }
      blocks.push(<ul key={`list-${i}`}>{items}</ul>); continue;
    }
    if (raw.startsWith('### ')) blocks.push(<h4 key={i}>{inline(raw.slice(4))}</h4>);
    else if (raw.startsWith('## ')) blocks.push(<h3 key={i}>{inline(raw.slice(3))}</h3>);
    else if (raw.startsWith('# ')) blocks.push(<h2 key={i}>{inline(raw.slice(2))}</h2>);
    else blocks.push(<p key={i}>{inline(raw)}</p>);
    i++;
  }
  return <>{blocks}</>;
}
