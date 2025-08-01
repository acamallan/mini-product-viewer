'use client';
import { createContext, useContext } from 'react';
import { useProducts } from '../hooks/useProducts';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const { products, loading } = useProducts();
  return (
    <ProductContext.Provider value={{ products, loading }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => useContext(ProductContext);
