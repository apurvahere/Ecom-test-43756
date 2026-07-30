import cam1 from '../../assets/product/cam-1.png';
import cam1Black from '../../assets/product/cam-1-black.png';
import cam1Gray from '../../assets/product/cam-1-gray.png';
import cam1White from '../../assets/product/cam-1-white.png';
import cam2 from '../../assets/product/cam-2.png';
import cam2Black from '../../assets/product/cam-2-black.png';
import cam2White from '../../assets/product/cam-2-white.png';
import cam3 from '../../assets/product/cam-3.png';
import cam3Black from '../../assets/product/cam-3-black.png';
import cam3White from '../../assets/product/cam-3-white.png';
import cam4 from '../../assets/product/cam-4.png';
import cam5 from '../../assets/product/cam-5.png';
import cam5Black from '../../assets/product/cam-5-black.png';
import cam5White from '../../assets/product/cam-5-white.png';
import { VisaSecureIcon } from '../components/icons';
import { type Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    description:
      'The clearest Wyze Cam ever made. Features stunning 2.5K HDR video and color night vision to capture every detail. Includes an integrated spotlight for maximum security and peace of mind.',
    price: 27.98,
    originalPrice: 35.98,
    discountBadge: 'Save 22%',
    image: cam1,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam1White, stock: 5 },
      { name: 'Grey', hex: '#9ca3af', image: cam1Gray, stock: 10 },
      { name: 'Black', hex: '#000000', image: cam1Black, stock: 2 },
    ],
    category: 'camera',
  },
  {
    id: 'cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    description:
      '360° pan and 180° tilt security camera. Keep an eye on every corner of your room with quiet, smooth rotation. Track motion automatically and enjoy crisp 1080p HD video day and night.',
    price: 34.98,
    originalPrice: 39.98,
    discountBadge: 'Save 12%',
    image: cam2,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam2White, stock: 3 },
      { name: 'Black', hex: '#000000', image: cam2Black, stock: 5 },
    ],
    category: 'camera',
  },
  {
    id: 'floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    description:
      '2K floodlight camera with a 160° wide-angle view. Blast ultra-bright LEDs up to 2800 lumens to deter intruders. Features customizable motion zones and a loud 105dB siren.',
    price: 69.98,
    originalPrice: 89.98,
    discountBadge: 'Save 22%',
    image: cam3,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam3White, stock: 2 },
      { name: 'Black', hex: '#000000', image: cam3Black, stock: 4 },
    ],
    category: 'camera',
  },
  {
    id: 'doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description:
      'Two cameras. Two views. Double the porch protection. See visitors from head to toe and keep an eye on packages on the ground simultaneously. Wire-free battery power makes installation a breeze.',
    price: 69.98,
    image: cam4,
    category: 'camera',
    stock: 3,
  },
  {
    id: 'battery-pro',
    name: 'Wyze Battery Cam Pro',
    description:
      'Protect anywhere. See everything in 2.5K HDR. 100% wire-free setup allows placement wherever you need it most. Features a built-in spotlight, siren, and up to 6 months of battery life.',
    price: 89.98,
    image: cam5,
    colors: [
      { name: 'White', hex: '#ffffff', image: cam5White, stock: 5 },
      { name: 'Black', hex: '#000000', image: cam5Black, stock: 3 },
    ],
    category: 'camera',
  },
  {
    id: 'sense-motion',
    name: 'Wyze Sense Motion Sensor',
    description:
      'Detects motion in your home instantly. Sends real-time alerts to your phone whenever activity is spotted. Perfect for entryways, hallways, and triggering automated routines.',
    price: 29.99,
    originalPrice: 59.98,
    image: cam5,
    category: 'sensor',
    stock: 3,
  },
  {
    id: 'sense-hub',
    name: 'Wyze Sense Hub (Required)',
    description:
      'Connects your sensors to the internet. The central brain of your Wyze home security setup, featuring a built-in siren and battery backup. Required for all Wyze Sense devices.',
    price: 0,
    originalPrice: 29.92,
    image: cam2,
    category: 'sensor',
    stock: 5,
  },
  {
    id: 'microsd',
    name: 'Wyze MicroSD Card (256GB)',
    description:
      'Store video locally without monthly fees. High-endurance 256GB card designed for continuous 24/7 recording. Keep your footage private and secure on the device.',
    price: 20.98,
    originalPrice: 41.96,
    image: cam1,
    category: 'accessory',
    stock: 10,
  },
  {
    id: 'cam-unlimited',
    name: 'Cam Unlimited',
    description:
      'Cloud storage and advanced AI. Enjoy unlimited full-length event recording for all your cameras. Get smart alerts for people, pets, packages, and vehicles instantly.',
    price: 9.99,
    originalPrice: 12.99,
    image: VisaSecureIcon,
    category: 'plan',
    imageType: 'Icon',
    stock: 1,
  },
];
