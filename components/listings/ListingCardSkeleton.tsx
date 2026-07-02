export default function ListingCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden" aria-hidden="true">
      {/* Image placeholder */}
      <div className="aspect-[4/3] skeleton rounded-2xl" />

      {/* Content */}
      <div className="pt-3 space-y-2">
        <div className="flex justify-between gap-2">
          <div className="skeleton h-4 w-3/4 rounded" />
          <div className="skeleton h-4 w-10 rounded" />
        </div>
        <div className="skeleton h-3.5 w-1/2 rounded" />
        <div className="skeleton h-3.5 w-2/3 rounded" />
        <div className="skeleton h-3.5 w-1/3 rounded" />
        <div className="flex gap-2 mt-1">
          <div className="skeleton h-5 w-28 rounded-full" />
        </div>
        <div className="skeleton h-5 w-24 rounded mt-1" />
        <div className="skeleton h-3.5 w-36 rounded" />
      </div>
    </div>
  );
}
