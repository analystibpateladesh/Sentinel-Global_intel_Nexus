/** Tiny markdown renderer scoped to safe analyst output (h2/h3, bullets, paragraphs, bold, code). */
import { useMemo } from "react";

function escape(s: string) { return s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!)); }

export function Markdown({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => {
    const lines = text.split(/\r?\n/);
    let out = "";
    let inList = false;
    const close = () => { if (inList) { out += "</ul>"; inList = false; } };
    for (const raw of lines) {
      const l = raw.trimEnd();
      if (/^##\s+/.test(l)) { close(); out += `<h2>${escape(l.replace(/^##\s+/, ""))}</h2>`; }
      else if (/^###\s+/.test(l)) { close(); out += `<h3>${escape(l.replace(/^###\s+/, ""))}</h3>`; }
      else if (/^[-*]\s+/.test(l)) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${inline(l.replace(/^[-*]\s+/, ""))}</li>`; }
      else if (l.trim() === "") { close(); }
      else { close(); out += `<p>${inline(l)}</p>`; }
    }
    close();
    return out;
  }, [text]);
  return <div className={`prose-intel ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

function inline(s: string) {
  return escape(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-terminal underline">$1</a>');
}
