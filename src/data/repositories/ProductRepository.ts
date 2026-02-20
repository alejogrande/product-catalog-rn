import { apiClient } from '../../core/api/axiosClient';
import { Product, ProductApiResponse } from '../../domain/entities/Product';

export const fetchProducts = async (): Promise<Product[]> => {
  // Usamos el genérico <ProductApiResponse> para que 'data' sea tipado
  const { data } = await apiClient.get<ProductApiResponse>('/products');
  return data.products; // Aquí extraes el array que necesitas
};