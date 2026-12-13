export function Spinner() {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-16 text-slate-500 dark:text-slate-400">
      <span
        aria-hidden="true"
        className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-600 dark:border-slate-700 dark:border-t-slate-300"
      />
      <span>Завантаження…</span>
    </div>
  )
}
