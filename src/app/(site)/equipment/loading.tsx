import { CardSkeleton } from "@/components/equipment/equipment-card";

export default function Loading() {
  return (
    <div className="wrap pb-16" role="status" aria-label="Loading equipment">
      <div className="h-32" />
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <CardSkeleton key={i} />)}
      </div>
    </div>
  );
}
