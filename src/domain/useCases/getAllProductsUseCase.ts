import { fetchProducts } from '../../data/repositories/ProductRepository';
import { Product } from '../entities/Product';

export const getAllProductsUseCase = async (): Promise<Product[]> => {
  return await fetchProducts();
};