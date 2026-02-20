import { apiClient } from '../../core/api/axiosClient';
import { Endpoints } from '../../core/constants/endpoints';

import { Product, ProductApiResponse } from '../../domain/entities/Product';

export const fetchProducts = async (): Promise<Product[]> => {

    const { data } = await apiClient.get<ProductApiResponse>(Endpoints.PRODUCTS);

    return data.products;

};