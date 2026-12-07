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

    // filter by product name
    if(search.trim()){
        result = result.filter((product) =>
          product.title.toLocaleLowerCase().includes(search.toLocaleLowerCase().trim())
        )
    }

    // filter by product category

    if(category != 'all'){
      result = result.filter((product) => product.category === category)
    }

    // sort product

    switch(sortBy){
      case 'price_low':
        result.sort((a,b) => a.price - b.price)
        break
      
      case 'price_high':
        result.sort((a,b) => b.price -a.price)
        break
      
        case 'name':
          result.sort((a,b) => a.title.localeCompare(b.title))
          break
      default:
        break

    }

    return result

  },  [products, search, category, sortBy])

  const clearFilters = () =>{
    setSearch('')
    setCategory('all')
    setSortBy('default')
  }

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

      {!loading && !error && (
        <>
        <ProductFilters
          search={search}
          category={category}
          sortBy={sortBy}
          categories={categories}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onSortChange={setSortBy}
          onClearFilters={clearFilters}

         />
         <div>
          Showing {products.length} Products
         </div>
        </>
      )}
      {loading && <Loader />}

      {error && <ErrorMessage message={error} />}

       {!loading && !error && (
        <ProductList products={filteredProducts} />
      )}
    
    </div>
  )
}

export default HomePage