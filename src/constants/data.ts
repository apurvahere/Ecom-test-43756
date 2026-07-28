import { type Product } from '../types';

import cam1 from '../assets/product/cam-1.png';
import cam1White from '../assets/product/cam-1-white.png';
import cam1Gray from '../assets/product/cam-1-gray.png';
import cam1Black from '../assets/product/cam-1-black.png';

import cam2 from '../assets/product/cam-2.png';
import cam2White from '../assets/product/cam-2-white.png';
import cam2Black from '../assets/product/cam-2-black.png';

import cam3 from '../assets/product/cam-3.png';
import cam3White from '../assets/product/cam-3-white.png';
import cam3Black from '../assets/product/cam-3-black.png';

import cam4 from '../assets/product/cam-4.png';

import cam5 from '../assets/product/cam-5.png';
import cam5White from '../assets/product/cam-5-white.png';
import cam5Black from '../assets/product/cam-5-black.png';

export const mockProducts: Product[] = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    price: 27.98,
    originalPrice: 35.98,
    discountBadge: 'Save 22%',
    image: cam1,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam1White },
      { name: 'Grey', hex: '#9ca3af', image: cam1Gray },
      { name: 'Black', hex: '#000000', image: cam1Black },
    ],
    category: 'camera',
  },
  {
    id: 'cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    price: 34.98,
    originalPrice: 39.98,
    discountBadge: 'Save 12%',
    image: cam2,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam2White },
      { name: 'Black', hex: '#000000', image: cam2Black },
    ],
    category: 'camera',
  },
  {
    id: 'floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view.',
    price: 69.98,
    originalPrice: 89.98,
    discountBadge: 'Save 22%',
    image: cam3,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam3White },
      { name: 'Black', hex: '#000000', image: cam3Black },
    ],
    category: 'camera',
  },
  {
    id: 'doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    price: 69.98,
    image: cam4,
    category: 'camera',
  },
  {
    id: 'battery-pro',
    name: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR.',
    price: 89.98,
    image: cam5,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam5White },
      { name: 'Black', hex: '#000000', image: cam5Black },
    ],
    category: 'camera',
  },
  {
    id: 'sense-motion',
    name: 'Wyze Sense Motion Sensor',
    description: 'Detects motion in your home.',
    price: 29.99,
    originalPrice: 59.98,
    image: cam5,
    category: 'sensor',
  },
  {
    id: 'sense-hub',
    name: 'Wyze Sense Hub (Required)',
    description: 'Connects your sensors to the internet.',
    price: 0,
    originalPrice: 29.92,
    image: cam2,
    category: 'sensor',
  },
  {
    id: 'microsd',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Store video locally.',
    price: 20.98,
    originalPrice: 41.96,
    image: cam1,
    category: 'accessory',
  },
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    description: 'Cloud storage and advanced AI.',
    price: 9.99,
    originalPrice: 12.99,
    image: cam3,
    category: 'plan',
  },
];
