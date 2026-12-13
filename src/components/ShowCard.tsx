import type { Show } from '../api/tvmaze'

export function ShowCard({ show, onSelect }: { show: Show; onSelect: (show: Show) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(show)}
      className="block w-full cursor-pointer overflow-hidden rounded-lg bg-white text-left shadow-sm ring-1 ring-slate-200 transition hover:shadow-md hover:ring-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 dark:bg-slate-800 dark:ring-slate-700 dark:hover:ring-slate-500"
    >
      {show.image ? (
        <img
          src={show.image.medium}
          alt={show.name}
          loading="lazy"
          className="aspect-[210/295] w-full object-cover"
        />
      ) : (
        <span className="flex aspect-[210/295] w-full items-center justify-center bg-slate-200 text-sm text-slate-500 dark:bg-slate-700 dark:text-slate-400">
          Немає зображення
        </span>
      )}
      <span className="block truncate p-3 text-sm font-medium text-slate-900 dark:text-slate-100" title={show.name}>
        {show.name}
      </span>
    </button>
  )
}
