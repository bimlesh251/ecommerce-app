import { useMemo, useState } from 'react'

import ProductList from '../components/products/ProductList'
import ProductFilters from '../components/products/ProductFilters'
import Loader from '../components/common/Loader'
import ErrorMessage from '../components/common/ErrorMessage'

import useProducts from '../hooks/useProducts'

function HomePage() {

   const { products, loading, error } = useProducts()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sortBy, setSortBy] = useState('default')

  const categories = useMemo(() =>{
      return [...new Set(products.map((product) => product.category))]
  }, [products])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if(search.trim()){
      
    }
  })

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