export default function Loading() {
  return (
    <div className="wrap grid gap-8 pt-16 pb-20 lg:grid-cols-[1.55fr_1fr] lg:gap-12" role="status" aria-label="Loading equipment">
      <div className="aspect-[4/3] animate-pulse rounded-md bg-surface-tertiary" />
      <div className="space-y-4">
        <div className="h-10 w-4/5 animate-pulse rounded bg-surface-tertiary" />
        <div className="h-6 w-2/5 animate-pulse rounded bg-surface-tertiary" />
        <div className="h-12 animate-pulse rounded bg-surface-tertiary" />
      </div>
    </div>
  );
}
