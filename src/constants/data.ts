import { type Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    price: 27.98,
    originalPrice: 35.98,
    discountBadge: 'Save 22%',
    image:
      'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Grey', hex: '#9ca3af' },
      { name: 'Black', hex: '#000000' },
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
    image:
      'https://images.unsplash.com/photo-1558089687-f282ffcbc126?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Black', hex: '#000000' },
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
    image:
      'https://images.unsplash.com/photo-1585862705417-671bf5e927c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Black', hex: '#000000' },
    ],
    category: 'camera',
  },
  {
    id: 'doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    price: 69.98,
    image:
      'https://images.unsplash.com/photo-1559131397-f84851eb3cb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    category: 'camera',
  },
  {
    id: 'battery-pro',
    name: 'Wyze Battery Cam Pro',
    description: 'Protect anywhere. See everything in 2.5K HDR.',
    price: 89.98,
    image:
      'https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    colors: [
      { name: 'White', hex: '#ffffff' },
      { name: 'Black', hex: '#000000' },
    ],
    category: 'camera',
  },
  {
    id: 'sense-motion',
    name: 'Wyze Sense Motion Sensor',
    description: 'Detects motion in your home.',
    price: 29.99,
    originalPrice: 59.98,
    image:
      'https://images.unsplash.com/photo-1586522564263-2283a00fdfbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    category: 'sensor',
  },
  {
    id: 'sense-hub',
    name: 'Wyze Sense Hub (Required)',
    description: 'Connects your sensors to the internet.',
    price: 0,
    originalPrice: 29.92,
    image:
      'https://images.unsplash.com/photo-1558089687-f282ffcbc126?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    category: 'sensor',
  },
  {
    id: 'microsd',
    name: 'Wyze MicroSD Card (256GB)',
    description: 'Store video locally.',
    price: 20.98,
    originalPrice: 41.96,
    image:
      'https://images.unsplash.com/photo-1624434207284-727cf0e6ea8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    category: 'accessory',
  },
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    description: 'Cloud storage and advanced AI.',
    price: 9.99,
    originalPrice: 12.99,
    image:
      'https://images.unsplash.com/photo-1614064641936-382048cb123f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    category: 'plan',
  },
];
