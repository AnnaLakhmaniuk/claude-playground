import { ShowCard } from '../components/ShowCard'
import { Spinner } from '../components/Spinner'
import { useShows } from '../hooks/useShows'

export function CatalogPage() {
  const { data: shows, isPending, isError } = useShows()

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Серіали</h1>
      {shows ? (
        <>
          {isError && (
            <p role="alert" className="mb-4 text-sm text-red-600">
              Не вдалося оновити дані. Показано збережений список.
            </p>
          )}
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {shows.map((show) => (
              <li key={show.id}>
                <ShowCard show={show} />
              </li>
            ))}
          </ul>
        </>
      ) : isPending ? (
        <Spinner />
      ) : (
        <p role="alert" className="py-16 text-center text-red-600">
          Не вдалося завантажити серіали
        </p>
      )}
    </main>
  )
}
