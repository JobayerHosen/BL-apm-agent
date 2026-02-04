import { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from './data';

interface BundleItem {
  product: Product;
  size: string;
}

interface StylingBundleContextType {
  bundleItems: BundleItem[];
  addToBundle: (product: Product, size: string) => void;
  removeFromBundle: (productId: string) => void;
  clearBundle: () => void;
  isInBundle: (productId: string) => boolean;
  getTotalPrice: () => number;
  getTotalSavings: () => number;
}

const StylingBundleContext = createContext<StylingBundleContextType | undefined>(undefined);

export function StylingBundleProvider({ children }: { children: ReactNode }) {
  const [bundleItems, setBundleItems] = useState<BundleItem[]>([]);

  const addToBundle = (product: Product, size: string) => {
    setBundleItems(prev => {
      // Check if item already exists
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        return prev;
      }
      return [...prev, { product, size }];
    });
  };

  const removeFromBundle = (productId: string) => {
    setBundleItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearBundle = () => {
    setBundleItems([]);
  };

  const isInBundle = (productId: string) => {
    return bundleItems.some(item => item.product.id === productId);
  };

  const getTotalPrice = () => {
    return bundleItems.reduce((total, item) => total + item.product.price, 0);
  };

  const getTotalSavings = () => {
    return bundleItems.reduce((total, item) => {
      if (item.product.originalPrice) {
        return total + (item.product.originalPrice - item.product.price);
      }
      return total;
    }, 0);
  };

  return (
    <StylingBundleContext.Provider
      value={{
        bundleItems,
        addToBundle,
        removeFromBundle,
        clearBundle,
        isInBundle,
        getTotalPrice,
        getTotalSavings,
      }}
    >
      {children}
    </StylingBundleContext.Provider>
  );
}

export function useStylingBundle() {
  const context = useContext(StylingBundleContext);
  if (context === undefined) {
    throw new Error('useStylingBundle must be used within a StylingBundleProvider');
  }
  return context;
}
