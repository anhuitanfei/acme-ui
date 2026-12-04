import { useState, type ReactNode } from 'react';
import { useApp } from '../lib/app-context';
import { copyText, showToast } from '../lib/feedback';
import { CheckIcon, CopyIcon } from './icons';

const TOKEN =
  /(<\/?[A-Za-z][\w-]*)|(\/?>)|([A-Za-z][\w-]*)(?==)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\{[^}]*\})|(\b(?:true|false)\b)/g;

function highlight(code: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(code.slice(last, index));
    const [text, tag, bracket, attr, str, expr, bool] = match;
    if (tag) nodes.push(<span key={key++} className="tok-tag">{tag}</span>);
    else if (bracket) nodes.push(<span key={key++} className="tok-punc">{bracket}</span>);
    else if (attr) nodes.push(<span key={key++} className="tok-attr">{attr}</span>);
    else if (str) nodes.push(<span key={key++} className="tok-str">{str}</span>);
    else if (expr) nodes.push(<span key={key++} className="tok-expr">{expr}</span>);
    else if (bool) nodes.push(<span key={key++} className="tok-bool">{bool}</span>);
    else nodes.push(text);
    last = index + text.length;
  }
  if (last < code.length) nodes.push(code.slice(last));
  return nodes;
}

export function CodeBlock({ code, label = 'HTML' }: { code: string; label?: string }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const ok = await copyText(code);
    if (ok) {
      setCopied(true);
      showToast(t('已复制到剪贴板', 'Copied to clipboard'), 'success');
      window.setTimeout(() => setCopied(false), 1600);
    } else {
      showToast(t('复制失败，请手动选择', 'Copy failed — select manually'), 'danger');
    }
  };

  return (
    <div className="code-block" data-testid="code-block">
      <div className="code-head">
        <span className="code-label">{label}</span>
        <button type="button" className="code-copy" onClick={copy} data-testid="copy-code">
          {copied ? <CheckIcon /> : <CopyIcon />}
          <span>{copied ? t('已复制', 'Copied') : t('复制', 'Copy')}</span>
        </button>
      </div>
      <pre>
        <code>{highlight(code)}</code>
      </pre>
    </div>
  );
}
