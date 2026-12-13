import { Link } from 'react-router'

export function BackToCatalogLink() {
  return (
    <Link to="/" className="text-blue-600 underline hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
      Повернутися до каталогу
    </Link>
  )
}
