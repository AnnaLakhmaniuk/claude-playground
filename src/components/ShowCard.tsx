import type { Show } from '../api/tvmaze'

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
      {show.image ? (
        <img
          src={show.image.medium}
          alt={show.name}
          loading="lazy"
          className="aspect-[210/295] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[210/295] w-full items-center justify-center bg-slate-200 text-sm text-slate-500 dark:bg-slate-700 dark:text-slate-400">
          Немає зображення
        </div>
      )}
      <h2 className="truncate p-3 text-sm font-medium text-slate-900 dark:text-slate-100" title={show.name}>
        {show.name}
      </h2>
    </article>
  )
}
