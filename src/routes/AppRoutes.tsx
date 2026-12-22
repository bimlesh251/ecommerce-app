import { Routes, Route } from 'react-router-dom'

import HomePage from '../pages/HomePage'
import ProductDetailsPage from '../pages/ProductDetailsPage'
import CartPage from '../pages/CartPage'
import NotFoundPage from '../pages/NotFoundPage'

function AppRoutes(){
    return (
        
            <Routes>
                <Route>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products/:id" element={<ProductDetailsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        
    )
}


export default AppRoutes