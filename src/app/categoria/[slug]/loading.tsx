import SkeletonProductCard from "@/components/ui/SkeletonProductCard";

export default function CategoryLoading() {
  return (
    <main className="flex-1" aria-busy="true" aria-label="A carregar categoria">
      <section
        className="mx-auto w-full max-w-[1180px] px-5"
        style={{ paddingTop: "clamp(34px,6vw,60px)", paddingBottom: "clamp(24px,4vw,40px)" }}
      >
        <div className="flex flex-col gap-4">
          <div className="skeleton h-3 w-20 rounded" />
          <div className="skeleton h-16 w-64 rounded-xl" />
          <div className="skeleton h-4 w-80 rounded" />
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[1180px] px-5"
        style={{ paddingBottom: "clamp(60px,8vw,100px)" }}
      >
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonProductCard key={i} />
          ))}
        </div>
      </section>
    </main>
  );
}
