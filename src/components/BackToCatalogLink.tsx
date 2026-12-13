import { Link } from 'react-router'

export function BackToCatalogLink() {
  return (
    <Link to="/" className="text-blue-600 underline hover:text-blue-800">
      Повернутися до каталогу
    </Link>
  )
}
