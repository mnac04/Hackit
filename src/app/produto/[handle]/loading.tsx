import SkeletonProductCard from "@/components/ui/SkeletonProductCard";

export default function ProductLoading() {
  return (
    <main className="flex-1" aria-busy="true" aria-label="A carregar produto">
      <section
        className="mx-auto w-full max-w-[1180px] px-5"
        style={{ paddingTop: "clamp(34px,6vw,60px)", paddingBottom: "clamp(40px,6vw,70px)" }}
      >
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2">
          <div className="skeleton h-3 w-12 rounded" />
          <div className="skeleton h-3 w-3 rounded-full" />
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-3 w-3 rounded-full" />
          <div className="skeleton h-3 w-28 rounded" />
        </div>

        <div className="grid gap-10 md:grid-cols-[1.1fr_.9fr]">
          {/* Image */}
          <div
            className="rounded-3xl p-3"
            style={{ background: "var(--glass)", border: "1px solid var(--edge)" }}
          >
            <div className="skeleton aspect-square rounded-2xl" />
          </div>

          {/* Info */}
          <div className="flex flex-col gap-5 pt-2">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-4 w-3/4 rounded" />
            <div className="flex flex-col gap-2">
              <div className="skeleton h-10 w-full rounded-lg" />
              <div className="skeleton h-10 w-2/3 rounded-lg" />
            </div>
            <div className="skeleton h-8 w-24 rounded" />
            <div className="flex flex-col gap-1.5">
              <div className="skeleton h-4 w-full rounded" />
              <div className="skeleton h-4 w-5/6 rounded" />
              <div className="skeleton h-4 w-3/4 rounded" />
            </div>
            <div className="skeleton h-14 w-full max-w-sm rounded-full" />
          </div>
        </div>
      </section>

      {/* Related */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5"
        style={{ paddingBottom: "clamp(60px,8vw,100px)" }}
      >
        <div className="mb-8">
          <div className="skeleton h-7 w-52 rounded-lg" />
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonProductCard key={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
