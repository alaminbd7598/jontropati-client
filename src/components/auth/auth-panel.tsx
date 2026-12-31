import type { ReactNode } from "react";

export function AuthPanel({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="wrap py-8 sm:py-14">
      <div className="mx-auto max-w-[27rem] sm:rounded-md sm:border sm:border-border sm:bg-surface sm:p-8">
        <h1 className="text-4xl">{title}</h1>
        <p className="mt-1 mb-6 text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}

export function Or() {
  return (
    <div className="my-5 flex items-center gap-3 text-muted">
      <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
    </div>
  );
}
