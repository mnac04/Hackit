export default function SkeletonCategoryCard() {
  return (
    <div
      className="flex min-h-[116px] flex-col justify-between rounded-2xl p-5"
      style={{
        background: "var(--glass)",
        border: "1px solid var(--edge)",
      }}
      aria-hidden="true"
    >
      <div className="skeleton h-3 w-6 rounded" />
      <div className="skeleton h-5 w-16 rounded" />
    </div>
  );
}
