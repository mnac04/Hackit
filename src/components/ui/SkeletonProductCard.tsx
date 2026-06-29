export default function SkeletonProductCard() {
  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden"
      style={{ background: "rgba(255,255,255,.042)", border: "1px solid rgba(255,255,255,.1)" }}
      aria-hidden="true"
    >
      <div className="skeleton aspect-square w-full" />
      <div className="flex flex-1 flex-col p-5 gap-4">
        <div className="flex flex-col gap-2">
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-2/3 rounded" />
        </div>
        <div className="mt-auto flex items-center justify-between">
          <div className="skeleton h-5 w-14 rounded" />
          <div className="skeleton h-9 w-9 rounded-full" />
        </div>
      </div>
    </div>
  );
}
