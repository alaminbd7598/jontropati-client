import type { ReactNode } from "react";

export function Empty({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="panel px-6 py-12 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-[46ch] text-muted">{text}</p>
      {children && <div className="mt-6 flex justify-center">{children}</div>}
    </div>
  );
}
