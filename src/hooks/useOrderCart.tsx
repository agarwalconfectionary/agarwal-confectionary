'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';
import { PRODUCTS, Product } from '@/data/products';

export interface OrderItem {
  product: Product;
  cartons: number;
}

interface OrderCartContextValue {
  items: OrderItem[];
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  getCartonQty: (sno: number) => number;
  updateCartons: (sno: number, cartons: number) => void;
  clearCart: () => void;
  totalCartons: number;
  estimatedTotal: number;
}

const OrderCartContext = createContext<OrderCartContextValue>({
  items: [],
  isDrawerOpen: false,
  setDrawerOpen: () => {},
  getCartonQty: () => 0,
  updateCartons: () => {},
  clearCart: () => {},
  totalCartons: 0,
  estimatedTotal: 0,
});

export const OrderCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const updateCartons = (sno: number, cartons: number) => {
    setQuantities((prev) => {
      if (cartons <= 0) {
        const next = { ...prev };
        delete next[sno];
        return next;
      }
      return { ...prev, [sno]: cartons };
    });
  };

  const getCartonQty = (sno: number) => quantities[sno] ?? 0;

  const clearCart = () => setQuantities({});

  const items = useMemo(() => {
    return PRODUCTS.filter((p) => (quantities[p.sno] ?? 0) > 0).map((product) => ({
      product,
      cartons: quantities[product.sno],
    }));
  }, [quantities]);

  const totalCartons = useMemo(
    () => items.reduce((sum, item) => sum + item.cartons, 0),
    [items]
  );

  const estimatedTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.product.price * item.product.carton * item.cartons,
        0
      ),
    [items]
  );

  return (
    <OrderCartContext.Provider
      value={{
        items,
        isDrawerOpen,
        setDrawerOpen,
        getCartonQty,
        updateCartons,
        clearCart,
        totalCartons,
        estimatedTotal,
      }}
    >
      {children}
    </OrderCartContext.Provider>
  );
};

export function useOrderCart() {
  return useContext(OrderCartContext);
}
