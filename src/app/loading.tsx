export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"
          aria-hidden="true"
        />
        <span className="text-slate-500 text-sm font-medium">Loading…</span>
      </div>
    </div>
  );
}
