import { useState } from 'react'
import type { Show } from '../api/tvmaze'
import { SearchInput } from '../components/SearchInput'
import { ShowCard } from '../components/ShowCard'
import { ShowModal } from '../components/ShowModal'
import { Spinner } from '../components/Spinner'
import { ThemeToggle } from '../components/ThemeToggle'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useSearchShows } from '../hooks/useSearchShows'
import { useShows } from '../hooks/useShows'

function ShowGrid({ shows, onSelect }: { shows: Show[]; onSelect: (show: Show) => void }) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}

function Catalog({ onSelect }: { onSelect: (show: Show) => void }) {
  const { data: shows, isPending, isError } = useShows()

  return shows ? (
    <>
      {isError && (
        <p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-400">
          Не вдалося оновити дані. Показано збережений список.
        </p>
      )}
      <ShowGrid shows={shows} onSelect={onSelect} />
    </>
  ) : isPending ? (
    <Spinner />
  ) : (
    <p role="alert" className="py-16 text-center text-red-600 dark:text-red-400">
      Не вдалося завантажити серіали
    </p>
  )
}

function SearchResults({ query, onSelect }: { query: string; onSelect: (show: Show) => void }) {
  const { data: shows, isPending, isError } = useSearchShows(query)

  if (shows) {
    return (
      <>
        {isError && (
          <p role="alert" className="mb-4 text-sm text-red-600 dark:text-red-400">
            Не вдалося оновити результати. Показано збережений список.
          </p>
        )}
        {shows.length === 0 ? (
          <p className="py-16 text-center text-slate-500 dark:text-slate-400">Нічого не знайдено</p>
        ) : (
          <ShowGrid shows={shows} onSelect={onSelect} />
        )}
      </>
    )
  }
  if (isPending) return <Spinner />
  return (
    <p role="alert" className="py-16 text-center text-red-600 dark:text-red-400">
      Не вдалося виконати пошук
    </p>
  )
}

export function CatalogPage() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Show | null>(null)
  const trimmed = useDebouncedValue(query).trim()

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Серіали</h1>
        <ThemeToggle />
      </div>
      <SearchInput value={query} onChange={setQuery} />
      {trimmed === '' ? <Catalog onSelect={setSelected} /> : <SearchResults query={trimmed} onSelect={setSelected} />}
      {selected && <ShowModal key={selected.id} show={selected} onClose={() => setSelected(null)} />}
    </main>
  )
}
