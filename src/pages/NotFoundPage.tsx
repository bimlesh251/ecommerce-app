
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="py-20 text-center">

      <h1 className="text-6xl font-bold text-gray-800">
        404
      </h1>

      <p className="mt-4 text-xl text-gray-600">
        Page not found.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>

    </div>
  )
}

export default NotFoundPage
