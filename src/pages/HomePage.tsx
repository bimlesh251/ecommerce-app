
import ErrorMessage from "../components/common/ErrorMessage"
import Loader from "../components/common/Loader"
import ProductList from "../components/products/ProductList"
import useProducts from "../hooks/useProducts"

function HomePage() {

  const {products, loading, error} = useProducts()

  return (
    <div>
       <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Our Products
        </h2>

        <p className="mt-2 text-gray-600">
          Explore our latest collection.
        </p>
      </div>

      {loading && <Loader />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && (<ProductList products={products} />) }
    
    </div>
  )
}

export default HomePage