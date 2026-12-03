import api from "./api";
import type { Product } from "../types/product.types";

export const getProducts = async(): Promise<Product[]> =>{
    const response = await api.get<Product[]>('/products?limit=0')
    return response.data
}



