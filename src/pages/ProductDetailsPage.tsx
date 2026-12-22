import { Link, useParams } from "react-router-dom"
import useProducts from "../hooks/useProducts"
import Loader from "../components/common/Loader"
import ErrorMessage from "../components/common/ErrorMessage"




function ProductDetailsPage(){
    const { id } = useParams<{id:string}>()
    const productId = Number(id)
    const validId = Number.isInteger(productId) && productId > 0
    // const { product, loading, error } = useProducts()

    
    return(
        <h1>

            Product Details
        </h1>
    )
}


export default ProductDetailsPage