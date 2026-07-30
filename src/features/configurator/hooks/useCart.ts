import { useMemo, useState } from 'react';

import { mockProducts } from '../../../shared/constants/data';
import type { CartItem, Product } from '../../../shared/types';

const defaultCart: Record<string, CartItem> = {
  'cam-v4-White': { productId: 'cam-v4', quantity: 1, color: 'White' },
  'cam-pan-v3-White': { productId: 'cam-pan-v3', quantity: 2, color: 'White' },
  'sense-motion-default': { productId: 'sense-motion', quantity: 2 },
  'sense-hub-default': { productId: 'sense-hub', quantity: 1 },
  'microsd-default': { productId: 'microsd', quantity: 2 },
  'cam-unlimited-default': { productId: 'cam-unlimited', quantity: 1 },
};

const defaultActiveVariants: Record<string, string> = {
  'cam-v4': 'White',
  'cam-pan-v3': 'White',
  'battery-pro': 'White',
  'floodlight-v2': 'White',
};

export const useCart = () => {
  const [cart, setCart] = useState<Record<string, CartItem>>(() => {
    const saved = localStorage.getItem('saved_cart');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved cart', e);
      }
    }
    return defaultCart;
  });

  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    () => {
      const saved = localStorage.getItem('saved_variants');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error('Failed to parse saved variants', e);
        }
      }
      return defaultActiveVariants;
    }
  );

  const getActiveVariant = (productId: string) => {
    const product = mockProducts.find((p) => p.id === productId);
    if (product?.colors && product.colors.length > 0) {
      return activeVariants[productId] || product.colors[0].name;
    }
    return undefined;
  };

  const getVariantQuantity = (productId: string, color?: string) => {
    const key = color ? `${productId}-${color}` : `${productId}-default`;
    return cart[key]?.quantity || 0;
  };

  const getProductTotalQuantity = (productId: string) => {
    return Object.values(cart)
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);
  };

  const handleQuantityChange = (
    productId: string,
    quantity: number,
    color?: string
  ) => {
    setCart((prev) => {
      const key = color ? `${productId}-${color}` : `${productId}-default`;
      if (quantity === 0) {
        const newCart = { ...prev };
        delete newCart[key];
        return newCart;
      }

      return {
        ...prev,
        [key]: {
          productId,
          quantity,
          color,
        },
      };
    });
  };

  const handleColorChange = (productId: string, color: string) => {
    setActiveVariants((prev) => ({
      ...prev,
      [productId]: color,
    }));
  };

  const saveForLater = () => {
    localStorage.setItem('saved_cart', JSON.stringify(cart));
    localStorage.setItem('saved_variants', JSON.stringify(activeVariants));
  };

  const getStepCategoryCount = (stepId: string) => {
    let category = '';
    if (stepId === 'cameras') category = 'camera';
    else if (stepId === 'sensors') category = 'sensor';
    else if (stepId === 'extra') category = 'accessory';
    else if (stepId === 'plan') category = 'plan';

    return Object.values(cart).reduce((acc, item) => {
      const product = mockProducts.find((p) => p.id === item.productId);
      if (product?.category === category) return acc + 1;
      return acc;
    }, 0);
  };

  const cartItemsWithProducts = useMemo(() => {
    return Object.values(cart)
      .filter((item) => item.quantity > 0)
      .map((item) => ({
        ...item,
        product: mockProducts.find((p) => p.id === item.productId) as Product,
      }))
      .filter((item) => item.product !== undefined);
  }, [cart]);

  const groupedItems = useMemo(() => {
    return cartItemsWithProducts.reduce(
      (acc, item) => {
        const category = item.product.category || 'accessory';
        if (!acc[category]) acc[category] = [];
        acc[category].push(item);
        return acc;
      },
      {} as Record<string, typeof cartItemsWithProducts>
    );
  }, [cartItemsWithProducts]);

  const totals = useMemo(() => {
    let totalOriginal = 0;
    let totalFinal = 0;

    cartItemsWithProducts.forEach((item) => {
      const qty = item.quantity;
      const price = item.product.price * qty;
      const original = (item.product.originalPrice || item.product.price) * qty;
      totalFinal += price;
      totalOriginal += original;
    });

    const savings = totalOriginal - totalFinal;
    return { totalOriginal, totalFinal, savings };
  }, [cartItemsWithProducts]);

  return {
    cart,
    activeVariants,
    getActiveVariant,
    getVariantQuantity,
    getProductTotalQuantity,
    handleQuantityChange,
    handleColorChange,
    saveForLater,
    getStepCategoryCount,
    cartItemsWithProducts,
    groupedItems,
    totals,
  };
};
