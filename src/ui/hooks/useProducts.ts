import { useState, useEffect } from 'react';
import { Product } from '../../domain/entities/Product';

import { getAllProductsUseCase } from '../../domain/useCases/getallProductsUseCase';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const data = await getAllProductsUseCase();
        setProducts(data);
      } catch (err) {
        setError('Error al cargar los productos');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return { products, loading, error };
};