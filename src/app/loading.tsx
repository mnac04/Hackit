import SkeletonProductCard from "@/components/ui/SkeletonProductCard";
import SkeletonCategoryCard from "@/components/ui/SkeletonCategoryCard";

export default function HomeLoading() {
  return (
    <div className="flex-1">
      {/* Hero skeleton */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5"
        style={{ paddingTop: "clamp(34px,6vw,64px)", paddingBottom: "clamp(30px,5vw,52px)" }}
        aria-busy="true"
        aria-label="A carregar"
      >
        <div
          className="rounded-[28px] p-[clamp(28px,4vw,52px)]"
          style={{ background: "var(--glass)", border: "1px solid var(--edge)" }}
        >
          <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr] items-center">
            <div className="flex flex-col gap-5">
              <div className="skeleton h-3 w-28 rounded" />
              <div className="flex flex-col gap-2">
                <div className="skeleton h-12 w-full rounded-lg" />
                <div className="skeleton h-12 w-4/5 rounded-lg" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="skeleton h-4 w-full rounded" />
                <div className="skeleton h-4 w-3/4 rounded" />
              </div>
              <div className="flex gap-3 pt-2">
                <div className="skeleton h-12 w-40 rounded-full" />
                <div className="skeleton h-12 w-36 rounded-full" />
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-3.5">
              <div className="skeleton aspect-[1/2] rounded-[18px]" style={{ gridRow: "span 2" }} />
              <div className="skeleton aspect-square rounded-[18px]" />
              <div className="skeleton aspect-square rounded-[18px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories skeleton */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5 pb-16"
        aria-hidden="true"
      >
        <div className="mb-8 flex items-end justify-between">
          <div className="skeleton h-8 w-52 rounded-lg" />
          <div className="skeleton h-3 w-20 rounded" />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonCategoryCard key={i} />
          ))}
        </div>
      </section>

      {/* Products skeleton */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5 pb-16"
        aria-hidden="true"
      >
        <div className="mb-8 flex items-end justify-between">
          <div className="skeleton h-8 w-44 rounded-lg" />
          <div className="skeleton h-3 w-32 rounded" />
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonProductCard key={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
