import type { ElementType } from 'react';

export interface ColorOption {
  name: string;
  hex: string;
  image?: string;
  stock?: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  colors?: ColorOption[];
  image: string | ElementType;
  category?: 'camera' | 'sensor' | 'accessory' | 'plan';
  imageType?: 'Image' | 'Icon';
  stock?: number;
}

export interface CartItem {
  productId: string;
  color?: string;
  quantity: number;
}

export interface StepData {
  id: string;
  title: string;
  icon: ElementType;
}
