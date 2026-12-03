import { useState,useEffect } from "react";
import { getProducts } from "../services/productService";
import type { Product } from "../types/product.types";

interface UseProductsReturn{
    products: Product[],
    loading: boolean,
    error:string | null
}

function useProducts() : UseProductsReturn{

    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() =>{
        let isMounted = true
        const fetchProducts = async () => {
            try{
                const data = await getProducts()
                if(isMounted){
                    setProducts(data)
                }
            }catch{
                if(isMounted){
                    setError("failed to fetch products")
                }
            }finally{
                if(isMounted){
                    setLoading(false)
                }
            }
        }

        fetchProducts()

         return () => {
            isMounted = false
        }

    }, [])

    return {
        products,
        loading,
        error
    }
}

export default useProducts