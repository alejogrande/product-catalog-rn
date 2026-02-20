import { apiClient } from '../../core/api/axiosClient';

import { Product, ProductApiResponse } from '../../domain/entities/Product';



export const fetchProducts = async (): Promise<Product[]> => {

  const { data } = await apiClient.get<ProductApiResponse>('/products');

  return data.products;

};