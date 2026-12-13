import { isRouteErrorResponse, useRouteError } from 'react-router'
import { BackToCatalogLink } from '../components/BackToCatalogLink'
import { NotFoundPage } from './NotFoundPage'

export function ErrorPage() {
  const error = useRouteError()

  if (isRouteErrorResponse(error) && error.status === 404) {
    return <NotFoundPage />
  }

  return (
    <main className="mx-auto max-w-6xl p-6 text-center">
      <h1 className="mb-4 text-3xl font-bold text-slate-900 dark:text-slate-100">Щось пішло не так</h1>
      <BackToCatalogLink />
    </main>
  )
}
