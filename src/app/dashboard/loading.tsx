export default function Loading() {
  return (
    <div role="status" aria-label="Loading">
      <div className="h-10 w-56 animate-pulse rounded bg-surface-tertiary" />
      <div className="panel mt-6 space-y-4 p-5">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-12 animate-pulse rounded bg-surface-tertiary" />)}
      </div>
    </div>
  );
}
