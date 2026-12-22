
import { Link } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/" className="text-2xl font-bold text-blue-600">
          ShopZone
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>

          <Link to="/cart" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <ShoppingCart size={20} />
            Cart
          </Link>
        </nav>

      </div>
    </header>
  )
}

export default Header
