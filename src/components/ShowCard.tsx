import type { Show } from '../api/tvmaze'

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
      {show.image ? (
        <img
          src={show.image.medium}
          alt={show.name}
          loading="lazy"
          className="aspect-[210/295] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[210/295] w-full items-center justify-center bg-slate-200 text-sm text-slate-500">
          Немає зображення
        </div>
      )}
      <h2 className="truncate p-3 text-sm font-medium text-slate-900" title={show.name}>
        {show.name}
      </h2>
    </article>
  )
}
