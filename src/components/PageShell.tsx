import type { ReactNode } from "react";
import { useState, useEffect } from "react";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  classification?: string;
  children: ReactNode;
}

export function PageShell({ eyebrow, title, description, classification = "UNCLASSIFIED // OPEN-SOURCE", children }: Props) {
  const [fileId, setFileId] = useState("--------");
  useEffect(() => {
    setFileId(Math.random().toString(36).slice(2, 10).toUpperCase());
  }, []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="font-mono text-[10px] tracking-widest text-muted-foreground flex justify-between border-b hairline pb-2 mb-6">
        <span suppressHydrationWarning>FILE-ID // {fileId}</span>
        <span className="text-amber">{classification}</span>
      </div>
      {eyebrow && <div className="font-mono text-xs text-terminal mb-2">// {eyebrow}</div>}
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h1>
      {description && <p className="mt-4 max-w-3xl text-muted-foreground">{description}</p>}
      <div className="mt-10">{children}</div>
    </div>
  );
}
