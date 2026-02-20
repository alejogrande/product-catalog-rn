import { useState, useEffect, useCallback } from 'react';
import { Product } from '../../domain/entities/Product';
import { getAllProductsUseCase } from '../../domain/useCases/getAllProductsUseCase';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Usamos useCallback para que esta función sea estable
  // y puedas llamarla desde un botón de "Reintentar" en tu UI
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null); // Limpiamos errores previos al reintentar
      
      const data = await getAllProductsUseCase();
      setProducts(data);
    } catch (err) {
      console.error('Error in useProducts:', err);
      setError('No pudimos cargar los productos. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { 
    products, 
    loading, 
    error, 
    refetch: fetchProducts // Exponemos esto para usarlo en la UI
  };
};