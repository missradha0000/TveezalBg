import type { ToolPageSlug } from './i18n';
import bulk10GridImg from './assets/images/tveezal-bg-bulk-10-grid.webp';

export interface ToolMediaConfig {
  image: string;
  imageWidth: number;
  imageHeight: number;
  presetBg?: string;
  isVipBatch?: boolean;
}

export const TOOL_MEDIA_CONFIG: Record<ToolPageSlug, ToolMediaConfig> = {
  'remove-white-background': {
    image: '/assets/media/tveezal-bg-brand-logo.webp',
    imageWidth: 1600,
    imageHeight: 1600,
  },
  'transparent-png-maker': {
    image: '/assets/media/tveezal-bg-product-ecommerce-cutout.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'passport-photo-maker': {
    image: '/assets/media/tveezal-bg-portrait-hair-cutout.webp',
    imageWidth: 1264,
    imageHeight: 1632,
    presetBg: '#FFFFFF',
  },
  'passport-photo-blue': {
    image: '/assets/media/tveezal-bg-portrait-hair-cutout.webp',
    imageWidth: 1264,
    imageHeight: 1632,
    presetBg: '#0066CC',
  },
  'bulk-background-remover': {
    image: bulk10GridImg,
    imageWidth: 1376,
    imageHeight: 768,
    isVipBatch: true,
  },
  'blur-background': {
    image: '/assets/media/tveezal-bg-hero-before-after.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'ecommerce-background-remover': {
    image: '/assets/media/tveezal-bg-product-ecommerce-cutout.webp',
    imageWidth: 1920,
    imageHeight: 1280,
    presetBg: '#FFFFFF',
  },
  'logo-background-remover': {
    image: '/assets/media/tveezal-bg-brand-logo.webp',
    imageWidth: 1600,
    imageHeight: 1600,
  },
  'car-background-remover': {
    image: '/assets/media/tveezal-bg-car-cutout.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
  'signature-background-remover': {
    image: '/assets/media/tveezal-bg-signature-cutout.webp',
    imageWidth: 1920,
    imageHeight: 1280,
  },
};
