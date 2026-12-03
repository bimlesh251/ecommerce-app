
import type { Product } from '../../types/product.types'

interface ProductCardProps {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">

      <div className="flex h-56 items-center justify-center bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className="p-4">

        <p className="mb-2 text-xs font-medium uppercase text-gray-500">
          {product.category}
        </p>

        <h3 className="line-clamp-2 min-h-12 font-semibold text-gray-800">
          {product.title}
        </h3>

        <div className="mt-3 flex items-center justify-between">

          <p className="text-lg font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-sm text-gray-500">
            ⭐ {product.rating.rate}
          </p>

        </div>

      </div>
    </div>
  )
}

export default ProductCard
