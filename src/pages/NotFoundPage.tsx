import { BackToCatalogLink } from '../components/BackToCatalogLink'

export function NotFoundPage() {
  return (
    <main className="mx-auto max-w-6xl p-6 text-center">
      <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100">Сторінку не знайдено</h1>
      <BackToCatalogLink />
    </main>
  )
}
