import { Fragment, type ReactNode } from "react";

/** Minimal inline formatting for content strings: **bold** and line breaks. */
export function Rich({ text }: { text: string }) {
  const paras = text.split(/\n{2,}/);
  return (
    <>
      {paras.map((p, i) => (
        <p key={i}>{inline(p)}</p>
      ))}
    </>
  );
}

export function inline(s: string): ReactNode {
  const parts = s.split(/(\*\*[^*]+\*\*|\n)/g);
  return parts.map((p, i) =>
    p === "\n" ? <br key={i} /> : p.startsWith("**") && p.endsWith("**") ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>,
  );
}

function inlineMd(s: string): ReactNode {
  const parts = s.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("`") && p.endsWith("`")) return <code key={i} className="rounded bg-surface-2 px-1 text-[0.95em]">{p.slice(1, -1)}</code>;
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2) return <em key={i}>{p.slice(1, -1)}</em>;
    return <Fragment key={i}>{p}</Fragment>;
  });
}

/** Small, safe Markdown subset for AI replies (no HTML is ever injected). */
export function Markdown({ text }: { text: string }) {
  const lines = text.split("\n");
  const out: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const L = list;
    out.push(
      L.ordered ? (
        <ol key={out.length} className="list-decimal space-y-1 pl-5">
          {L.items.map((x, i) => <li key={i}>{inlineMd(x)}</li>)}
        </ol>
      ) : (
        <ul key={out.length} className="list-disc space-y-1 pl-5">
          {L.items.map((x, i) => <li key={i}>{inlineMd(x)}</li>)}
        </ul>
      ),
    );
    list = null;
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    const ul = line.match(/^\s*[-*•]\s+(.*)/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)/);
    if (ul || ol) {
      const ordered = !!ol;
      if (!list || list.ordered !== ordered) {
        flush();
        list = { ordered, items: [] };
      }
      list.items.push((ul ?? ol)![1]);
      continue;
    }
    flush();
    if (!line.trim()) continue;
    const h = line.match(/^#{1,4}\s+(.*)/);
    if (h) out.push(<p key={out.length} className="font-semibold">{inlineMd(h[1])}</p>);
    else out.push(<p key={out.length}>{inlineMd(line)}</p>);
  }
  flush();
  return <div className="space-y-2">{out}</div>;
}
